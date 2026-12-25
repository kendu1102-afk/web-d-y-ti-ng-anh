import type { Item, Learner } from "./types";
import type { Progress } from "./client";
import { LEVELS } from "./types";

export const INTEREST_LABEL: Record<string, [string, string, string]> = {
  animals: ["🐾", "Động vật", "Animals"], dinosaurs: ["🦖", "Khủng long", "Dinosaurs"], space: ["🚀", "Vũ trụ", "Space"], princess: ["👑", "Công chúa", "Princesses"], robots: ["🤖", "Robot", "Robots"], vehicles: ["🚗", "Xe cộ", "Vehicles"],
  games: ["🎮", "Trò chơi", "Games"], science: ["🔬", "Khoa học", "Science"], sports: ["⚽", "Thể thao", "Sports"], travel: ["🧳", "Du lịch", "Travel"], work: ["💼", "Công việc", "Work"],
};
export const GOALS: [string, string][] = [["communicate", "Giao tiếp hằng ngày"], ["school", "Học ở trường"], ["travel", "Du lịch"], ["work", "Công việc"], ["exam", "Luyện thi"], ["fun", "Học cho vui"]];
export const STYLES: [string, string][] = [["play", "Chơi trò chơi"], ["story", "Nghe truyện"], ["talk", "Nói chuyện"], ["structured", "Học theo bài"]];
export const SKILL_LABEL: Record<string, string> = { vocabulary: "Từ vựng", grammar: "Ngữ pháp", listening: "Nghe", reading: "Đọc", writing: "Viết", speaking: "Nói", pronunciation: "Phát âm" };

/** Bài tiếp theo: đúng cấp, chưa học, ưu tiên bài hợp sở thích trong 3 bài kế tiếp để không phá thứ tự kiến thức. */
export function nextLesson(lessons: Item<"lesson">[], learner: Learner, data: Progress | null) {
  const done = new Set(data?.progress.map((p) => p.lesson_id));
  const start = LEVELS.indexOf(learner.level);
  for (const lv of LEVELS.slice(start)) {
    const open = lessons.filter((l) => l.level === lv && !done.has(l.id));
    if (open.length) {
      const likes = learner.settings.interests ?? [];
      return open.slice(0, 3).find((l) => l.data.interests?.some((x) => likes.includes(x))) ?? open[0];
    }
  }
  return null;
}
export function skillStats(data: Progress | null) {
  const m: Record<string, { c: number; t: number }> = {};
  for (const r of data?.results ?? []) { if (!r.total) continue; (m[r.skill] ??= { c: 0, t: 0 }).c += r.correct; m[r.skill].t += r.total; }
  return Object.entries(m).map(([skill, { c, t }]) => ({ skill, pct: Math.round((100 * c) / t), total: t })).sort((a, b) => a.pct - b.pct);
}
export const remembered = (d: Progress | null) => d?.reviews.filter((r) => r.box >= 2).length ?? 0;
export const dueWords = (d: Progress | null) => d?.reviews.filter((r) => r.due <= d.today) ?? [];

export type Badge = { id: string; e: string; name: string; how: string; got: boolean };
export function badges(d: Progress | null): Badge[] {
  const lessons = d?.progress.length ?? 0, stars = d?.progress.reduce((a, p) => a + p.stars, 0) ?? 0, words = d?.reviews.length ?? 0;
  const kinds = (k: string) => d?.results.filter((r) => r.kind === k).length ?? 0;
  return [
    { id: "first", e: "🌱", name: "Hạt mầm", how: "Hoàn thành bài đầu tiên", got: lessons >= 1 }, { id: "five", e: "🌿", name: "Cây non", how: "Hoàn thành 5 bài", got: lessons >= 5 }, { id: "ten", e: "🌳", name: "Cây lớn", how: "Hoàn thành 10 bài", got: lessons >= 10 },
    { id: "words30", e: "🎒", name: "Ba lô từ vựng", how: "Gặp 30 từ", got: words >= 30 }, { id: "words100", e: "🏆", name: "Kho báu 100 từ", how: "Gặp 100 từ", got: words >= 100 }, { id: "memory", e: "🧠", name: "Trí nhớ tốt", how: "Nhớ chắc 20 từ", got: remembered(d) >= 20 },
    { id: "player", e: "🎲", name: "Nhà chơi giỏi", how: "Chơi xong 5 trò", got: kinds("game") >= 5 }, { id: "story", e: "📚", name: "Bạn của sách", how: "Đọc xong 3 truyện", got: kinds("story") >= 3 }, { id: "star20", e: "🌟", name: "Bầu trời sao", how: "Có 20 sao", got: stars >= 20 },
  ];
}
export const HATS: { e: string; need: number }[] = [{ e: "", need: 0 }, { e: "🎩", need: 3 }, { e: "🧢", need: 6 }, { e: "👒", need: 9 }, { e: "🎓", need: 15 }, { e: "👑", need: 24 }];
/** Ước tính số tuần xong cấp hiện tại theo nhịp thật 28 ngày gần nhất; null nếu chưa đủ dữ liệu. */
export function estimateWeeks(lessons: Item<"lesson">[], learner: Learner, d: Progress | null) {
  if (!d) return null;
  const from = new Date(new Date(d.today).getTime() - 28 * 864e5).toISOString().slice(0, 10);
  const recent = d.progress.filter((p) => p.day >= from);
  if (recent.length < 3) return null;
  const first = recent.reduce((a, p) => (p.day < a ? p.day : a), d.today);
  const weeks = Math.max(1, (new Date(d.today).getTime() - new Date(first).getTime()) / (7 * 864e5));
  const done = new Set(d.progress.map((p) => p.lesson_id));
  const left = lessons.filter((l) => l.level === learner.level && !done.has(l.id)).length;
  return { left, weeks: Math.ceil(left / (recent.length / weeks)) };
}
