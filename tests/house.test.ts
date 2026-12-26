import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import ART from "@/content/house-art.json";
import { ALL_CONTENT } from "@/content";
import { QUEST, QUESTS } from "@/content/quests";
import { BASE, FURNITURE, gotOf, HOUSE_LEVELS, houseLevel, isFull, itemBlocked, nextItem, upBlocked, upId } from "@/lib/house";
import { HOUSE, PIECES } from "@/lib/rewards";
import type { Exercise, Lesson } from "@/lib/types";

const key = (x: Exercise) => (x.type === "order" ? x.answer : `${x.q}|${x.type === "choice" ? x.say ?? "" : ""}|${"options" in x ? [...x.options].sort().join("/") : x.accept[0]}`).toLowerCase();

describe("ngôi nhà mười cấp", () => {
  it("mỗi món đồ nằm trong đúng một bài thi cùng kỹ năng, và ngược lại", () => {
    expect(HOUSE_LEVELS.length).toBe(10); expect(new Set(QUESTS.map((q) => q.id)).size).toBe(QUESTS.length);
    expect(QUESTS.map((q) => q.id).sort()).toEqual([...FURNITURE.keys()].sort());
    for (const q of QUESTS) expect(FURNITURE.get(q.id)!.skill, q.id).toBe(q.skill);
  });
  it("mỗi cấp có đủ sáu góc học", () => { for (const l of HOUSE_LEVELS.slice(1)) expect(new Set(l.items.map((x) => x.skill)).size, l.name).toBeGreaterThanOrEqual(6); });
  it("bài nào cũng có tám câu hợp lệ, có phần học và giải thích", () => {
    for (const q of QUESTS) {
      expect(q.title, q.id).toBeTruthy(); expect(q.items.length, q.id).toBe(8); expect(q.learn.length > 0 || !!q.passage, q.id).toBe(true); if (q.skill === "reading") expect(q.passage && q.passageVi, q.id).toBeTruthy();
      for (const e of q.learn) { expect(e.en.length, q.id).toBeGreaterThan(0); expect(e.vi.length, `${q.id} ${e.en}`).toBeGreaterThan(0); }
      for (const x of q.items) { expect(x.explain, q.id).toBeTruthy(); if ("options" in x) { expect(x.options.length, `${q.id} ${x.q}`).toBeGreaterThanOrEqual(2); expect(new Set(x.options).size, `${q.id} ${x.q}`).toBe(x.options.length); expect(x.options.join(), q.id).not.toContain("*"); } if (x.type === "fill") expect(x.q, q.id).toContain("___"); if (x.type === "type") expect(x.accept.every(Boolean), q.id).toBe(true); }
    }
  });
  it("không câu nào trùng nhau giữa các bài thi và bài học", () => {
    const seen = new Map<string, string>(); const twice: string[] = [];
    for (const c of ALL_CONTENT) if (c.kind === "lesson") for (const x of (c.data as Lesson).exercises) seen.set(key(x), c.id);
    for (const q of QUESTS) for (const x of q.items) { const k = key(x); if (seen.has(k)) twice.push(`${q.id} trùng ${seen.get(k)}: ${k}`); seen.set(k, q.id); }
    expect(twice).toEqual([]);
  });
  it("phải nâng lần lượt, đủ đồ mới được lên cấp", () => {
    const own = new Set<string>(); expect(BASE).toEqual(HOUSE.map((x) => x.id)); expect(houseLevel(own)).toBe(1); expect(upBlocked(2, own)).toMatch(/thiếu 12/); expect(itemBlocked("h2-rug", own)).toMatch(/cấp 2/);
    BASE.forEach((x) => own.add(x)); expect(upBlocked(2, own)).toBe(""); expect(upBlocked(3, own)).not.toBe("");
    for (const l of HOUSE_LEVELS.slice(1)) {
      expect(PIECES.get(upId(l.n))!.price).toBeGreaterThan(0); own.add(upId(l.n)); expect(houseLevel(own)).toBe(l.n); expect(gotOf(l.n, own)).toBe(0);
      for (let k = 0; k < l.items.length; k++) { expect(isFull(l.n, own)).toBe(false); if (l.n < 10) expect(upBlocked(l.n + 1, own)).not.toBe(""); const x = nextItem(own)!; expect(x, l.name).toBeTruthy(); own.add(x.id); }
      expect(isFull(l.n, own)).toBe(true);
    }
    expect(nextItem(own)).toBeUndefined();
  });
  it("đồ trong bài thi không bán bằng xu", () => { for (const id of FURNITURE.keys()) expect(PIECES.has(id), id).toBe(false); expect(QUEST.size).toBe(74); });
  it("mỗi phòng, mỗi món có hình", () => {
    for (const l of HOUSE_LEVELS) { expect(existsSync(`public/art/house/t${l.n}.webp`)).toBe(true); if (l.n === 1) continue; expect(existsSync(`public/art/house/e${l.n}.webp`)).toBe(true); expect(existsSync(`public/art/house/r${l.n}.webp`)).toBe(true);
      expect((ART as unknown as Record<string, [string][]>)[l.n].map((x) => x[0]).sort()).toEqual(l.items.map((x) => x.id).sort());
      for (const x of l.items) for (const p of ["", "i-"]) expect(existsSync(`public/art/house/${p}${x.id}.webp`), p + x.id).toBe(true); }
  });
});
