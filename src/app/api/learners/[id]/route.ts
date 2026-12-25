import { z } from "zod";
import { q } from "@/lib/db";
import { body, ownLearner, requireParentGate, requireUser, route } from "@/lib/server";
import { AGES, LEVELS } from "@/lib/types";
import { GATED_KEYS, settingsSchema } from "@/lib/settings";

type Ctx = { params: Promise<{ id: string }> };
const patch = z.object({ nickname: z.string().trim().min(1).max(24).optional(), age_group: z.enum(AGES).optional(), level: z.enum(LEVELS).optional(), settings: settingsSchema.partial().optional() });

export const PATCH = route<Ctx>(async (req, ctx) => {
  const u = await requireUser();
  const l = await ownLearner(u, (await ctx.params).id);
  const b = await body(req, patch);
  const changesGated = !!b.age_group || Object.entries(b.settings ?? {}).some(([k, v]) => GATED_KEYS.includes(k) && l.settings[k] !== v);
  if (changesGated && l.age_group !== "18+") await requireParentGate(u);
  await q("update learners set nickname=$2, age_group=$3, level=$4, settings=$5 where id=$1",
    [l.id, b.nickname ?? l.nickname, b.age_group ?? l.age_group, b.level ?? l.level, JSON.stringify({ ...l.settings, ...b.settings })]);
});

export const DELETE = route<Ctx>(async (req, ctx) => {
  const u = await requireUser();
  const l = await ownLearner(u, (await ctx.params).id);
  await requireParentGate(u);
  const scope = new URL(req.url).searchParams.get("scope");
  if (scope === "history") await q("delete from conversations where learner_id=$1", [l.id]);
  else if (scope === "progress") {
    for (const t of ["progress", "results", "reviews", "study_days", "conversations", "earnings", "owned"]) await q(`delete from ${t} where learner_id=$1`, [l.id]);
    await q("update learners set coins=0, settings = (settings - 'wear') || '{\"hat\":\"\"}' where id=$1", [l.id]);
  } else await q("delete from learners where id=$1", [l.id]);
});
