import type { Exercise, Line, Word } from "@/lib/types";

/** Cú pháp gọn để biên soạn: "en|vi|/ipa/|emoji|câu ví dụ|dịch|anim". */
export const words = (s: string): Word[] =>
  s.trim().split("\n").map((r) => {
    const [en, vi, ipa, emoji, example, exampleVi, anim] = r.split("|").map((x) => x.trim());
    return { en, vi, ipa, emoji, example, exampleVi, ...(anim ? { anim } : {}) };
  });
export const dialog = (s: string): Line[] =>
  s.trim().split("\n").map((r) => { const [who, en, vi] = r.split("|").map((x) => x.trim()); return { who: who as "A" | "B", en, vi }; });
export const pairs = (s: string) => s.trim().split("\n").map((r) => { const [en, vi] = r.split("|").map((x) => x.trim()); return { en, vi }; });

const opts = (s: string) => {
  const list = s.split("/").map((x) => x.trim());
  const answer = list.findIndex((x) => x.startsWith("*"));
  if (answer < 0) throw new Error("Thiếu đáp án (*) trong: " + s);
  return { options: list.map((x) => x.replace(/^\*/, "")), answer };
};
/** choice: "câu hỏi", "a / *b / c" (dấu * là đáp án đúng), "giải thích", câu cần nghe (tuỳ chọn) */
export const choice = (q: string, o: string, explain: string, say?: string): Exercise => ({ type: "choice", q, ...opts(o), explain, ...(say ? { say } : {}) });
export const fill = (q: string, o: string, explain: string): Exercise => ({ type: "fill", q, ...opts(o), explain });
export const order = (vi: string, answer: string, explain: string): Exercise => ({ type: "order", vi, answer, explain });
export const typed = (q: string, accept: string, explain: string): Exercise => ({ type: "type", q, accept: accept.split("/").map((x) => x.trim()), explain });
