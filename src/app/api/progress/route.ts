import { z } from "zod";
import { q } from "@/lib/db";
import { newId } from "@/lib/password";
import type { Earned } from "@/lib/rewards";
import { FURNITURE, itemBlocked, QUEST_PASS } from "@/lib/house";
import { QUEST } from "@/content/quests";
import { ownedSet, rewardPlay, rewardQuest, syncRewards } from "@/lib/rewards-server";
import { body, HttpError, ownLearner, requireUser, route } from "@/lib/server";
import { nextReview, starsFor } from "@/lib/srs";

export const GET = route(async (req) => {
  const u = await requireUser();
  const l = await ownLearner(u, new URL(req.url).searchParams.get("learner") ?? "");
  const [progress, results, reviews, days] = await Promise.all([
    q("select lesson_id, stars, best, attempts, to_char(completed_at,'YYYY-MM-DD') as day from progress where learner_id=$1", [l.id]),
    q("select kind, ref, skill, correct, total, to_char(created_at,'YYYY-MM-DD') as day from results where learner_id=$1 order by created_at desc limit 400", [l.id]),
    q("select word, box, to_char(due,'YYYY-MM-DD') as due, right_count, wrong_count from reviews where learner_id=$1", [l.id]),
    q("select to_char(day,'YYYY-MM-DD') as day, seconds from study_days where learner_id=$1 and day > current_date - 60 order by day", [l.id]),
  ]);
  if (progress.length) await syncRewards(l.id); // hồ sơ có từ trước khi có phần thưởng cũng được cộng bù
  const [now] = await q<{ d: string; coins: number }>("select to_char(current_date,'YYYY-MM-DD') as d, coins from learners where id=$1", [l.id]);
  return { progress, results, reviews, days, today: now.d, coins: now.coins };
});

const schema = z.object({
  learner: z.string(),
  seconds: z.number().int().min(0).max(60).optional(),
  lesson: z.object({ id: z.string().max(60), correct: z.number().int().min(0), total: z.number().int().min(0) }).optional(),
  result: z.object({ kind: z.enum(["game", "lesson", "test", "exam", "placement", "story", "pronunciation"]), ref: z.string().max(60),
    skill: z.enum(["vocabulary", "grammar", "listening", "reading", "writing", "speaking", "pronunciation"]),
    correct: z.number().int().min(0).max(500), total: z.number().int().min(0).max(500) }).optional(),
  quest: z.object({ id: z.string().max(40), correct: z.number().int().min(0).max(50) }).optional(),
  words: z.array(z.object({ word: z.string().min(1).max(60), correct: z.boolean() })).max(100).optional(),
});

export const POST = route(async (req) => {
  const u = await requireUser();
  const b = await body(req, schema);
  const l = await ownLearner(u, b.learner);
  const earned: Earned[] = [];
  if (b.seconds)
    await q("insert into study_days(learner_id,day,seconds) values($1,current_date,$2) on conflict(learner_id,day) do update set seconds=study_days.seconds+$2", [l.id, b.seconds]);
  if (b.lesson) {
    const { id, correct, total } = b.lesson;
    if (!(await q("select 1 as x from content where kind='lesson' and id=$1 and status='published'", [id])).length) throw new HttpError(404, "Không tìm thấy bài học.");
    const score = total ? Math.min(100, Math.floor((100 * correct) / total)) : 0;
    await q(
      `insert into progress(learner_id,lesson_id,stars,best,attempts) values($1,$2,$3,$4,1)
       on conflict(learner_id,lesson_id) do update set stars=greatest(progress.stars,$3), best=greatest(progress.best,$4), attempts=progress.attempts+1, completed_at=now()`,
      [l.id, id, starsFor(correct, total), score]);
    earned.push(...(await syncRewards(l.id))); // học lại bài đã nhận thưởng thì không có thêm xu
  }
  if (b.result) {
    const r = b.result;
    await q("insert into results(id,learner_id,kind,ref,skill,correct,total) values($1,$2,$3,$4,$5,$6,$7)",
      [newId(), l.id, r.kind, r.ref, r.skill, Math.min(r.correct, r.total), r.total]);
    if (r.kind === "game" && r.total > 0) earned.push(...(await rewardPlay(l.id)));
  }
  if (b.quest) {
    const x = QUEST.get(b.quest.id); if (!x || !FURNITURE.has(x.id)) throw new HttpError(404, "Không tìm thấy bài thi.");
    const own = await ownedSet(l.id), why = own.has(x.id) ? "" : itemBlocked(x.id, own); if (why) throw new HttpError(400, why);
    const total = x.items.length, correct = Math.min(b.quest.correct, total);
    await q("insert into results(id,learner_id,kind,ref,skill,correct,total) values($1,$2,'test',$3,$4,$5,$6)", [newId(), l.id, x.id, x.skill, correct, total]);
    if (correct / total >= QUEST_PASS) earned.push(...(await rewardQuest(l.id, x.id)));
  }
  for (const w of b.words ?? []) {
    const [cur] = await q<{ box: number }>("select box from reviews where learner_id=$1 and word=$2", [l.id, w.word]);
    const n = nextReview(cur?.box ?? 0, w.correct);
    await q(
      `insert into reviews(learner_id,word,box,due,right_count,wrong_count) values($1,$2,$3,$4,$5,$6)
       on conflict(learner_id,word) do update set box=$3, due=$4, right_count=reviews.right_count+$5, wrong_count=reviews.wrong_count+$6, updated_at=now()`,
      [l.id, w.word, n.box, n.due, w.correct ? 1 : 0, w.correct ? 0 : 1]);
  }
  return { earned };
});
