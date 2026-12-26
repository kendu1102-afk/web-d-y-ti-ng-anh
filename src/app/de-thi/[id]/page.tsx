"use client";
import Link from "next/link";
import { use, useState } from "react";
import { QUEST, type Quest } from "@/content/quests";
import { useApp } from "@/lib/client";
import { FURNITURE, HOUSE_LEVELS, itemBlocked, levelOf, nextItem, QUEST_PASS, SKILL_NAME } from "@/lib/house";
import { Coins, useRewards } from "@/components/rewards";
import { ItemPic, Room } from "@/components/house";
import { Runner } from "@/components/runner";
import { Guide, Loading, Note, Page, Speak, VoiceNotice } from "@/components/ui";

export default function QuestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params), q = QUEST.get(id), rw = useRewards();
  if (!q) return <Page title="Không tìm thấy bài thi" back="/ngoi-nha"><Note kind="error">Hãy chọn món đồ khác trong ngôi nhà.</Note></Page>;
  if (!rw.r) return rw.err ? <Page title={q.title} back="/ngoi-nha"><Note kind="error">{rw.err}</Note></Page> : <Loading />;
  return <Inner key={id} q={q} rw={rw} />;
}
/** Chỉ đọc mẫu những dòng là tiếng Anh trọn vẹn. */
const speakable = (q: Quest, en: string) => q.skill !== "pronunciation" ? !/[→]|\.\.\./.test(en) : /^[a-z]{2,}$/.test(en) && en !== "th";
function Inner({ q, rw }: { q: Quest; rw: ReturnType<typeof useRewards> }) {
  const { t, record } = useApp(); const x = FURNITURE.get(q.id)!, own = new Set(rw.r!.owned), [had] = useState(own.has(q.id)); const why = had ? "" : itemBlocked(q.id, own), n = levelOf(q.id);
  const [step, setStep] = useState<"learn" | "test" | "done">("learn"); const [res, setRes] = useState<{ correct: number; coins: number } | null>(null); const [run, setRun] = useState(0); const [show, setShow] = useState(false); const [err, setErr] = useState("");
  const need = Math.ceil(q.items.length * QUEST_PASS), ok = !!res && res.correct >= need;
  const finish = async (correct: number) => { setErr(""); const r = await record({ quest: { id: q.id, correct } }); if (!r) setErr(t("Chưa lưu được kết quả. Kiểm tra mạng rồi làm lại bài nhé.", "Could not save. Check your connection.")); setRes({ correct, coins: r?.earned.reduce((a, e) => a + e.amount, 0) ?? 0 }); if (r) setTimeout(() => scrollTo({ top: 0 }), 50); setStep("done"); if (correct >= need && r && !had) own.add(q.id); };
  const mine = new Set(own); if (ok && !err) mine.add(q.id); const next = nextItem(mine);
  const text = q.passage && <section className="card space-y-3"><h2 className="text-xl font-bold">{t("Đọc đoạn sau", "Read")}</h2><p className="max-w-prose whitespace-pre-line text-lg leading-relaxed">{q.passage}</p><div className="flex flex-wrap gap-2"><Speak text={q.passage} label={t("Nghe bài đọc", "Listen")} />{step === "done" && <button className="btn btn-soft" onClick={() => setShow(!show)}>{show ? t("Ẩn bản dịch", "Hide") : t("Xem bản dịch", "Translation")}</button>}</div>{show && <p className="max-w-prose text-muted">{q.passageVi}</p>}</section>;
  return <Page title={q.title} sub={`${t("Bài", "Test")} ${SKILL_NAME[q.skill]} · ${HOUSE_LEVELS[n - 1].room}, ${t("nhà cấp", "level")} ${n}`} back="/ngoi-nha">
    {why ? <Note>{why} <Link href="/ngoi-nha" className="font-semibold text-teal underline">{t("Về ngôi nhà", "Back to the house")}</Link></Note> : <>
      {step === "learn" && <><div className="card flex flex-wrap items-center gap-4 !bg-soft"><ItemPic id={q.id} size={110} dim={!had} /><div className="flex-1"><b className="text-xl">{x.name}</b><p className="text-muted">{had ? t("Món này con có rồi. Làm lại để luyện thêm, không có thêm xu.", "You already own this. Practice only, no coins.") : t(`Đúng ${need} trên ${q.items.length} câu ngay lần đầu là lấy được món này và 10 xu.`, `Get ${need} of ${q.items.length} right first time.`)}</p></div></div>
        <VoiceNotice />{q.tip && <Guide>{q.tip}</Guide>}{q.learn.length > 0 && <ul className="grid gap-2 sm:grid-cols-2">{q.learn.map((e) => <li key={e.en} className="card flex items-center gap-3 !py-3">{speakable(q, e.en) && <Speak text={e.en} />}<span><b className="text-lg">{e.en}</b><span className="block text-muted">{e.vi}</span></span></li>)}</ul>}{text}
        <button className="btn btn-main btn-xl w-full" onClick={() => { setStep("test"); scrollTo({ top: 0 }); }}>{t("Bắt đầu làm bài", "Start the test")}</button></>}
      {step === "test" && <>{text}<Runner key={run} items={q.items} onDone={(r) => finish(r.correct)} /></>}
      {step === "done" && res && <div className="space-y-5 text-center"><div className="card pop space-y-3"><ItemPic id={q.id} size={150} dim={!ok || !!err} /><h2 className="text-3xl font-bold">{err ? t("Chưa lưu được", "Not saved") : !ok ? t("Gần được rồi!", "Almost!") : had ? t("Con làm tốt lắm!", "Well done!") : t(`Con đã lấy được ${x.name.toLowerCase()}!`, `You got it!`)}</h2><p>{t(`Đúng ${res.correct} trên ${q.items.length} câu ngay lần đầu.`, `${res.correct} of ${q.items.length} right first time.`)} {!ok && t(`Cần đúng ${need} câu. Xem lại phần bài học rồi thử lần nữa nhé.`, `You need ${need}.`)}</p>{res.coins > 0 && <p className="flex items-center justify-center gap-2 text-2xl font-bold">+<Coins n={res.coins} size={34} /></p>}{err && <Note kind="error">{err}</Note>}</div>
        {ok && !err && <Room n={n} own={mine} />}{text && <div className="text-left">{text}</div>}
        <div className="flex flex-wrap justify-center gap-3">{(!ok || err) && <button className="btn btn-main btn-xl" onClick={() => { setRun(run + 1); setRes(null); setStep("learn"); }}>{t("Học lại và làm lại", "Try again")}</button>}<Link href="/ngoi-nha" className="btn btn-soft btn-xl">{t("Về ngôi nhà", "My house")}</Link>{ok && !err && next && <Link href={`/de-thi/${next.id}`} className="btn btn-main btn-xl">{t("Món tiếp theo", "Next item")}: {next.name}</Link>}</div></div>}</>}
  </Page>;
}
