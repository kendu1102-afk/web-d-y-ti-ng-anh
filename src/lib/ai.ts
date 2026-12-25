import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { q } from "./db";
import { HttpError } from "./server";

export const MODEL = () => process.env.ANTHROPIC_MODEL || "claude-opus-5-6";

/** Xoá số điện thoại, email, chuỗi số dài trước khi gửi ra dịch vụ bên ngoài. */
export const redact = (s: string) =>
  s.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email]").replace(/(\+?\d[\d .-]{7,}\d)/g, "[số]");

/** Giới hạn chi phí theo ngày (hồ sơ và toàn hệ thống). Đếm trước khi gọi. */
export async function spendTurn(learnerId: string) {
  const per = Number(process.env.AI_DAILY_TURNS || 40);
  const all = Number(process.env.AI_GLOBAL_DAILY_TURNS || 1000);
  const [g] = await q<{ turns: number }>("insert into ai_usage(day,turns) values(current_date,1) on conflict(day) do update set turns=ai_usage.turns+1 returning turns");
  if (g.turns > all) throw new HttpError(429, "Hệ thống đã hết lượt AI hôm nay. Con hãy luyện hội thoại kịch bản nhé!");
  const [m] = await q<{ ai_turns: number }>(
    "insert into study_days(learner_id,day,ai_turns) values($1,current_date,1) on conflict(learner_id,day) do update set ai_turns=study_days.ai_turns+1 returning ai_turns", [learnerId]);
  if (m.ai_turns > per) throw new HttpError(429, "Hôm nay mình đã trò chuyện đủ rồi. Hẹn gặp lại ngày mai nhé!");
}

/** Gọi Claude và buộc trả JSON đúng lược đồ. */
export async function askJson<T extends z.ZodTypeAny>(schema: T, system: string, messages: { role: "user" | "assistant"; content: string }[]): Promise<z.infer<T>> {
  const client = new Anthropic({ timeout: 60_000, maxRetries: 1 });
  const jsonSchema = z.toJSONSchema(schema) as Record<string, unknown>;
  delete jsonSchema.$schema;
  let res;
  try {
    res = await client.beta.messages.create({
      model: MODEL(), max_tokens: 4000, system, messages,
      betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: jsonSchema } },
    });
  } catch (e) {
    console.error(e);
    if (e instanceof Anthropic.AuthenticationError) throw new HttpError(503, "Khóa API AI không hợp lệ. Phụ huynh/quản trị hãy kiểm tra cấu hình.");
    if (e instanceof Anthropic.RateLimitError) throw new HttpError(429, "Dịch vụ AI đang bận. Thử lại sau ít phút.");
    throw new HttpError(502, "Không kết nối được dịch vụ AI. Thử lại hoặc luyện theo kịch bản.");
  }
  if (res.stop_reason !== "end_turn") throw new HttpError(502, "AI chưa trả lời được câu này. Hãy thử nói cách khác.");
  const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  try { return schema.parse(JSON.parse(text)); }
  catch { throw new HttpError(502, "AI trả lời chưa đúng định dạng. Hãy thử lại."); }
}
