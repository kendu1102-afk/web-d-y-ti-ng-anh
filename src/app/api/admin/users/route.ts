import { q } from "@/lib/db";
import { HttpError, requireUser, route } from "@/lib/server";

/** Quản trị xem tài khoản đã đăng ký. Không trả mật khẩu, PIN hay biệt danh của bé. Tài khoản học thử chỉ đếm số. */
export const GET = route(async () => {
  const u = await requireUser();
  if (u.role !== "admin") throw new HttpError(403, "Chỉ quản trị viên được truy cập.");
  const [g] = await q<{ n: number }>("select count(*)::int as n from users where role='guest'");
  return {
    guests: g.n,
    users: await q(
      `select u.id, u.email, u.role, u.created_at,
         (select count(*)::int from learners l where l.user_id=u.id) as learners,
         (select string_agg(l.age_group, ', ' order by l.created_at) from learners l where l.user_id=u.id) as ages,
         (select to_char(max(s.day),'YYYY-MM-DD') from study_days s join learners l on l.id=s.learner_id where l.user_id=u.id) as last_study
       from users u where u.role <> 'guest' order by u.created_at desc`),
  };
});
