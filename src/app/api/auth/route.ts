import { z } from "zod";
import { q } from "@/lib/db";
import { hashSecret, newId, verifySecret } from "@/lib/password";
import { body, createSession, destroySession, HttpError, rateLimit, requireUser, route, setParentUnlock } from "@/lib/server";

const email = z.string().trim().toLowerCase().email().max(200);
const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("register"), email, password: z.string().min(8, "tối thiểu 8 ký tự").max(100), pin: z.string().regex(/^\d{4,6}$/, "PIN gồm 4-6 chữ số"), consent: z.literal(true) }),
  z.object({ action: z.literal("login"), email, password: z.string().max(100) }),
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
