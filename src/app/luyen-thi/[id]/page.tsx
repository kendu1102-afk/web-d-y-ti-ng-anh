"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useApp } from "@/lib/client";
import type { Exam } from "@/lib/types";
import { SpeakingTask, WritingTask } from "@/components/writing";
import { Note, Page, RepeatBox, Speak, VoiceNotice } from "@/components/ui";

export default function ExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const { items, t } = useApp(); const e = items("exam").find((x) => x.id === id); const [sec, setSec] = useState<number | null>(null); const [timed, setTimed] = useState(true);
  if (!e) return <Page title="Không tìm thấy bài thi" back="/luyen-thi"><Note>Hãy chọn kỳ thi khác.</Note></Page>; const d = e.data;
  if (sec !== null) return <Page title={d.sections[sec].name} sub={d.sections[sec].intro}><button className="btn btn-soft" onClick={() => setSec(null)}>← {t("Thoát phần này", "Leave section")}</button><VoiceNotice /><Section key={sec} exam={id} s={d.sections[sec]} timed={timed} /></Page>;
  return <Page title={d.title} sub={d.about} back="/luyen-thi"><dl className="card"><dt className="font-bold">Thang điểm</dt><dd>{d.scale}</dd><dt className="mt-3 font-bold">Định dạng</dt><dd><ul className="list-disc pl-5">{d.format.map((f) => <li key={f}>{f}</li>)}</ul></dd></dl>{d.historic && <Note>Kỳ thi này đã ngừng. Nếu cần chứng chỉ TOEFL, hãy xem <Link className="font-semibold text-teal underline" href="/luyen-thi/toefl-ibt">TOEFL iBT hiện hành</Link>.</Note>}
    {d.sections.length > 0 && <><label className="flex items-center gap-3 font-semibold"><input type="checkbox" className="size-5" checked={timed} onChange={(x) => setTimed(x.target.checked)} />Bật đồng hồ đếm giờ</label><div className="grid gap-3 sm:grid-cols-2">{d.sections.map((s, i) => <button key={s.name} className="opt !p-4" onClick={() => setSec(i)}><b className="text-lg">{s.name}</b><span className="block font-normal text-muted">{s.items.length} mục · {s.minutes} phút</span></button>)}</div></>}</Page>;
}
function Section({ s, exam, timed }: { s: Exam["sections"][0]; exam: string; timed: boolean }) {
  const { record } = useApp(); const [ans, setAns] = useState<Record<number, number>>({}); const [left, setLeft] = useState(s.minutes * 60); const [done, setDone] = useState(false); const mc = s.items.map((x, i) => ({ x, i })).filter((y) => y.x.type === "mc"); const score = mc.filter(({ x, i }) => x.type === "mc" && ans[i] === x.answer).length;
  const submit = () => { if (done) return; setDone(true); record({ result: { kind: "exam", ref: exam, skill: s.skill, correct: score, total: mc.length } }); window.scrollTo({ top: 0 }); };
  useEffect(() => { if (!timed || done) return; const h = setInterval(() => setLeft((x) => Math.max(0, x - 1)), 1000); return () => clearInterval(h); }, [timed, done]); useEffect(() => { if (left === 0 && !done && mc.length) submit(); }, [left]); // eslint-disable-line
  return <div className="space-y-5">{timed && !done && <p role="timer" className="sticky top-2 z-10 ml-auto w-fit rounded-full bg-ink px-4 py-1 font-bold tabular-nums text-bg">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</p>}{done && mc.length > 0 && <div className="card !bg-soft"><h2 className="text-2xl font-bold">Đúng {score}/{mc.length} câu</h2><p className="text-muted">Số câu đúng của bài luyện ngắn, không quy ra điểm {exam.toUpperCase()}. Xem giải thích từng câu bên dưới.</p></div>}
    {s.items.map((x, i) => x.type === "mc" ? <fieldset key={i} className="card space-y-3"><legend className="sr-only">Câu {i + 1}</legend>{x.passage && x.passage !== (s.items[i - 1] as any)?.passage && <p className="rounded-xl bg-sunken p-4 leading-relaxed">{x.passage}</p>}<div className="flex items-center gap-3">{x.audio && <Speak text={x.audio} />}<p className="text-lg font-semibold">{i + 1}. {x.q}</p></div><div className="grid gap-2">{x.options.map((o, k) => <button key={k} disabled={done} aria-pressed={ans[i] === k} data-state={done ? (k === x.answer ? "good" : ans[i] === k ? "try" : undefined) : undefined} className="opt" onClick={() => setAns({ ...ans, [i]: k })}>{o}</button>)}</div>{done && <p className="text-sm"><b>Giải thích: </b>{x.explain}{x.audio && <span className="block text-muted">Lời thoại: {x.audio}</span>}</p>}</fieldset>
      : x.type === "repeat" ? <RepeatBox key={i} text={x.audio} /> : x.kind === "writing" ? <WritingTask key={i} prompt={x.prompt} criteria={x.criteria} minWords={x.minWords} /> : <SpeakingTask key={i} prompt={x.prompt} criteria={x.criteria} />)}
    {mc.length > 0 && !done && <button className="btn btn-main btn-xl w-full" onClick={submit}>Nộp bài ({Object.keys(ans).length}/{mc.length})</button>}</div>;
}
