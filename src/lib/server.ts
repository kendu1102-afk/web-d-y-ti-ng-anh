import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { q } from "./db";
import { sha256 } from "./password";

export const COOKIE = "vta_session";
export class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }

export type User = { id: string; email: string; role: "parent" | "admin" | "guest"; has_pin: boolean; parent_unlocked: boolean };

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  await q("insert into sessions(token_hash,user_id,expires_at) values($1,$2, now() + interval '30 days')", [sha256(token), userId]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 30 * 86400,
    secure: process.env.COOKIE_SECURE === "true" || !!process.env.VERCEL,
  });
}
async function token() { return (await cookies()).get(COOKIE)?.value; }

export async function currentUser(): Promise<User | null> {
  const t = await token();
  if (!t) return null;
  const [u] = await q<User>(
    `select u.id, u.email, u.role, u.pin_hash is not null as has_pin, coalesce(s.parent_until > now(), false) as parent_unlocked
     from sessions s join users u on u.id = s.user_id where s.token_hash=$1 and s.expires_at > now()`, [sha256(t)]);
  return u ?? null;
}
export async function requireUser() {
  const u = await currentUser();
  if (!u) throw new HttpError(401, "Vui lòng đăng nhập.");
  return u;
}
/** Tạo mã đặt lại mật khẩu dùng một lần. CSDL chỉ giữ bản băm. */
export async function createReset(userId: string, minutes: number) {
  const t = randomBytes(32).toString("base64url");
  await q("delete from password_resets where expires_at < now()");
  await q("insert into password_resets(token_hash,user_id,expires_at) values($1,$2, now() + ($3 || ' minutes')::interval)", [sha256(t), userId, String(minutes)]);
  return t;
}
export async function setParentUnlock(minutes: number) {
  const t = await token();
  if (t) await q("update sessions set parent_until = now() + ($2 || ' minutes')::interval where token_hash=$1", [sha256(t), String(minutes)]);
}
export async function destroySession() {
  const t = await token();
  if (t) await q("delete from sessions where token_hash=$1", [sha256(t)]);
  (await cookies()).delete(COOKIE);
}
/** Nếu tài khoản có hồ sơ dưới 18 tuổi, các thay đổi quan trọng cần phụ huynh xác thực. */
export async function requireParentGate(u: User) {
  if (u.role === "guest") return;
  const [r] = await q<{ n: number }>("select count(*)::int as n from learners where user_id=$1 and age_group <> '18+'", [u.id]);
  if (r.n > 0 && !u.parent_unlocked) throw new HttpError(403, "PARENT_GATE");
}
export async function ownLearner(u: User, id: string) {
  const [l] = await q<{ id: string; age_group: string; level: string; nickname: string; settings: any }>(
    "select id, nickname, age_group, level, settings from learners where id=$1 and user_id=$2", [id, u.id]);
  if (!l) throw new HttpError(404, "Không tìm thấy hồ sơ.");
  return l;
}

/** Bọc route: kiểm tra Origin (chống CSRF), bắt lỗi, không lộ chi tiết nội bộ. */
export function route<C = unknown>(fn: (req: Request, ctx: C) => Promise<unknown>) {
  return async (req: Request, ctx: C) => {
    try {
      if (req.method !== "GET") {
        const origin = req.headers.get("origin");
        const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
        if (origin && new URL(origin).host !== host) throw new HttpError(403, "Nguồn yêu cầu không hợp lệ.");
      }
      const out = await fn(req, ctx);
      return out instanceof Response ? out : NextResponse.json(out ?? { ok: true });
    } catch (e) {
      if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
      if (e instanceof z.ZodError)
        return NextResponse.json({ error: "Dữ liệu không hợp lệ: " + e.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ") }, { status: 400 });
      console.error(e);
      return NextResponse.json({ error: "Có lỗi máy chủ. Vui lòng thử lại." }, { status: 500 });
    }
  };
}
export async function body<T extends z.ZodTypeAny>(req: Request, schema: T): Promise<z.infer<T>> {
  let json: unknown;
  try { json = await req.json(); } catch { throw new HttpError(400, "Dữ liệu gửi lên không phải JSON."); }
  return schema.parse(json);
}
const hits = new Map<string, { n: number; reset: number }>();
export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.reset < now) { hits.set(key, { n: 1, reset: now + windowMs }); return; }
  if (++h.n > max) throw new HttpError(429, "Bạn thử quá nhiều lần. Hãy đợi một lát.");
}
