import type { Query } from "./db";
import { ALL_CONTENT } from "@/content";
import { LEVEL_INFO } from "@/content/levels";
import { hashSecret, newId } from "./password";
import { defaultSettings } from "./types";

export async function seed(q: Query) {
  for (const [i, l] of LEVEL_INFO.entries())
    await q("insert into levels(code,position,data) values($1,$2,$3) on conflict(code) do update set data=excluded.data", [l.code, i, JSON.stringify(l)]);
  for (const c of ALL_CONTENT)
    await q(
      `insert into content(id,kind,level,ages,position,status,data) values($1,$2,$3,$4,$5,$6,$7)
       on conflict(kind,id) do update set level=excluded.level, ages=excluded.ages, position=excluded.position, data=excluded.data
       where content.edited = false`,
      [c.id, c.kind, c.level, c.ages, c.position, c.status, JSON.stringify(c.data)]);

  const demo = process.env.SEED_DEMO ? process.env.SEED_DEMO === "true" : !process.env.DATABASE_URL;
  if (!demo) return;
  const [exists] = await q("select 1 as x from users where email='phuhuynh@demo.vn'");
  if (exists) return;
  const parent = newId();
  await q("insert into users(id,email,password_hash,pin_hash,role,consent_at) values($1,'phuhuynh@demo.vn',$2,$3,'parent',now())",
    [parent, await hashSecret("demo1234"), await hashSecret("1234")]);
  await q("insert into learners(id,user_id,nickname,age_group,level,settings) values($1,$2,'Bé Bông','6-8','pre-a1',$3)",
    [newId(), parent, JSON.stringify({ ...defaultSettings("6-8"), mic: true, recording: true })]);
  await q("insert into users(id,email,password_hash,pin_hash,role,consent_at) values($1,'nguoilon@demo.vn',$2,$3,'parent',now())",
    [newId(), await hashSecret("demo1234"), await hashSecret("1234")]);
  const [adult] = await q<{ id: string }>("select id from users where email='nguoilon@demo.vn'");
  await q("insert into learners(id,user_id,nickname,age_group,level,settings) values($1,$2,'Minh An','18+','a1',$3)",
    [newId(), adult.id, JSON.stringify(defaultSettings("18+"))]);
  await q("insert into users(id,email,password_hash,role,consent_at) values($1,'admin@demo.vn',$2,'admin',now())",
    [newId(), await hashSecret("admin1234")]);
}
