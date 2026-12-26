import { z } from "zod";
import { q } from "@/lib/db";
import { OUTFIT, PIECES } from "@/lib/rewards";
import { levelOf, upBlocked } from "@/lib/house";
import { grantGifts, ownedSet, rewardState, syncRewards } from "@/lib/rewards-server";
import { body, HttpError, ownLearner, requireUser, route } from "@/lib/server";

export const GET = route(async (req) => {
  const l = await ownLearner(await requireUser(), new URL(req.url).searchParams.get("learner") ?? "");
  await syncRewards(l.id);
  return rewardState(l.id);
});

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("buy"), learner: z.string(), item: z.string().max(40) }),
  z.object({ action: z.literal("pick"), learner: z.string(), item: z.string().max(40) }),
  z.object({ action: z.literal("wear"), learner: z.string(), slot: z.enum(["hat", "face", "body", "back", "hand"]), item: z.string().max(40).nullable() }),
]);
export const POST = route(async (req) => {
  const u = await requireUser(); const b = await body(req, schema); const l = await ownLearner(u, b.learner);
  const has = async (id: string) => (await q("select 1 as x from owned where learner_id=$1 and item=$2", [l.id, id])).length > 0;
  if (b.action === "wear") {
    let value = "";
    if (b.item) {
      const x = OUTFIT.get(b.item);
      if (!x || x.slot !== b.slot) throw new HttpError(400, "Trang phục không hợp lệ.");
      if (!(await has(x.id))) throw new HttpError(403, "Con chưa có trang phục này.");
      value = x.slot === "hat" ? x.e : x.id;
    }
    const wear = b.slot === "hat" ? { hat: value } : { wear: { ...l.settings.wear, [b.slot]: value || undefined } };
    await q("update learners set settings = settings || $2::jsonb where id=$1", [l.id, JSON.stringify(wear)]);
    return;
  }
  const outfit = OUTFIT.get(b.item), piece = PIECES.get(b.item);
  if (!(outfit && !outfit.gift) && !(piece && b.action === "buy")) throw new HttpError(400, "Món đồ không hợp lệ.");
  if (await has(b.item)) throw new HttpError(409, "Con đã có món này rồi.");
  if (piece?.needs && !(await has(piece.needs))) throw new HttpError(400, `Cần có "${PIECES.get(piece.needs)!.name}" trước.`);
  if (b.item.endsWith("-up")) { const why = upBlocked(levelOf(b.item), await ownedSet(l.id)); if (why) throw new HttpError(400, why); }
  // Một câu lệnh duy nhất cho mỗi giao dịch. Bấm hai lần cùng lúc thì khóa chính chặn và hoàn tác lần sau.
  const dup = (e: any) => { if (e?.code === "23505") throw new HttpError(409, "Con đã có món này rồi."); throw e; };
  if (b.action === "pick") {
    const got = await q("insert into owned(learner_id,item,pick_ref) select $1,$2,e.ref from earnings e where e.learner_id=$1 and e.kind='perfect' and not exists (select 1 from owned o where o.learner_id=$1 and o.pick_ref=e.ref) order by e.created_at, e.ref limit 1 returning item", [l.id, b.item]).catch(dup);
    if (!got.length) throw new HttpError(400, "Hãy làm đúng hết một bài để được chọn trang phục nhé.");
  } else {
    const got = await q("with p as (update learners set coins = coins - $3 where id=$1 and coins >= $3 returning id) insert into owned(learner_id,item) select id,$2 from p returning item", [l.id, b.item, (outfit ?? piece)!.price]).catch(dup);
    if (!got.length) throw new HttpError(400, "Chưa đủ xu. Học thêm một bài nữa nhé!");
  }
  const gifts = await grantGifts(l.id);
  return { ...(await rewardState(l.id)), gifts };
});
