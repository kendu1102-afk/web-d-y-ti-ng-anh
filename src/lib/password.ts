import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
const derive = (p: string, salt: Buffer) =>
  new Promise<Buffer>((res, rej) => scrypt(p, salt, 32, (e, k) => (e ? rej(e) : res(k))));
export async function hashSecret(secret: string) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${(await derive(secret, salt)).toString("hex")}`;
}
export async function verifySecret(secret: string, stored: string | null | undefined) {
  if (!stored) return false;
  const [salt, key] = stored.split(":");
  return timingSafeEqual(await derive(secret, Buffer.from(salt, "hex")), Buffer.from(key, "hex"));
}
export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
export const newId = () => randomBytes(12).toString("hex");
