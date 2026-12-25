import { z } from "zod";
import { AGES, LEVELS } from "./types";

const t = z.string().trim().min(1).max(2000);
const answered = <T extends { options: string[]; answer: number }>(x: T) => x.answer >= 0 && x.answer < x.options.length;
const exercise = z.discriminatedUnion("type", [
  z.object({ type: z.literal("choice"), q: t, options: z.array(t).min(2), answer: z.number().int(), explain: t, say: z.string().optional() }),
  z.object({ type: z.literal("fill"), q: t, options: z.array(t).min(2), answer: z.number().int(), explain: t }),
  z.object({ type: z.literal("order"), vi: t, answer: t, explain: t }),
  z.object({ type: z.literal("type"), q: t, accept: z.array(t).min(1), explain: t }),
]).refine((e) => !("options" in e) || answered(e), "đáp án nằm ngoài danh sách lựa chọn");
const pair = z.object({ en: t, vi: t });

export const DATA_SCHEMAS = {
  lesson: z.object({
    title: t, titleVi: t, topic: t, region: t, minutes: z.number().int().min(1).max(120), goals: z.array(t).min(1),
    explainVi: z.array(t).min(1), examples: z.array(pair).min(1),
    words: z.array(z.object({ en: t, vi: t, ipa: t, emoji: z.string().min(1), example: t, exampleVi: t, anim: z.string().optional(), color: z.string().optional(), num: z.number().optional() })).min(4),
    grammar: z.string().optional(), pronunciation: z.string().optional(),
    dialog: z.array(z.object({ who: z.enum(["A", "B"]), en: t, vi: t })).min(2),
    exercises: z.array(exercise).min(2), speaking: z.array(t).min(1),
    reading: z.object({ text: t, vi: t }).optional(), writing: z.string().optional(),
    interests: z.array(z.string()).optional(), parentTip: z.string().optional(),
  }),
  story: z.object({
    title: t, titleVi: t, cover: t, words: z.array(pair),
    pages: z.array(z.object({ scene: t, cast: z.array(z.string()), props: z.array(z.string()).optional(), en: t, vi: t,
      question: z.object({ q: t, options: z.array(t).min(2), answer: z.number().int() }).refine(answered, "đáp án sai chỉ số").optional(),
      choices: z.array(z.object({ label: t, vi: t, to: z.number().int().min(0) })).optional(), next: z.number().int().optional(), end: z.boolean().optional() })).min(2),
    quiz: z.array(exercise),
  }),
  video: z.object({ title: t, titleVi: t, src: z.string().regex(/^\/(videos|api\/media)\/[\w.\-]+$/, "phải là /videos/... hoặc /api/media/..."),
    cues: z.array(z.object({ t: z.number().min(0), end: z.number(), en: t, vi: t })) }),
  grammar: z.object({ title: t, explainVi: t, form: t, examples: z.array(pair).min(1), mistakes: t, quiz: z.array(exercise).min(1) }),
  scenario: z.object({ title: t, titleVi: t, emoji: t, goal: t,
    turns: z.array(z.object({ ai: t, vi: t, options: z.array(z.object({ en: t, vi: t, ok: z.boolean(), feedback: t })).min(2) })).min(1) }),
  exam: z.object({ title: t, scale: t, about: t, format: z.array(t), historic: z.boolean().optional(), sections: z.array(z.any()) }),
};
export const contentSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{2,60}$/, "chỉ gồm chữ thường, số, dấu gạch ngang"),
  kind: z.enum(["lesson", "story", "video", "grammar", "scenario", "exam"]),
  level: z.enum(LEVELS), ages: z.array(z.enum(AGES)).min(1), position: z.number().int(),
  status: z.enum(["draft", "published"]), data: z.any(),
});
/** Kiểm tra trước khi xuất bản: đúng cấu trúc và không có nội dung giữ chỗ. */
export function validateContent(input: unknown) {
  const c = contentSchema.parse(input);
  const data = DATA_SCHEMAS[c.kind].parse(c.data);
  if (c.status === "published" && /lorem ipsum|lesson \d+ content|\bTODO\b|placeholder/i.test(JSON.stringify(data)))
    throw new z.ZodError([{ code: "custom", path: ["data"], message: "còn nội dung giữ chỗ (placeholder/TODO)" } as any]);
  return { ...c, data };
}
