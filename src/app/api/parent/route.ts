import { q } from "@/lib/db";
import { requireParentGate, requireUser, route } from "@/lib/server";

/** Dữ liệu riêng cho phụ huynh: lịch sử hội thoại đã đồng ý lưu. */
export const GET = route(async (req) => {
  const u = await requireUser();
  await requireParentGate(u);
  const learner = new URL(req.url).searchParams.get("learner");
  return {
    conversations: await q(
      `select c.id, c.scenario, c.messages, to_char(c.created_at,'DD/MM/YYYY HH24:MI') as at
       from conversations c join learners l on l.id=c.learner_id where l.user_id=$1 and l.id=$2 order by c.created_at desc limit 20`, [u.id, learner]),
  };
});
