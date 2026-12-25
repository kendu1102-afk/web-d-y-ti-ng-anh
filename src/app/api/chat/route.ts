import { z } from "zod";
import { q } from "@/lib/db";
import { askJson, redact, spendTurn } from "@/lib/ai";
import { newId } from "@/lib/password";
import { body, HttpError, ownLearner, rateLimit, requireUser, route } from "@/lib/server";
import { tutorPrompt, writingPrompt } from "@/lib/prompts";

export const maxDuration = 60;

const chat = z.object({
  mode: z.literal("chat"), learner: z.string(), scenario: z.string().max(60), slow: z.boolean(), conversation: z.string().max(40).optional(),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(600) })).min(1).max(40),
});
const writing = z.object({ mode: z.literal("writing"), learner: z.string(), task: z.string().max(800), text: z.string().min(10).max(3000), criteria: z.array(z.string().max(100)).max(8) });

const reply = z.object({
  reply: z.string(), reply_vi: z.string(),
  has_error: z.boolean(), corrected: z.string(), explanation_vi: z.string(), more_natural: z.string(),
  suggestions: z.array(z.string()), emoji: z.string(),
});
const feedback = z.object({
  overall_vi: z.string(), strengths_vi: z.array(z.string()),
  criteria: z.array(z.object({ name: z.string(), comment_vi: z.string() })),
  corrections: z.array(z.object({ original: z.string(), better: z.string(), why_vi: z.string() })),
});

export const POST = route(async (req) => {
  const u = await requireUser();
  const b = await body(req, z.discriminatedUnion("mode", [chat, writing]));
  const l = await ownLearner(u, b.learner);
  if (!process.env.ANTHROPIC_API_KEY) throw new HttpError(503, "Chưa cấu hình AI. Hãy dùng chế độ luyện theo kịch bản.");
  if (u.role === "guest") throw new HttpError(403, "Tài khoản học thử không dùng được AI. Hãy đăng ký miễn phí.");
  if (!l.settings.ai) throw new HttpError(403, "Phụ huynh chưa bật hội thoại AI cho hồ sơ này.");
  rateLimit("ai:" + l.id, 12, 60_000);
  await spendTurn(l.id);

  if (b.mode === "writing")
    return askJson(feedback, writingPrompt(l.age_group, l.level, b.criteria), [{ role: "user", content: `TASK: ${b.task}\n\nMY ANSWER:\n${redact(b.text)}` }]);

  let history = b.messages.slice(-12);
  while (history.length && history[0].role !== "user") history = history.slice(1);
  if (!history.length) throw new HttpError(400, "Thiếu câu nói của người học.");
  const [sc] = await q<{ data: any }>("select data from content where kind='scenario' and id=$1", [b.scenario]);
  const out = await askJson(reply, tutorPrompt(l.age_group, l.level, sc?.data?.title ?? "Everyday chat", b.slow),
    history.map((m) => ({ role: m.role, content: m.role === "user" ? redact(m.content) : m.content })));

  let conversation = b.conversation;
  if (l.settings.saveHistory) {
    const all = JSON.stringify([...b.messages, { role: "assistant", content: out.reply }]);
    const updated = conversation ? await q("update conversations set messages=$3 where id=$1 and learner_id=$2 returning id", [conversation, l.id, all]) : [];
    if (!updated.length) {
      conversation = newId();
      await q("insert into conversations(id,learner_id,scenario,messages) values($1,$2,$3,$4)", [conversation, l.id, b.scenario, all]);
    }
  }
  return { ...out, suggestions: out.suggestions.slice(0, 3), conversation };
});
