import { q } from "@/lib/db";
import { body, HttpError, requireUser, route } from "@/lib/server";
import { validateContent } from "@/lib/validate";
import { z } from "zod";

async function admin() {
  const u = await requireUser();
  if (u.role !== "admin") throw new HttpError(403, "Chỉ quản trị viên được truy cập.");
}
export const GET = route(async () => {
  await admin();
  return {
    items: await q("select id,kind,level,ages,position,status,edited,data from content order by kind,position,id"),
    media: await q("select id,name,mime,license,tags,octet_length(bytes) as size from media order by created_at desc"),
  };
});
export const PUT = route(async (req) => {
  await admin();
  const c = validateContent(await body(req, z.any()));
  await q(
    `insert into content(id,kind,level,ages,position,status,data,edited) values($1,$2,$3,$4,$5,$6,$7,true)
     on conflict(kind,id) do update set level=$3, ages=$4, position=$5, status=$6, data=$7, edited=true, updated_at=now()`,
    [c.id, c.kind, c.level, c.ages, c.position, c.status, JSON.stringify(c.data)]);
});
export const DELETE = route(async (req) => {
  await admin();
  const p = new URL(req.url).searchParams;
  if (p.get("media")) await q("delete from media where id=$1", [p.get("media")]);
  else await q("delete from content where kind=$1 and id=$2", [p.get("kind"), p.get("id")]);
});
