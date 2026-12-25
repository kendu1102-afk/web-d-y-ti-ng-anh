import { z } from "zod";
import { q } from "@/lib/db";
import { verifySecret } from "@/lib/password";
import { body, createReset, HttpError, rateLimit, requireUser, route } from "@/lib/server";

/** Quản trị tạo đường dẫn đặt lại cho một tài khoản, dùng khi website chưa gửi được email. */
export const POST = route(async (req) => {
  const u = await requireUser();
  if (u.role !== "admin") throw new HttpError(403, "Chỉ quản trị viên được truy cập.");
  const b = await body(req, z.object({ email: z.string().trim().toLowerCase().email().max(200), password: z.string().max(100) }));
  rateLimit("areset:" + u.id, 10, 600_000);
  const [me] = await q<{ password_hash: string }>("select password_hash from users where id=$1", [u.id]);
  if (!(await verifySecret(b.password, me.password_hash))) throw new HttpError(401, "Mật khẩu quản trị không đúng.");
  const [t] = await q<{ id: string }>("select id from users where email=$1 and role='parent'", [b.email]);
  if (!t) throw new HttpError(404, "Không có tài khoản phụ huynh nào dùng email này.");
  return { token: await createReset(t.id, 24 * 60) };
});
