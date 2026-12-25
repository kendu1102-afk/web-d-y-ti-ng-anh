import type { Age, Item, Level } from "@/lib/types";
import { PRE_A1 } from "./lessons-prea1";
import { A1 } from "./lessons-a1";
import { A2 } from "./lessons-a2";
import { B1 } from "./lessons-b1";
import { B2 } from "./lessons-b2";
import { C1 } from "./lessons-c1";
import { UPPER } from "./lessons-upper";
import { GRAMMAR } from "./grammar";
import { STORIES } from "./stories";
import { SCENARIOS } from "./scenarios";
import { EXAMS } from "./exams";
import { VIDEOS } from "./extra";

const ALL: Age[] = ["3-5", "6-8", "9-12", "13-17", "18+"];
const strip = <T extends object>(o: T, ...keys: string[]) => Object.fromEntries(Object.entries(o).filter(([k]) => !["id", ...keys].includes(k))) as any;
const base = (kind: Item["kind"], id: string, level: Level, ages: Age[], position: number, data: any): Item => ({ id, kind, level, ages, position, status: "published", data });

export const ALL_CONTENT: Item[] = [
  ...PRE_A1.map((l, i) => base("lesson", l.id, "pre-a1", ALL, i, strip(l))),
  ...A1.map((l, i) => base("lesson", l.id, "a1", ["6-8", "9-12", "13-17", "18+"], 100 + i, strip(l))),
  ...A2.map((l, i) => base("lesson", l.id, "a2", ["9-12", "13-17", "18+"], 150 + i, strip(l))),
  ...B1.map((l, i) => base("lesson", l.id, "b1", ["13-17", "18+"], 170 + i, strip(l))),
  ...B2.map((l, i) => base("lesson", l.id, "b2", ["13-17", "18+"], 190 + i, strip(l))),
  ...C1.map((l, i) => base("lesson", l.id, "c1", ["13-17", "18+"], 205 + i, strip(l))),
  ...Object.entries(UPPER).filter(([lv]) => lv === "c2").map(([lv, l], i) => base("lesson", l.id, lv as Level, ["13-17", "18+"], 220 + i, strip(l))),
  ...GRAMMAR.map((g, i) => base("grammar", g.id, g.level, ALL, i, strip(g, "level"))),
  ...STORIES.map((s, i) => base("story", s.id, s.level, s.ages, i, strip(s, "level", "ages"))),
  ...SCENARIOS.map((s, i) => base("scenario", s.id, s.level, s.ages, i, strip(s, "level", "ages"))),
  ...EXAMS.map((e, i) => base("exam", e.id, "b1", ["9-12", "13-17", "18+"], i, strip(e))),
  ...VIDEOS.map((v, i) => base("video", v.id, "pre-a1", ["3-5", "6-8", "9-12"], i, strip(v))),
];
