"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/client";
import type { Story } from "@/lib/types";
import { Buddy, Pic, Scene, type BuddyId, type Mood } from "./art";
import { Runner } from "./runner";
import { Speak } from "./ui";

export function StoryPlayer({ story, onDone }: { story: Story; onDone: (r: { correct: number; total: number }) => void }) {
  const { settings: s, say, hush, speaking, t, young, words } = useApp();
  const [p, setP] = useState(0); const [mode, setMode] = useState<"listen" | "self">("listen"); const [auto, setAuto] = useState(false); const [vi, setVi] = useState(s.viRatio === "high"); const [ans, setAns] = useState<number | null>(null); const [quiz, setQuiz] = useState(false); const [tip, setTip] = useState<{ en: string; vi: string } | null>(null);
  const page = story.pages[p]; const okd = useRef(0), asked = useRef(0), missed = useRef(false);
  const to = (n: number) => { hush(); setP(n); setAns(null); setTip(null); missed.current = false; };
  const next = page.next ?? p + 1; const blocked = (!!page.question && ans !== page.question.answer) || !!page.choices;
  useEffect(() => { if (quiz || mode !== "listen") return; let live = true; const h = setTimeout(() => say(page.en, { onEnd: () => { if (live && auto && !page.question && !page.choices && !page.end) setTimeout(() => live && to(next), 700); } }), 400); return () => { live = false; clearTimeout(h); }; }, [p, mode, auto, quiz]); // eslint-disable-line
  const gloss = new Map(story.words.map((w) => [w.en.toLowerCase(), w]));
  if (quiz) return <div className="space-y-4"><h2 className="text-2xl font-bold">{t("Con nhớ gì trong truyện?", "What do you remember?")}</h2><Runner items={story.quiz} onDone={(r) => onDone({ correct: r.correct + okd.current, total: r.total + asked.current })} /></div>;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2"><button className="btn btn-soft" aria-pressed={mode === "listen"} onClick={() => { hush(); setMode(mode === "listen" ? "self" : "listen"); setAuto(false); }}><Pic e={mode === "listen" ? "🎧" : "📖"} size={20} />{mode === "listen" ? t("Đang đọc cho tôi nghe", "Reading to me") : t("Tôi tự đọc", "I read myself")}</button>
        <button className="btn btn-soft" aria-pressed={auto} onClick={() => { hush(); setMode("listen"); setAuto(!auto); }}><Pic e={auto ? "⏸️" : "▶️"} size={20} />{auto ? t("Dừng tự chạy", "Stop") : t("Xem hoạt hình", "Auto-play")}</button><button className="btn btn-soft" aria-pressed={vi} onClick={() => setVi(!vi)}>{vi ? t("Ẩn tiếng Việt", "Hide Vietnamese") : t("Hiện tiếng Việt", "Show Vietnamese")}</button></div>
      <div key={p} className="rise"><Scene name={page.scene} label={page.vi}>{page.cast.map((c, i) => { const [who, mood] = c.split(":"); return <div key={i} className="w-[29%]"><Buddy who={who as BuddyId} size="100%" mood={(speaking && i === page.cast.length - 1 ? "talking" : mood) as Mood} /></div>; })}{page.props?.map((e, i) => <span key={i} className="mb-[4%] block w-[11%]"><Pic e={e} size="100%" className="bob" /></span>)}</Scene></div>
      <div className="card space-y-1"><div className="flex items-center gap-3"><p className="flex-1 text-2xl font-bold leading-snug">{page.en.split(" ").map((w, i) => { const c = w.replace(/[^\w'-]/g, "").toLowerCase(); const g = gloss.get(c) ?? (words.has(c) ? { en: c, vi: words.get(c)!.vi } : null); return <button key={i} className={`mr-1.5 rounded ${g ? "underline decoration-dotted decoration-2 underline-offset-4" : ""}`} onClick={() => { say(w); if (g) setTip(g); }}>{w}</button>; })}</p><Speak text={page.en} /><Speak text={page.en} slow /></div>{vi && <p className="text-lg text-muted">{page.vi}</p>}{tip && <p className="chip pop !text-base">{tip.en} = {tip.vi}</p>}{!young && <p className="text-sm text-muted">{t("Chạm vào từ để nghe. Từ gạch chân có nghĩa tiếng Việt.", "Tap a word to hear it.")}</p>}</div>
      {page.question && <div className="card space-y-3"><p className="text-lg font-bold">{page.question.q}</p><div className="grid gap-2 sm:grid-cols-2">{page.question.options.map((o, i) => <button key={o} className="opt text-lg" disabled={ans === page.question!.answer} data-state={ans === i ? (i === page.question!.answer ? "good" : "try") : undefined} onClick={() => { setAns(i); if (i === page.question!.answer) { asked.current++; if (!missed.current) okd.current++; } else missed.current = true; }}>{o}</button>)}</div>{ans !== null && <p role="status" className="font-semibold">{ans === page.question.answer ? t("Đúng rồi!", "Yes!") : t("Mình nghe lại câu truyện nhé!", "Let's listen again!")}</p>}</div>}
      {page.choices && <div className="card space-y-3"><p className="text-lg font-bold">{t("Con chọn đường nào?", "What happens next?")}</p><div className="grid gap-2 sm:grid-cols-2">{page.choices.map((c) => <button key={c.to} className="opt text-lg" onClick={() => to(c.to)}>{c.label}<span className="block text-sm font-normal text-muted">{c.vi}</span></button>)}</div></div>}
      <div className="flex gap-3"><button className="btn btn-soft" disabled={p === 0} onClick={() => to(0)}>{t("Từ đầu", "Restart")}</button>{!page.choices && <button disabled={blocked} className="btn btn-main btn-xl flex-1" onClick={() => { if (page.end) { hush(); setQuiz(true); } else to(next); }}>{page.end ? t("Câu hỏi cuối truyện", "Story quiz") : t("Trang sau", "Next page")} →</button>}</div>
    </div>
  );
}
