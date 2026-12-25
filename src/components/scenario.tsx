"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { shuffle, useApp } from "@/lib/client";
import type { Scenario } from "@/lib/types";
import { Buddy, Pic } from "./art";
import { Speak } from "./ui";

/** Hội thoại theo kịch bản biên soạn sẵn, không dùng AI. */
export function ScenarioPlayer({ data, onDone }: { data: Scenario; onDone: (r: { correct: number; total: number }) => void }) {
  const { settings: s, say, speaking, t } = useApp();
  const [i, setI] = useState(0); const [log, setLog] = useState<{ me: boolean; en: string; vi: string }[]>([]); const [fb, setFb] = useState<{ ok: boolean; text: string } | null>(null); const [vi, setVi] = useState(s.viRatio === "high");
  const tried = useRef(false); const score = useRef(0); const turn = data.turns[i]; const opts = useMemo(() => shuffle(turn.options), [turn]);
  useEffect(() => { const h = setTimeout(() => say(turn.ai), 350); return () => clearTimeout(h); }, [i]); // eslint-disable-line
  const answered = fb?.ok;
  return (
    <div className="space-y-4"><div className="space-y-3">{log.map((l, k) => <Bubble key={k} {...l} showVi={vi} />)}
      <div className="flex items-end gap-2"><div className="shrink-0"><Buddy who={s.companion} mood={speaking ? "talking" : fb ? (fb.ok ? "cheer" : "thinking") : "happy"} size={88} /></div><div className="card !py-3" aria-live="polite"><p className="text-xl font-bold">{s.subtitles ? turn.ai : t("(nghe và trả lời)", "(listen and reply)")}</p>{vi && <p className="text-muted">{turn.vi}</p>}<div className="mt-1 flex gap-1"><Speak text={turn.ai} /><Speak text={turn.ai} slow /></div></div></div></div>
      <button className="font-semibold text-teal" aria-pressed={vi} onClick={() => setVi(!vi)}>{vi ? t("Ẩn bản dịch", "Hide translation") : t("Hiện bản dịch", "Show translation")}</button>
      {!answered && <div className="grid gap-2 sm:grid-cols-2">{opts.map((o) => <button key={o.en} className="opt text-lg" onClick={() => { setFb({ ok: o.ok, text: o.feedback }); if (o.ok) { if (!tried.current) score.current++; say(o.en); setLog([...log, { me: false, en: turn.ai, vi: turn.vi }, { me: true, en: o.en, vi: o.vi }]); } else tried.current = true; }}>{o.en}{vi && <span className="block text-sm font-normal text-muted">{o.vi}</span>}</button>)}</div>}
      {fb && <p className={`pop rounded-xl px-4 py-3 font-medium ${fb.ok ? "bg-good-soft" : "bg-try-soft"}`} role="status">{fb.ok ? "👍 " : "🙂 "}{fb.text}</p>}
      {answered && <button autoFocus className="btn btn-main btn-xl w-full" onClick={() => { if (i + 1 >= data.turns.length) return onDone({ correct: score.current, total: data.turns.length }); setLog(log.slice(0)); setI(i + 1); setFb(null); tried.current = false; }}>{i + 1 >= data.turns.length ? t("Hoàn thành", "Finish") : t("Nói tiếp", "Continue")} →</button>}</div>
  );
}
export function Bubble({ me, en, vi, showVi }: { me: boolean; en: string; vi?: string; showVi?: boolean }) {
  const { say } = useApp();
  return <div className={`flex ${me ? "justify-end" : ""}`}><div className={`max-w-[85%] rounded-2xl border border-line px-4 py-2 ${me ? "bg-soft" : "bg-surface"}`}><p className="text-lg font-semibold">{en} <button className="p-1 align-middle" aria-label={`Nghe: ${en}`} onClick={() => say(en)}><Pic e="🔊" size={18} /></button></p>{showVi && vi && <p className="text-sm text-muted">{vi}</p>}</div></div>;
}
