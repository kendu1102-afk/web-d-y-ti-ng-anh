import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { ALL_CONTENT } from "@/content";
import { LEVEL_INFO, REGIONS } from "@/content/levels";
import { PLACEMENT, RIDDLES } from "@/content/extra";
import { validateContent } from "@/lib/validate";
import { nextReview, starsFor } from "@/lib/srs";
import { hashSecret, verifySecret } from "@/lib/password";
import { ITEM_PHOTOS, PHOTOS } from "@/content/photos";
import { emojiFile } from "@/lib/emoji";
import { GEAR } from "@/content/gear";
import { assemble, BLUEPRINTS, giftsFor, HOUSE, OUTFITS, PIECES, SETS } from "@/lib/rewards";
import { COMPANIONS, type Lesson } from "@/lib/types";
import { CLOTHS, RIGS } from "@/content/rigs";
import { ALL_CARDS, DECKS, decksFor, shuffled, spoken } from "@/content/toddler";
import VOICE from "@/content/vi-voice.json";
import { byTopic, LESSON_TOPIC, TOPICS } from "@/content/topics";
import { TODDLER_PHOTOS } from "@/content/photos-be";
import { bonesAt, deform, pose, skin, tailor, type Cloth } from "@/lib/puppet";

const lessons = ALL_CONTENT.filter((c) => c.kind === "lesson");

describe("hình minh họa", () => {
  it("mỗi ảnh có tệp, tác giả, nguồn, giấy phép và gắn với một từ có thật", () => {
    const words = new Set(lessons.flatMap((l) => (l.data as Lesson).words.flatMap((w) => [w.en, w.anim ?? ""])));
    for (const [word, [file, by, url, license]] of Object.entries(PHOTOS)) { expect(existsSync(`public/photo/${file}.webp`), word).toBe(true); expect(words.has(word), word).toBe(true); expect(by, word).not.toBe(""); if (by === "Bé Học Tốt") expect([url, license], word).toEqual(["", "AI"]); else expect(url, word).toMatch(/^https:/); expect(["Unsplash", "CC BY 2.0", "AI"]).toContain(license); }
  });
  it("mọi từ Pre-A1 và A1 đều có ảnh thật, trừ màu và số đếm được", () => {
    const bare = lessons.filter((l) => l.level === "pre-a1" || l.level === "a1").flatMap((l) => (l.data as Lesson).words).filter((w) => !w.color && !w.num && !PHOTOS[w.en] && !(w.anim && PHOTOS[w.anim]));
    expect(bare.map((w) => w.en)).toEqual([]);
  });
  it("mỗi ảnh đồ sưu tập có tệp và thuộc một món có thật", () => {
    const e = new Set([...SETS.flatMap((s) => s.pieces), ...Object.values(BLUEPRINTS).flat().flatMap((b) => [b, ...b.parts])].map((x) => x.e));
    for (const [k, [file, by, url]] of Object.entries(ITEM_PHOTOS)) { expect(e.has(k), k).toBe(true); expect(existsSync(`public/photo/${file}.webp`), k).toBe(true); expect(by, k).not.toBe(""); expect(url).toMatch(/^https:/); }
  });
  it("mọi trang phục, phần nhà và khung cảnh đều có lớp hình", () => {
    const art = (p: string) => expect(existsSync(`public/art/${p}.webp`), p).toBe(true);
    for (const o of OUTFITS) if (o.slot !== "hat" || o.of) art(`item/${o.slot}-${o.id.slice(2)}`);
    for (const h of ["tophat", "cap", "straw", "grad", "crown", "helmet", "ribbon", "flower", "racer"]) art(`item/hat-${h}`);
    for (const o of OUTFITS) if (o.of && GEAR[o.id.slice(2)]) art(`gear/${o.id.slice(2)}`); else if (["body", "legs", "feet"].includes(o.slot)) { art(`cloth/${o.id.slice(2)}`); expect(CLOTHS[o.id.slice(2)], o.id).toBeTruthy(); }
    for (const w of COMPANIONS) { art(`body/${w}`); expect(RIGS[w].eyes.at, w).toHaveLength(2); }
    for (const h of HOUSE) { art(`house/${h.id.slice(2)}`); art(`house/i-${h.id.slice(2)}`); }
    art("map");
    for (const s of ["forest", "river", "farm", "city", "home", "market", "station", "school", "airport", "sky"]) art(`scene/${s}`);
  });
});

describe("nhân vật cử động", () => {
  it("tay chân thật sự di chuyển, không điểm nào bay khỏi khung", () => {
    for (const w of COMPANIONS) {
      const r = RIGS[w], s = skin(r), a = new Float32Array(s.rest.length), b = new Float32Array(s.rest.length), H = r.size[1];
      for (const m of ["happy", "cheer", "talking", "thinking", "surprised", "wave"] as const) {
        const at = (t: number, out: Float32Array) => { const p = pose(m, t); deform(r, s, p, bonesAt(r, p), out); };
        at(0.3, a); at(0.75, b); let move = 0;
        for (let i = 0; i < a.length; i++) { move = Math.max(move, Math.abs(a[i] - b[i])); expect(Number.isFinite(a[i]) && Math.abs(a[i] - s.rest[i]) < H * 0.6).toBe(true); }
        expect(move, `${w} ${m}`).toBeGreaterThan(H * 0.004);
      }
    }
  });
});

describe("mặc quần áo", () => {
  const shirt: Cloth = { size: [500, 440], neck: [250, 50], arm: [172, 80], cuff: [20, 80], thick: 32, half: 78, waist: 229, hem: 270, reach: 1, drop: 0.08 };
  it("áo bám người: cổ áo ở cổ, miệng tay áo ở gần bàn tay, và tay áo đi theo tay", () => {
    for (const [who, r] of Object.entries(RIGS)) {
      expect(existsSync(`public/art/body/${who}-head.webp`), who).toBe(true); if (r.split) expect(existsSync(`public/art/body/${who}-arms.webp`), who).toBe(true);
      const s = tailor(r, shirt), at = (x: number, y: number, a: Float32Array) => { let best = 0, d = 1e9; for (let v = 0; v < s.uv.length / 2; v++) { const q = Math.hypot(s.uv[v * 2] * 500 - x, s.uv[v * 2 + 1] * 440 - y); if (q < d) { d = q; best = v; } } return [a[best * 2], a[best * 2 + 1]]; };
      const near = (p: number[], q: readonly number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]), H = r.size[1];
      expect(near(at(250, 50, s.rest), r.neck), who).toBeLessThan(H * 0.04); expect(near(at(20, 80, s.rest), r.arms.l[2]), who).toBeLessThan(H * 0.06); expect(near(at(480, 80, s.rest), r.arms.r[2]), who).toBeLessThan(H * 0.06);
      const up = pose("cheer", 0.5), out = new Float32Array(s.rest.length); deform(r, s, up, bonesAt(r, up), out, false); expect(at(20, 80, out)[1], who).toBeLessThan(at(250, 229, out)[1] - H * 0.15);
    }
  });
});

describe("bộ sưu tập hình ảnh", () => {
  it("bài học nào cũng thuộc một nhóm, từ nào cũng vào đúng một nhóm", () => {
    const of = new Map<string, string>(); for (const l of lessons) { expect(LESSON_TOPIC.has(l.id) || l.id.startsWith("alphabet-"), l.id).toBe(true); for (const w of (l.data as Lesson).words) if (!of.has(w.en)) of.set(w.en, l.id); }
    const all = [...of.keys()].map((en) => ({ en })), g = byTopic(all, of); expect(g.find((x) => x.id === "khac")?.words ?? []).toEqual([]); expect(g.flatMap((x) => x.words).length).toBe(all.length); expect(g.length).toBe(TOPICS.length);
    for (const t of TOPICS) { for (const w of t.words.split(",").filter(Boolean)) expect(of.has(w), w).toBe(true); expect(existsSync(`public/emoji/${emojiFile(t.e)}.webp`), t.id).toBe(true); }
  });
});

describe("bé 2-3 tuổi", () => {
  it("đọc được tiếng Anh, tiếng Việt hoặc cả hai, thẻ nào cũng có tiếng Việt thu sẵn", () => {
    for (const c of decksFor("vi").flatMap((d) => d.cards)) { const n = VOICE.indexOf(c.vi); expect(n, c.vi).toBeGreaterThanOrEqual(0); expect(existsSync(`public/vi/${n}.mp3`), c.vi).toBe(true); expect(spoken(c, "vi"), c.vi).toEqual(["vi"]); }
    const cat = ALL_CARDS[0]; expect(spoken(cat, "both")).toEqual(["en", "vi"]); expect(spoken(cat, "en")).toEqual(["en"]);
    expect(decksFor("vi").some((d) => d.id === "chu-cai")).toBe(false); expect(decksFor("en").some((d) => d.id === "chu-cai-viet")).toBe(false); expect(DECKS.find((d) => d.id === "chu-cai-viet")!.cards).toHaveLength(29);
  });
  it("mỗi thẻ có đúng một hình và tệp hình có thật", () => {
    for (const c of ALL_CARDS) { expect([c.photo, c.pic, c.color, c.text].filter(Boolean), c.say).toHaveLength(1); if (c.photo) expect(existsSync(`public/photo/${c.photo}.webp`), c.say).toBe(true); if (c.pic) expect(existsSync(`public/emoji/${emojiFile(c.pic)}.webp`), c.say).toBe(true); }
    expect(DECKS.find((d) => d.id === "so")!.cards.map((c) => c.text)).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]); expect(DECKS.find((d) => d.id === "chu-cai")!.cards).toHaveLength(26);
  });
  it("không trùng từ trong một nhóm, ảnh mới nào cũng ghi nguồn", () => {
    const credit = new Set(Object.values(TODDLER_PHOTOS).map((p) => p[0]));
    for (const d of DECKS) expect(new Set(d.cards.map((c) => c.say)).size, d.id).toBe(d.cards.length);
    for (const c of ALL_CARDS) { expect(c.vi, c.say).toBeTruthy(); if (c.photo?.startsWith("b-")) expect(credit.has(c.photo), c.say).toBe(true); }
    for (const [w, [, by, url]] of Object.entries(TODDLER_PHOTOS)) expect(by && url.startsWith("https://"), w).toBeTruthy();
  });
  it("xáo đủ bộ, không lặp hai hình liền nhau", () => {
    for (let k = 0; k < 200; k++) { const last = ALL_CARDS[k % ALL_CARDS.length], a = shuffled(ALL_CARDS, last); expect(new Set(a).size).toBe(ALL_CARDS.length); expect(a[0]).not.toBe(last); }
  });
});

describe("nội dung", () => {
  it("mọi nội dung hợp lệ theo lược đồ xuất bản", () => {
    for (const c of ALL_CONTENT) expect(() => validateContent(c), `${c.kind}/${c.id}`).not.toThrow();
  });
  it("id không trùng", () => {
    const ids = ALL_CONTENT.map((c) => c.kind + c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("đủ 10 chủ đề bắt buộc và đủ 7 cấp độ có bài", () => {
    const topics = lessons.map((l) => (l.data as Lesson).topic);
    for (const t of ["Chữ cái", "Màu sắc", "Số đếm", "Động vật", "Trái cây", "Chào hỏi", "Giới thiệu bản thân", "Gia đình", "Đồ vật trong nhà", "Hành động cơ bản"]) expect(topics).toContain(t);
    for (const l of LEVEL_INFO) expect(lessons.some((x) => x.level === l.code)).toBe(true);
  });
  it("bài học trỏ tới khu vực và ngữ pháp có thật", () => {
    const grammar = ALL_CONTENT.filter((c) => c.kind === "grammar").map((c) => c.id);
    for (const l of lessons) {
      const d = l.data as Lesson;
      expect(REGIONS.map((r) => r.id)).toContain(d.region);
      if (d.grammar) expect(grammar).toContain(d.grammar);
    }
  });
  it("cấp đủ bài có từ 10 bài, đủ bài đọc/viết ở A2-C2, từ trong một bài không trùng hình hay nghĩa", () => {
    for (const lv of LEVEL_INFO.filter((x) => x.status === "full")) expect(lessons.filter((l) => l.level === lv.code).length).toBeGreaterThanOrEqual(10);
    for (const l of lessons.filter((x) => ["a2", "b1", "b2", "c1", "c2"].includes(x.level))) {
      const d = l.data as Lesson;
      expect(d.reading && d.writing && d.grammar, l.id).toBeTruthy();
      for (const k of ["en", "vi", "emoji"] as const) expect(new Set(d.words.map((w) => w[k])).size, l.id + k).toBe(d.words.length);
      for (const w of d.words) expect(w.example.toLowerCase(), l.id).toContain(w.en.toLowerCase());
    }
  });
  it("mọi hình minh họa đều có tệp", () => {
    const text = JSON.stringify(ALL_CONTENT);
    for (const l of lessons) for (const w of (l.data as Lesson).words) expect(existsSync(`public/emoji/${emojiFile(w.emoji)}.webp`), `${w.en} ${w.emoji}`).toBe(true);
    for (const e of new Set(text.match(/\p{Extended_Pictographic}\uFE0F?/gu))) expect(existsSync(`public/emoji/${emojiFile(e)}.webp`), e).toBe(true);
  });
  it("trang truyện rẽ nhánh tới trang tồn tại và có kết thúc", () => {
    for (const s of ALL_CONTENT.filter((c) => c.kind === "story")) {
      const { pages } = s.data as any;
      expect(pages.at(-1).end).toBe(true);
      for (const p of pages) for (const to of [p.next, ...(p.choices ?? []).map((c: any) => c.to)]) if (to !== undefined) expect(pages[to]).toBeTruthy();
    }
  });
  it("video xuất bản phải có tệp thật", () => {
    for (const v of ALL_CONTENT.filter((c) => c.kind === "video")) expect(existsSync("public" + (v.data as any).src), v.id).toBe(true);
  });
  it("câu đố và bài đầu vào có đáp án hợp lệ", () => {
    for (const r of RIDDLES) expect(r.options[r.answer]).toBeTruthy();
    for (const p of PLACEMENT) for (const i of p.items) if (i.type === "choice") expect(i.options[i.answer]).toBeTruthy();
  });
  it("từ chối nội dung giữ chỗ", () => {
    const bad = structuredClone(lessons[0]) as any;
    bad.data.explainVi = ["Lesson 1 content"];
    expect(() => validateContent(bad)).toThrow();
  });
});

describe("ôn tập và bảo mật", () => {
  it("giãn cách tăng khi đúng, về 0 khi sai", () => {
    const d = new Date("2026-01-01T00:00:00Z");
    expect(nextReview(0, true, d)).toEqual({ box: 1, due: "2026-01-02" });
    expect(nextReview(2, true, d)).toEqual({ box: 3, due: "2026-01-08" });
    expect(nextReview(5, true, d).box).toBe(5);
    expect(nextReview(4, false, d)).toEqual({ box: 0, due: "2026-01-01" });
  });
  it("sao luôn từ 1 trở lên", () => { expect([starsFor(0, 5), starsFor(3, 5), starsFor(5, 5), starsFor(0, 0)]).toEqual([1, 2, 3, 1]); });
  it("băm mật khẩu", async () => {
    const h = await hashSecret("1234");
    expect(h).not.toContain("1234");
    expect(await verifySecret("1234", h)).toBe(true);
    expect(await verifySecret("0000", h)).toBe(false);
    expect(await verifySecret("x", null)).toBe(false);
  });
});

describe("phần thưởng", () => {
  it("mã không trùng, có hình, phần cần trước tồn tại, bộ nào cũng có quà", () => {
    const ids = [...OUTFITS, ...SETS.flatMap((s) => s.pieces), ...HOUSE].map((x) => x.id); expect(new Set(ids).size).toBe(ids.length);
    const pics = [...OUTFITS, ...PIECES.values(), ...SETS, ...Object.values(BLUEPRINTS).flat().flatMap((b) => [b, ...b.parts])].map((x) => x.e);
    for (const e of pics) expect(existsSync(`public/emoji/${emojiFile(e)}.webp`), e).toBe(true);
    for (const p of HOUSE) if (p.needs) expect(PIECES.has(p.needs), p.id).toBe(true);
    for (const s of SETS) { const g = giftsFor(new Set(s.pieces.map((p) => p.id))); expect(g.length, s.id).toBeGreaterThan(0); expect(giftsFor(new Set(s.pieces.slice(1).map((p) => p.id)))).toEqual([]); }
  });
  it("mảnh ghép: đủ mảnh thì xong món, phần dư thành rương", () => {
    for (const r of Object.keys(BLUEPRINTS)) { const need = BLUEPRINTS[r].reduce((a, b) => a + b.parts.length, 0); expect(assemble(r, 0).items.some((x) => x.got > 0)).toBe(false); const a = assemble(r, need + 2); expect(a.items.every((x) => x.done)).toBe(true); expect(a.extra).toBe(2); }
  });
  it("mỗi khu vực có đủ bài để ghép xong mọi món", () => {
    for (const r of Object.keys(BLUEPRINTS)) expect(lessons.filter((c) => (c.data as Lesson).region === r).length, r).toBeGreaterThanOrEqual(BLUEPRINTS[r].reduce((a, b) => a + b.parts.length, 0));
  });
});
