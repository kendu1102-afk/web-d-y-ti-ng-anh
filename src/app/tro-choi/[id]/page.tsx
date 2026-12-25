"use client";
import Link from "next/link";
import { use, useMemo, useState } from "react";
import { useApp } from "@/lib/client";
import { LEVELS } from "@/lib/types";
import { GAMES, type Result } from "@/components/games";
import { Buddy, Pic, WordArt } from "@/components/art";
import { Guide, Loading, Note, Page, Stars, VoiceNotice } from "@/components/ui";
import { starsFor } from "@/lib/srs";

export default function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const { items, learner, data, record, t, young, words, settings } = useApp();
  const g = GAMES.find((x) => x.id === id); const [run, setRun] = useState(0); const [res, setRes] = useState<Result | null>(null); const [manual, setManual] = useState(0);
  const wins = data?.results.filter((r) => r.ref === id && r.total > 0 && r.correct / r.total >= 0.8).length ?? 0;
  const level = manual || Math.min(3, 1 + wins);
  // Ưu tiên từ đã sai/đến hạn, rồi từ trong bài đã học, rồi bài kế tiếp hợp sở thích
  const pool = useMemo(() => { if (!data || !learner) return []; const lessons = items("lesson").filter((l) => LEVELS.indexOf(l.level) <= LEVELS.indexOf(learner.level) && (!young || l.level === "pre-a1")); const done = new Set(data.progress.map((p) => p.lesson_id)); const due = data.reviews.filter((r) => r.due <= data.today).sort((a, b) => b.wrong_count - a.wrong_count).map((r) => words.get(r.word)); const like = (l: (typeof lessons)[0]) => (l.data.interests?.some((x) => settings.interests.includes(x)) ? 0 : 1); const learned = lessons.filter((l) => done.has(l.id)).reverse(); const fresh = lessons.filter((l) => !done.has(l.id) && l.level === learner.level).sort((a, b) => like(a) - like(b)).slice(0, 3); const list = [...due.slice(0, 6), ...[...learned.slice(0, 3), ...fresh].flatMap((l) => l.data.words), ...lessons.flatMap((l) => l.data.words)].filter((w) => !!w && words.get(w.en) === w); return [...new Set(list)] as NonNullable<(typeof list)[0]>[]; }, [run, !!data]); // eslint-disable-line
  if (!g) return <Page title="Không có trò này" back="/tro-choi"><Note>Hãy chọn trò khác nhé.</Note></Page>;
  if (!data) return <Loading />;
  const done = (r: Result) => { setRes(r); record({ result: { kind: "game", ref: id, skill: g.skill, correct: r.correct, total: r.total }, words: [...r.right.map((word) => ({ word, correct: true })), ...r.wrong.map((word) => ({ word, correct: false }))].filter((w) => words.has(w.word)) }); };
  return (
    <Page title={t(g.vi, g.en)} back="/tro-choi">
      {run === 0 ? <div className="space-y-4"><Guide>{g.how}</Guide><VoiceNotice />{!young && <fieldset className="flex flex-wrap items-center gap-2"><legend className="mb-1 font-semibold">{t("Độ khó", "Difficulty")}</legend>{["Dễ", "Vừa", "Khó"].map((n, i) => <button key={n} aria-pressed={level === i + 1} className="opt !min-h-12 !py-2" onClick={() => setManual(i + 1)}>{t(n, ["Easy", "Medium", "Hard"][i])}</button>)}</fieldset>}<button className="btn btn-main btn-xl w-full" onClick={() => setRun(1)}><Pic e="▶️" size={28} />{t("Chơi nào!", "Play!")}</button></div>
        : res ? <div className="rise space-y-4 text-center"><Buddy who={settings.companion} hat={settings.hat} wear={settings.wear} mood="cheer" size={170} className="mx-auto" /><h2 className="text-3xl font-bold">{t("Chơi hay lắm!", "Well played!")}</h2>{res.total > 0 && <Stars n={starsFor(res.correct, res.total)} size={46} />}{res.wrong.length > 0 && <div className="card"><p className="font-semibold">{t("Các bạn này muốn gặp lại con:", "Words to meet again:")}</p><div className="mt-2 flex flex-wrap justify-center gap-3">{res.wrong.map((w) => words.get(w)).map((w) => w && <span key={w.en} className="grid place-items-center"><WordArt w={w} size={64} />{w.en}</span>)}</div>{!young && <Link href="/tu-vung" className="mt-2 inline-block font-semibold text-teal underline">{t("Ôn ngay", "Review now")}</Link>}</div>}<div className="flex flex-wrap justify-center gap-3"><Link href="/hoc" className="btn btn-soft btn-xl">{t("Nghỉ thôi", "Stop here")}</Link><button className="btn btn-main btn-xl" onClick={() => { setRes(null); setManual(0); setRun(run + 1); }}>{t("Chơi lại", "Play again")}</button></div></div>
        : <g.C key={run} pool={pool} level={level} onDone={done} />}
    </Page>
  );
}
