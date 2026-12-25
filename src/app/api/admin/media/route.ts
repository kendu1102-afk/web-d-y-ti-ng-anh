import { q } from "@/lib/db";
import { newId } from "@/lib/password";
import { HttpError, requireUser, route } from "@/lib/server";

const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "audio/mpeg", "audio/wav", "audio/ogg", "video/mp4", "video/webm"];

export const POST = route(async (req) => {
  const u = await requireUser();
  if (u.role !== "admin") throw new HttpError(403, "Chỉ quản trị viên được truy cập.");
  const form = await req.formData();
  const file = form.get("file");
  const license = String(form.get("license") ?? "").trim();
  if (!(file instanceof File)) throw new HttpError(400, "Chưa chọn tệp.");
  if (!ALLOWED.includes(file.type)) throw new HttpError(400, "Chỉ nhận PNG, JPG, WEBP, GIF, MP3, WAV, OGG, MP4, WEBM.");
  if (file.size > 20 * 1024 * 1024) throw new HttpError(400, "Tệp tối đa 20MB.");
  if (!license) throw new HttpError(400, "Phải ghi nguồn / giấy phép sử dụng.");
  const id = newId();
  const tags = String(form.get("tags") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  await q("insert into media(id,name,mime,bytes,license,tags) values($1,$2,$3,$4,$5,$6)",
    [id, file.name.slice(0, 120), file.type, new Uint8Array(await file.arrayBuffer()), license.slice(0, 300), tags]);
  return { id, url: `/api/media/${id}` };
});
