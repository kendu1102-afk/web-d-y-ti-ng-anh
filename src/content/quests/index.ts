import type { Exercise, Skill } from "@/lib/types";
import { choice, fill, order, typed } from "../build";
import { H2_H4 } from "./h2-h4";
import { H5_H7 } from "./h5-h7";
import { H8_H10 } from "./h8-h10";

/** Bài học ngắn kèm đề thi, mỗi bài chứa một món đồ của ngôi nhà. */
export type Quest = { id: string; skill: Skill; title: string; learn: { en: string; vi: string }[]; tip?: string; passage?: string; passageVi?: string; items: Exercise[] };

/** Mỗi bài: "# mã | kỹ năng | tên", "= tiếng Anh: tiếng Việt", "! ghi nhớ", "> bài đọc", "< bản dịch",
 *  câu hỏi: c (chọn), f (điền), l (nghe rồi chọn), o (xếp câu), t (gõ). Dấu * là đáp án đúng. */
const parse = (src: string): Quest[] => src.trim().split(/\n(?=# )/).map((block) => {
  const q: Quest = { id: "", skill: "vocabulary", title: "", learn: [], items: [] };
  for (const row of block.split("\n")) {
    const kind = row[0], text = row.slice(1).replace(/^ *\|?/, "").trim(), p = text.split("|").map((x) => x.trim());
    if (kind === "#") { q.id = p[0]; q.skill = p[1] as Skill; q.title = p[2]; }
    else if (kind === "=") { const k = text.indexOf(": "); q.learn.push({ en: text.slice(0, k), vi: text.slice(k + 2) }); }
    else if (kind === "!") q.tip = text;
    else if (kind === ">") q.passage = q.passage ? `${q.passage}\n${text}` : text;
    else if (kind === "<") q.passageVi = text;
    else if (kind === "c") q.items.push(choice(p[0], p[1], p[2]));
    else if (kind === "f") q.items.push(fill(p[0], p[1], p[2]));
    else if (kind === "l") q.items.push(choice(p[1], p[2], p[3], p[0]));
    else if (kind === "o") q.items.push(order(p[0], p[1], p[2]));
    else if (kind === "t") q.items.push(typed(p[0], p[1], p[2]));
    else if (row.trim()) throw new Error("Dòng không hợp lệ: " + row);
  }
  return q;
});
export const QUESTS: Quest[] = [H2_H4, H5_H7, H8_H10].flatMap(parse);
export const QUEST = new Map(QUESTS.map((q) => [q.id, q]));
