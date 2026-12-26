import { q } from "./db";
import { newId, sha256 } from "./password";
import { assemble, giftsFor, PAY, PLAYS_PER_DAY, type Earned } from "./rewards";

/** Cộng xu cho mọi mốc đã đạt mà chưa được thưởng. Gọi lại bao nhiêu lần cũng không cộng trùng. */
export async function syncRewards(learner: string): Promise<Earned[]> {
  const rows = await q<{ id: string; best: number; at: string; region: string }>(
    `select p.lesson_id as id, p.best, p.completed_at::text as at, c.data->>'region' as region
     from progress p join content c on c.kind='lesson' and c.id=p.lesson_id where p.learner_id=$1 order by p.completed_at, p.lesson_id`, [learner]);
  const want: (Earned & { at: string })[] = []; const add = (kind: Earned["kind"], ref: string, at: string) => want.push({ kind, ref, amount: PAY[kind], at });
  const count = new Map<string, number>();
  for (const r of rows) {
    add("lesson", r.id, r.at); if (r.best === 100) add("perfect", r.id, r.at);
    const n = (count.get(r.region) ?? 0) + 1; count.set(r.region, n);
    const now = assemble(r.region, n), before = assemble(r.region, n - 1);
    now.items.forEach((x, i) => { if (x.done && !before.items[i].done) add("item", `${r.region}-${i}`, r.at); });
    if (now.extra > before.extra) add("chest", `${r.region}-${now.extra}`, r.at);
  }
  if (!want.length) return [];
  const [out] = await q<{ list: Earned[] | null }>(
    `with e as (insert into earnings(learner_id,kind,ref,amount,created_at)
       select $1, x.kind, x.ref, x.amount, x.at from jsonb_to_recordset($2::jsonb) as x(kind text, ref text, amount int, at timestamptz)
       on conflict do nothing returning kind, ref, amount),
     u as (update learners set coins = coins + (select coalesce(sum(amount),0) from e)::int where id=$1)
     select jsonb_agg(jsonb_build_object('kind',kind,'ref',ref,'amount',amount)) as list from e`, [learner, JSON.stringify(want)]);
  return out?.list ?? [];
}

/** Thưởng nhỏ khi chơi trò chơi, có trần mỗi ngày để không cày xu. */
export async function rewardPlay(learner: string): Promise<Earned[]> {
  return q<Earned>(
    `with e as (insert into earnings(learner_id,kind,ref,amount)
       select $1,'play',$2,$3 where (select count(*) from earnings where learner_id=$1 and kind='play' and created_at > date_trunc('day', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh') < $4
       returning kind, ref, amount),
     u as (update learners set coins = coins + (select coalesce(sum(amount),0) from e)::int where id=$1)
     select * from e`, [learner, newId(), PAY.play, PLAYS_PER_DAY]);
}

export async function rewardState(learner: string) {
  const [[l], owned, [p]] = await Promise.all([
    q<{ coins: number }>("select coins from learners where id=$1", [learner]),
    q<{ item: string }>("select item from owned where learner_id=$1", [learner]),
    q<{ n: number }>("select count(*)::int as n from earnings e where learner_id=$1 and kind='perfect' and not exists (select 1 from owned o where o.learner_id=$1 and o.pick_ref=e.ref)", [learner]),
  ]);
  return { coins: l.coins, owned: owned.map((x) => x.item), picks: p.n };
}
/** Tặng trang phục của bộ sưu tập vừa hoàn thành. */
export async function grantGifts(learner: string) {
  const own = new Set((await q<{ item: string }>("select item from owned where learner_id=$1", [learner])).map((x) => x.item));
  const gifts = giftsFor(own);
  for (const g of gifts) await q("insert into owned(learner_id,item) values($1,$2) on conflict do nothing", [learner, g.id]);
  return gifts.map((g) => g.id);
}

const ANIMAL = ["Cáo", "Thỏ", "Gấu", "Sóc", "Nai", "Cú", "Rùa", "Voi", "Hổ", "Mèo", "Cún", "Nhím", "Chim Sẻ", "Cá Heo", "Ong", "Kiến", "Hươu", "Ngựa", "Khỉ", "Vịt"];
const TRAIT = ["Dũng Cảm", "Vui Tính", "Chăm Chỉ", "Tò Mò", "Nhanh Nhẹn", "Tốt Bụng", "Thông Minh", "Hay Cười", "Bền Bỉ", "Khéo Tay", "Lễ Phép", "Yêu Đời", "Kiên Nhẫn", "Tinh Nghịch", "Hiền Lành", "Ham Học"];
/** Biệt hiệu cố định sinh từ mã hồ sơ. Người khác không suy ra được tên bé. */
export function alias(id: string) {
  const h = Buffer.from(sha256("xep-hang:" + id), "hex");
  return `${ANIMAL[h[0] % ANIMAL.length]} ${TRAIT[h[1] % TRAIT.length]} ${10 + (h.readUInt16BE(2) % 90)}`;
}

export const ownedSet = async (learner: string) => new Set((await q<{ item: string }>("select item from owned where learner_id=$1", [learner])).map((x) => x.item));
/** Trao món đồ và xu của một bài thi. Mỗi bài chỉ trao một lần; làm lại không có gì thêm. */
export async function rewardQuest(learner: string, id: string): Promise<Earned[]> {
  return q<Earned>(
    `with o as (insert into owned(learner_id,item) values($1,$2) on conflict do nothing returning item),
     e as (insert into earnings(learner_id,kind,ref,amount) select $1,'quest',item,$3 from o on conflict do nothing returning kind, ref, amount),
     u as (update learners set coins = coins + (select coalesce(sum(amount),0) from e)::int where id=$1)
     select * from e`, [learner, id, PAY.quest]);
}
