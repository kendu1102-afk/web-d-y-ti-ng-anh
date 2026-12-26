import { z } from "zod";
import { COMPANIONS } from "./types";
export const settingsSchema = z.object({
  goal: z.string().max(40), interests: z.array(z.string().max(30)).max(12), minutes: z.number().int().min(3).max(120),
  accent: z.enum(["en-US", "en-GB"]), viRatio: z.enum(["high", "medium", "low"]), style: z.string().max(30),
  companion: z.enum(COMPANIONS), hat: z.string().max(40), theme: z.enum(["kid", "adult"]), dark: z.boolean(),
  sound: z.boolean(), motion: z.boolean(), subtitles: z.boolean(), rate: z.number().min(0.5).max(1.3), uiLang: z.enum(["vi", "en"]),
  mic: z.boolean(), recording: z.boolean(), ai: z.boolean(), saveHistory: z.boolean(), dailyLimit: z.number().int().min(0).max(240),
  mode: z.enum(["map", "list"]), ranking: z.boolean(),
});
/** Chỉ phụ huynh (đã xác thực) được thay đổi các mục này ở hồ sơ trẻ. */
export const GATED_KEYS = ["mic", "recording", "ai", "saveHistory", "dailyLimit", "ranking"];
