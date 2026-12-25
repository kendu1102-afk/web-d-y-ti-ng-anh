import { z } from "zod";
import { q } from "@/lib/db";
import { newId } from "@/lib/password";
import { body, HttpError, requireParentGate, requireUser, route } from "@/lib/server";
import { AGES, defaultSettings, LEVELS } from "@/lib/types";
import { settingsSchema } from "@/lib/settings";

const create = z.object({ nickname: z.string().trim().min(1).max(24), age_group: z.enum(AGES), level: z.enum(LEVELS), settings: settingsSchema.partial() });

export const POST = route(async (req) => {
  const u = await requireUser();
  const b = await body(req, create);
  const [c] = await q<{ n: number }>("select count(*)::int as n from learners where user_id=$1", [u.id]);
  if (c.n >= 8) throw new HttpError(400, "Tối đa 8 hồ sơ cho một tài khoản.");
  if (c.n > 0) await requireParentGate(u);
  const id = newId();
  const base = defaultSettings(b.age_group);
  // Quyền micro / ghi âm / AI của trẻ chỉ phụ huynh mới được bật (ở khu vực phụ huynh).
  const safe = b.age_group === "18+" ? b.settings : { ...b.settings, mic: base.mic, recording: base.recording, ai: base.ai, saveHistory: false };
  await q("insert into learners(id,user_id,nickname,age_group,level,settings) values($1,$2,$3,$4,$5,$6)",
    [id, u.id, b.nickname, b.age_group, b.level, JSON.stringify({ ...base, ...safe })]);
  return { id };
});
