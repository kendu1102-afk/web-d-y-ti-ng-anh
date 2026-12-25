import { after } from "next/server";
import { z } from "zod";
import { q } from "@/lib/db";
import { mailReady, sendResetMail } from "@/lib/mail";
import { hashSecret, newId, sha256, verifySecret } from "@/lib/password";
import { body, createReset, createSession, destroySession, HttpError, rateLimit, requireUser, route, setParentUnlock } from "@/lib/server";

const email = z.string().trim().toLowerCase().email().max(200);
const password = z.string().min(8, "tối thiểu 8 ký tự").max(100);
const pin = z.string().regex(/^\d{4,6}$/, "PIN gồm 4-6 chữ số");
const RESET_MINUTES = 30;
const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("register"), email, password, pin, consent: z.literal(true) }),
  z.object({ action: z.literal("login"), email, password: z.string().max(100) }),
  z.object({ action: z.literal("forgot"), email }),
  z.object({ action: z.literal("reset"), token: z.string().min(20).max(100), password, pin: pin.optional() }),
  z.object({ action: z.literal("guest") }),
  z.object({ action: z.literal("logout") }),
  z.object({ action: z.literal("unlock"), secret: z.string().max(100) }),
  z.object({ action: z.literal("lock") }),
]);

export const POST = route(async (req) => {
  const b = await body(req, schema);
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  switch (b.action) {
    case "register": {
      rateLimit("reg:" + ip, 10, 3600_000);
      const [dup] = await q("select 1 as x from users where email=$1", [b.email]);
      if (dup) throw new HttpError(409, "Email này đã được đăng ký.");
      const id = newId();
      const role = process.env.ADMIN_EMAIL?.toLowerCase() === b.email ? "admin" : "parent";
      await q("insert into users(id,email,password_hash,pin_hash,role,consent_at) values($1,$2,$3,$4,$5,now())",
        [id, b.email, await hashSecret(b.password), await hashSecret(b.pin), role]);
      await createSession(id);
      return;
    }
    case "login": {
      rateLimit("login:" + ip + b.email, 10, 600_000);
      const [u] = await q<{ id: string; password_hash: string }>("select id,password_hash from users where email=$1", [b.email]);
      if (!u || !(await verifySecret(b.password, u.password_hash))) throw new HttpError(401, "Email hoặc mật khẩu không đúng.");
      await createSession(u.id);
      return;
    }
    case "forgot": {
      if (!mailReady()) throw new HttpError(503, "Website chưa bật gửi email. Hãy nhờ người quản trị tạo đường dẫn đặt lại.");
      rateLimit("forgot:" + ip, 5, 3600_000);
      // Làm sau khi đã trả lời, để nội dung và thời gian trả lời không cho biết email nào có tài khoản.
      after(async () => {
        try {
          const [u] = await q<{ id: string }>(
            `select id from users u where email=$1 and role <> 'guest'
             and not exists (select 1 from password_resets r where r.user_id=u.id and r.created_at > now() - interval '2 minutes')`, [b.email]);
          if (u) await sendResetMail(b.email, await createReset(u.id, RESET_MINUTES), RESET_MINUTES);
        } catch (e) { console.error("Không gửi được email đặt lại mật khẩu:", (e as Error).message); }
      });
      return;
    }
    case "reset": {
      rateLimit("reset:" + ip, 10, 600_000);
      // Một câu lệnh duy nhất: mã chỉ dùng được một lần, các mã khác và mọi phiên cũ bị hủy cùng lúc.
      const [u] = await q<{ id: string }>(
        `with t as (delete from password_resets where user_id = (select user_id from password_resets where token_hash=$1 and expires_at > now()) returning user_id),
              s as (delete from sessions where user_id in (select user_id from t))
         update users set password_hash=$2, pin_hash=coalesce($3, pin_hash) where id in (select user_id from t) returning id`,
        [sha256(b.token), await hashSecret(b.password), b.pin ? await hashSecret(b.pin) : null]);
      if (!u) throw new HttpError(400, "Đường dẫn đã hết hạn hoặc đã được dùng. Hãy xin đường dẫn mới.");
      await createSession(u.id);
      return;
    }
    case "guest": {
      rateLimit("guest:" + ip, 30, 3600_000);
      await q("delete from users where role='guest' and created_at < now() - interval '30 days'");
      const id = newId();
      await q("insert into users(id,email,role) values($1,$2,'guest')", [id, `guest-${id}@local`]);
      await createSession(id);
      return;
    }
    case "logout": await destroySession(); return;
    case "unlock": {
      const u = await requireUser();
      rateLimit("pin:" + u.id, 8, 600_000);
      const [r] = await q<{ pin_hash: string; password_hash: string }>("select pin_hash,password_hash from users where id=$1", [u.id]);
      if (!(await verifySecret(b.secret, r.pin_hash)) && !(await verifySecret(b.secret, r.password_hash)))
        throw new HttpError(401, "PIN hoặc mật khẩu không đúng.");
      await setParentUnlock(10);
      return;
    }
    case "lock": await requireUser(); await setParentUnlock(0); return;
  }
});
