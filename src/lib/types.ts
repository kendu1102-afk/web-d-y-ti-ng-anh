import type { Wear } from "./rewards";
export const LEVELS = ["pre-a1", "a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type Level = (typeof LEVELS)[number];
export const AGES = ["3-5", "6-8", "9-12", "13-17", "18+"] as const;
export type Age = (typeof AGES)[number];
export const INTERESTS = ["animals", "dinosaurs", "space", "princess", "robots", "vehicles", "games", "science", "sports", "travel", "work"] as const;
export type Skill = "vocabulary" | "grammar" | "listening" | "reading" | "writing" | "speaking" | "pronunciation";

export type Word = { en: string; vi: string; ipa: string; emoji: string; example: string; exampleVi: string; anim?: string; color?: string; num?: number };
export type Line = { who: "A" | "B"; en: string; vi: string };
export type Exercise =
  | { type: "choice"; q: string; options: string[]; answer: number; explain: string; say?: string }
  | { type: "order"; vi: string; answer: string; explain: string }
  | { type: "fill"; q: string; options: string[]; answer: number; explain: string }
  | { type: "type"; q: string; accept: string[]; explain: string };
export type Lesson = {
  title: string; titleVi: string; topic: string; minutes: number; goals: string[]; explainVi: string[];
  examples: { en: string; vi: string }[]; words: Word[]; grammar?: string; pronunciation?: string;
  dialog: Line[]; exercises: Exercise[]; speaking: string[]; reading?: { text: string; vi: string }; writing?: string;
  region: string; interests?: string[]; parentTip?: string;
};
export type StoryPage = {
  scene: string; cast: string[]; props?: string[]; en: string; vi: string;
  question?: { q: string; options: string[]; answer: number };
  choices?: { label: string; vi: string; to: number }[]; next?: number; end?: boolean;
};
export type Story = { title: string; titleVi: string; cover: string; words: { en: string; vi: string }[]; pages: StoryPage[]; quiz: Exercise[] };
export type Video = { title: string; titleVi: string; src: string; cues: { t: number; end: number; en: string; vi: string }[] };
export type Grammar = { title: string; explainVi: string; form: string; examples: { en: string; vi: string }[]; mistakes: string; quiz: Exercise[] };
export type Scenario = {
  title: string; titleVi: string; emoji: string; goal: string;
  turns: { ai: string; vi: string; options: { en: string; vi: string; ok: boolean; feedback: string }[] }[];
};
export type ExamSection = { name: string; skill: Skill; minutes: number; intro: string; items: ExamItem[] };
export type ExamItem =
  | { type: "mc"; q: string; options: string[]; answer: number; explain: string; audio?: string; passage?: string }
  | { type: "open"; prompt: string; kind: "writing" | "speaking"; criteria: string[]; minWords?: number }
  | { type: "repeat"; audio: string };
export type Exam = { title: string; scale: string; about: string; format: string[]; historic?: boolean; sections: ExamSection[] };

export type ContentData = { lesson: Lesson; story: Story; video: Video; grammar: Grammar; scenario: Scenario; exam: Exam };
export type Kind = keyof ContentData;
export type Item<K extends Kind = Kind> = { id: string; kind: K; level: Level; ages: Age[]; position: number; status: "draft" | "published"; data: ContentData[K] };

/** Nhân vật đồng hành: bốn bạn thú và robot, tám bạn búp bê. */
export const COMPANIONS = ["fox", "bunny", "robot", "bear", "doll", "princess", "hero", "shero", "prince", "fairy", "astro", "aodai"] as const;
export type Companion = (typeof COMPANIONS)[number];
export type LearnerSettings = {
  goal: string; interests: string[]; minutes: number; accent: "en-US" | "en-GB"; viRatio: "high" | "medium" | "low";
  style: string; companion: Companion; hat: string; theme: "kid" | "adult"; dark: boolean;
  sound: boolean; motion: boolean; subtitles: boolean; rate: number; uiLang: "vi" | "en";
  mic: boolean; recording: boolean; ai: boolean; saveHistory: boolean; dailyLimit: number; mode: "map" | "list";
  wear: Wear; ranking: boolean;
};
export type Learner = { id: string; nickname: string; age_group: Age; level: Level; settings: LearnerSettings };

export function defaultSettings(age: Age): LearnerSettings {
  const child = age !== "18+";
  const young = age === "3-5" || age === "6-8";
  return {
    goal: "communicate", interests: [], minutes: age === "3-5" ? 5 : age === "6-8" ? 10 : 15, accent: "en-US",
    viRatio: "high", style: "play", companion: "fox", hat: "", theme: age === "18+" ? "adult" : "kid", dark: false,
    sound: true, motion: true, subtitles: true, rate: young ? 0.75 : 0.95, uiLang: "vi",
    mic: !child, recording: !child, ai: !child, saveHistory: false,
    dailyLimit: age === "3-5" ? 20 : age === "6-8" ? 30 : age === "9-12" ? 45 : 0, mode: child ? "map" : "list", wear: {}, ranking: true, // phụ huynh tắt được
  };
}
