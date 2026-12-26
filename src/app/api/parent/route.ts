import { NextResponse } from "next/server";
import { z } from "zod";
import { q } from "@/lib/db";
import { verifySecret } from "@/lib/password";
import { body, destroySession, HttpError, rateLimit, requireParentGate, requireUser, route } from "@/lib/server";

const TABLES = ["progress", "results", "reviews", "study_days", "earnings", "owned", "conversations"];

/** Dữ liệu riêng cho phụ huynh: lịch sử hội thoại đã đồng ý lưu, hoặc (?export=1) bản tải về toàn bộ dữ liệu của gia đình. */
export const GET = route(async (req) => {
  const u = await requireUser();
  await requireParentGate(u);
  const p = new URL(req.url).searchParams;
  if (p.get("export")) {
    const [account] = await q("select email, role, consent_at, created_at from users where id=$1", [u.id]);
    const data: Record<string, unknown> = { account, learners: await q("select id, nickname, age_group, level, settings, coins, created_at from learners where user_id=$1 order by created_at", [u.id]) };
    for (const t of TABLES) data[t] = await q(`select t.* from ${t} t join learners l on l.id=t.learner_id where l.user_id=$1`, [u.id]);
    return new NextResponse(JSON.stringify(data, null, 2), { headers: { "content-type": "application/json; charset=utf-8", "content-disposition": 'attachment; filename="du-lieu-be-hoc-tot.json"', "cache-control": "no-store" } });
  }
  return {
    conversations: await q(
      `select c.id, c.scenario, c.messages, to_char(c.created_at,'DD/MM/YYYY HH24:MI') as at
       from conversations c join learners l on l.id=c.learner_id where l.user_id=$1 and l.id=$2 order by c.created_at desc limit 20`, [u.id, p.get("learner")]),
  };
});

/** Xóa cả tài khoản. Cần mật khẩu, không nhận PIN; mọi hồ sơ và dữ liệu học xóa theo (on delete cascade). */
export const DELETE = route(async (req) => {
  const u = await requireUser();
  await requireParentGate(u);
  const b = await body(req, z.object({ password: z.string().max(100) }));
  if (u.role === "admin") throw new HttpError(403, "Không xóa được tài khoản quản trị tại đây.");
  if (u.role !== "guest") {
    rateLimit("del:" + u.id, 8, 600_000);
    const [r] = await q<{ password_hash: string }>("select password_hash from users where id=$1", [u.id]);
    if (!(await verifySecret(b.password, r.password_hash))) throw new HttpError(401, "Mật khẩu không đúng.");
  }
  await q("delete from users where id=$1", [u.id]);
  await destroySession();
});
