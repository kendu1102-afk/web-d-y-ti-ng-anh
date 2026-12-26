"use client";
import Link from "next/link";
import { use, useEffect, useMemo, useState } from "react";
import { useApp } from "@/lib/client";
import { nextLesson } from "@/lib/learn";
import { starsFor } from "@/lib/srs";
import type { Item } from "@/lib/types";
import { Buddy, Pic, WordArt } from "@/components/art";
import { DialogPlayer } from "@/components/dialog";
import { Runner, wordExercises } from "@/components/runner";
import { RewardPanel } from "@/components/rewards";
import { HouseCard } from "@/components/house";
import type { Earned } from "@/lib/rewards";
import { Guide, Note, RepeatBox, Speak, Stars, VoiceNotice } from "@/components/ui";

export default function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const { items } = useApp();
  const item = items("lesson").find((l) => l.id === id);
  if (!item) return <div className="mx-auto max-w-lg space-y-3 p-8"><Note kind="error">Không tìm thấy bài học này.</Note><Link href="/lo-trinh" className="btn btn-main">Về lộ trình</Link></div>;
  return <Lesson key={id} item={item} />;
}
type Step = "intro" | "words" | "explain" | "dialog" | "practice" | "read" | "speak" | "done";

function Lesson({ item }: { item: Item<"lesson"> }) {
  const { settings: s, t, young, record, words, items, learner, data, say } = useApp(); const L = item.data;
  const steps = useMemo<Step[]>(() => ["intro", "words", ...(young ? [] : ["explain" as const]), "dialog", "practice", ...(L.reading && !young ? ["read" as const] : []), "speak", "done"], [L, young]);
  const [k, setK] = useState(0); const [w, setW] = useState(0); const [res, setRes] = useState<{ correct: number; total: number; wrong: string[] } | null>(null); const [sp, setSp] = useState(0); const [earned, setEarned] = useState<Earned[] | null>(null);
  const step = steps[k]; const list = young ? L.words.slice(0, 6) : L.words; const word = list[w];
  const showVi = s.viRatio !== "low"; const [peek, setPeek] = useState(false);
  const go = () => { setK((x) => x + 1); window.scrollTo({ top: 0 }); };
  const drill = useMemo(() => { const we = wordExercises(list, [...words.values()].filter((x) => list.some((y) => y.en === x.en)).length > 3 ? list : [...words.values()], young ? 4 : 5).map((e) => (young && e.type === "choice" ? { ...e, q: "Nghe và chọn hình đúng", say: e.options[e.answer] } : e)); return young ? we : [...we, ...L.exercises]; }, [item.id]); // eslint-disable-line
  useEffect(() => { if (step === "words") { setPeek(false); const h = setTimeout(() => say(word.en), 300); return () => clearTimeout(h); } }, [step, w]); // eslint-disable-line
  const next = learner && data ? nextLesson(items("lesson").filter((l) => l.id !== item.id), learner, data) : null;
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-5">
      <div className="flex items-center gap-3"><Link href="/hoc" className="btn btn-soft !px-3" aria-label={t("Dừng bài, về trang của tôi", "Leave lesson")}><Pic e="✖️" size={18} /></Link><div className="flex flex-1 gap-1" role="img" aria-label={`Bước ${k + 1} trên ${steps.length}`}>{steps.map((x, i) => <span key={x} className="h-3 flex-1 rounded-full" style={{ background: i < k ? "var(--teal)" : i === k ? "var(--sun)" : "var(--line)" }} />)}</div></div>
      {step === "intro" && <div className="rise space-y-4"><p className="chip">{item.level.toUpperCase()} · {L.minutes} {t("phút", "min")} · {t("phù hợp", "ages")} {item.ages.join(", ")} {t("tuổi", "")}</p><h1 className="text-4xl font-bold">{L.title}</h1><p className="text-xl text-muted">{L.titleVi}</p>
        <Guide say={`Hello! Let's learn: ${L.title}`}>{t("Hôm nay chúng mình sẽ:", "Today we will:")}<ul className="mt-1 list-disc pl-5 text-base font-normal">{L.goals.map((g) => <li key={g}>{g}</li>)}</ul></Guide><VoiceNotice />
        {L.parentTip && young && <Note>{t("Gợi ý cho phụ huynh", "Parent tip")}: {L.parentTip}</Note>}<button className="btn btn-main btn-xl w-full" onClick={go}>{t("Bắt đầu", "Start")}</button></div>}
      {step === "words" && <div className="space-y-4"><div key={w} className="card pop grid place-items-center gap-2 text-center"><button onClick={() => say(word.en)} aria-label={`${t("Nghe từ", "Hear")} ${word.en}`} className="grid min-h-52 place-items-center"><WordArt w={word} size={210} /></button><p className="word text-5xl font-bold">{word.en}</p>{!young && <p className="text-muted">{word.ipa}</p>}
          {showVi || peek ? <p className="text-2xl">{word.vi}</p> : <button className="btn btn-soft" onClick={() => setPeek(true)}>{t("Xem nghĩa", "Show meaning")}</button>}
          <div className="flex gap-2"><Speak text={word.en} label={t("Nghe", "Listen")} /><Speak text={word.en} slow /></div>
          {!young && <p className="mt-2 rounded-xl bg-sunken px-4 py-2"><b>{word.example}</b> {showVi && <span className="text-muted">{word.exampleVi}</span>} <button onClick={() => say(word.example)} aria-label={`Nghe câu: ${word.example}`} className="p-2 align-middle"><Pic e="🔊" size={20} /></button></p>}<p className="font-semibold text-teal">{t("Nói to theo nào!", "Say it out loud!")}</p></div>
        <div className="flex gap-3"><button className="btn btn-soft" disabled={w === 0} onClick={() => setW(w - 1)}>← {t("Trước", "Back")}</button><button className="btn btn-main btn-xl flex-1" onClick={() => (w + 1 < list.length ? setW(w + 1) : go())}>{w + 1 < list.length ? `${t("Từ tiếp theo", "Next word")} (${w + 1}/${list.length})` : t("Đi tiếp", "Continue")} →</button></div></div>}
      {step === "explain" && <div className="rise space-y-4"><h2 className="text-3xl font-bold">{t("Hiểu cách dùng", "How it works")}</h2>{L.explainVi.map((e) => <p key={e} className="card text-lg">{e}</p>)}<ul className="space-y-2">{L.examples.map((e) => <li key={e.en} className="card flex items-center gap-3 !py-3"><Speak text={e.en} /><span><b className="text-lg">{e.en}</b>{showVi && <span className="block text-muted">{e.vi}</span>}</span></li>)}</ul>{L.pronunciation && <Note><b>{t("Phát âm", "Pronunciation")}: </b>{L.pronunciation} <Link className="font-semibold text-teal underline" href="/phat-am">{t("Vào phòng luyện âm", "Practice room")}</Link></Note>}{L.grammar && <p><Link href={`/ngu-phap?id=${L.grammar}`} className="font-semibold text-teal underline">{t("Đọc thêm ngữ pháp của bài", "More grammar")}</Link></p>}<button className="btn btn-main btn-xl w-full" onClick={go}>{t("Đi tiếp", "Continue")} →</button></div>}
      {step === "dialog" && <div className="rise space-y-4"><h2 className="text-3xl font-bold">{t("Xem và đóng vai", "Watch and role-play")}</h2><DialogPlayer lines={young ? L.dialog.slice(0, 4) : L.dialog} scene={L.region === "farm" ? "farm" : L.region === "city" ? "city" : L.region === "airport" ? "airport" : "home"} /><button className="btn btn-main btn-xl w-full" onClick={go}>{t("Đi tiếp", "Continue")} →</button></div>}
      {step === "practice" && <><h2 className="text-3xl font-bold">{t("Cùng luyện tập", "Practice")}</h2><Runner items={drill} onDone={(r) => {
        setRes(r); const wset = new Set(r.wrong);
        record({ lesson: { id: item.id, correct: r.correct, total: r.total }, result: { kind: "lesson", ref: item.id, skill: L.grammar ? "grammar" : "vocabulary", correct: r.correct, total: r.total }, words: list.map((x) => ({ word: x.en, correct: !wset.has(x.en) })) }).then((x) => { if (x) setEarned(x.earned); }); go(); }} /></>}
      {step === "read" && L.reading && <div className="rise space-y-4"><h2 className="text-3xl font-bold">{t("Đọc hiểu", "Reading")}</h2><div className="card space-y-3"><p className="text-xl leading-relaxed">{L.reading.text}</p><Speak text={L.reading.text} label={t("Đọc cho tôi nghe", "Read to me")} /><details><summary className="cursor-pointer py-2 font-semibold text-teal">{t("Xem bản dịch", "Translation")}</summary><p>{L.reading.vi}</p></details></div><button className="btn btn-main btn-xl w-full" onClick={go}>{t("Đi tiếp", "Continue")} →</button></div>}
      {step === "speak" && <div className="rise space-y-4"><h2 className="text-3xl font-bold">{t("Đến lượt bạn nói", "Your turn to speak")}</h2><RepeatBox key={sp} text={L.speaking[sp]} /><button className="btn btn-main btn-xl w-full" onClick={() => (sp + 1 < L.speaking.length ? setSp(sp + 1) : go())}>{sp + 1 < L.speaking.length ? `${t("Câu tiếp theo", "Next")} (${sp + 1}/${L.speaking.length})` : t("Hoàn thành", "Finish")} →</button></div>}
      {step === "done" && res && <div className="rise space-y-5 text-center"><Buddy who={s.companion} hat={s.hat} wear={s.wear} mood="cheer" size={180} className="mx-auto" /><h2 className="text-4xl font-bold">{t("Bạn làm được rồi!", "You did it!")}</h2><Stars n={starsFor(res.correct, res.total)} size={52} />{!young && s.theme === "adult" && <p className="text-muted">{res.correct}/{res.total} {t("câu đúng ngay lần đầu", "right first time")}</p>}
        {s.theme === "kid" && earned && <><RewardPanel earned={earned} region={L.region} /><HouseCard /></>}
        <div className="card text-left"><h3 className="text-xl font-bold">{t("Hôm nay bạn vừa học được", "Today you learned")}</h3><div className="mt-3 flex flex-wrap gap-2">{list.map((x) => <button key={x.en} onClick={() => say(x.en)} className="opt !grid !min-h-0 place-items-center !p-2 text-sm"><WordArt w={x} size={56} quiet />{x.en}</button>)}</div>{!young && <ul className="mt-3 list-disc pl-5">{L.goals.map((g) => <li key={g}>{g}</li>)}</ul>}{res.wrong.length > 0 && <p className="mt-3 text-muted">{t("Mình sẽ gặp lại các từ này", "We'll review")}: <b>{res.wrong.join(", ")}</b></p>}</div>
        {L.writing && !young && <p><Link className="font-semibold text-teal underline" href={`/doc-viet?bai=${item.id}`}>{t("Viết một đoạn ngắn về chủ đề này", "Write about this topic")}</Link></p>}
        <div className="flex flex-wrap justify-center gap-3"><Link href="/hoc" className="btn btn-soft btn-xl">{t("Nghỉ một chút", "Take a break")}</Link><Link href="/tro-choi" className="btn btn-soft btn-xl">{t("Chơi trò chơi", "Play a game")}</Link>{next && <Link href={`/bai-hoc/${next.id}`} className="btn btn-main btn-xl">{t("Bài tiếp theo", "Next lesson")}</Link>}</div></div>}
    </div>
  );
}
