import { q } from "@/lib/db";
import { alias } from "@/lib/rewards-server";
import { ownLearner, requireUser, route } from "@/lib/server";

/** Xếp hạng tuần (từ thứ Hai, giờ Việt Nam) trong cùng nhóm tuổi. Chỉ trả về biệt hiệu, nhân vật và số xu kiếm được. */
export const GET = route(async (req) => {
  const u = await requireUser(); const l = await ownLearner(u, new URL(req.url).searchParams.get("learner") ?? "");
  if (u.role === "guest") return { state: "guest" };
  if (l.settings.ranking === false) return { state: "off" };
  const rows = await q<{ id: string; points: number; rank: number; total: number; settings: any }>(
    `with s as (select l.id, l.settings, sum(e.amount)::int as points from earnings e join learners l on l.id=e.learner_id join users u on u.id=l.user_id
       where e.created_at >= date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh'
         and l.age_group=$2 and u.role <> 'guest' and coalesce(l.settings->>'ranking','true') <> 'false' group by l.id),
     r as (select *, rank() over (order by points desc)::int as rank, row_number() over (order by points desc, id) as n, count(*) over ()::int as total from s)
     select id, points, rank, total, settings from r where n <= 10 or id=$1 order by n`, [l.id, l.age_group]);
  return {
    state: "on", alias: alias(l.id), age: l.age_group, total: rows[0]?.total ?? 0,
    rows: rows.map((r) => ({ rank: r.rank, points: r.points, me: r.id === l.id, alias: alias(r.id), companion: r.settings.companion ?? "fox", hat: r.settings.hat ?? "", wear: r.settings.wear ?? {} })),
  };
});
