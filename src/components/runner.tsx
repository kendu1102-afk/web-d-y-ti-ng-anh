"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { norm, shuffle, useApp } from "@/lib/client";
import type { Exercise, Word } from "@/lib/types";
import { WordArt } from "./art";
import { Guide, Speak } from "./ui";

const PRAISE = ["Giỏi lắm!", "Great job!", "Chính xác!", "Well done!", "Tuyệt vời!"];
const TRY = ["Không sao đâu, thử lại nhé!", "Gần đúng rồi!", "Mình xem lại một chút nhé!"];

/** Sinh câu hỏi từ danh sách từ: nghe chọn hình, nhìn hình chọn từ, nghĩa. */
export function wordExercises(ws: Word[], pool: Word[], n: number): (Exercise & { word?: string })[] {
  return shuffle(ws).slice(0, n).map((w, i) => {
    const others = shuffle(pool.filter((x) => x.en !== w.en && x.vi !== w.vi)).slice(0, 2);
    const options = shuffle([w, ...others]).map((x) => x.en);
    const kind = i % 3;
    return { type: "choice", word: w.en, q: kind === 0 ? "Nghe và chọn hình đúng" : kind === 1 ? `"${w.vi}" là từ nào?` : `Từ nào có nghĩa là "${w.vi}"?`, options, answer: options.indexOf(w.en), explain: `${w.en} = ${w.vi}`, ...(kind === 0 ? { say: w.en } : {}) };
  });
}

export function Runner({ items, onDone, retry = true }: { items: (Exercise & { word?: string })[]; onDone: (r: { correct: number; total: number; wrong: string[]; right: string[] }) => void; retry?: boolean }) {
  const { kid, words, say, settings, voice, t } = useApp();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const [state, setState] = useState<"ask" | "good" | "try" | "shown">("ask");
  const [built, setBuilt] = useState<number[]>([]);
  const [text, setText] = useState("");
  const score = useRef({ correct: 0, wrong: [] as string[], right: [] as string[] });
  const nextRef = useRef<HTMLButtonElement>(null);
  const ex = items[i];
  const opts = useMemo(() => ("options" in ex ? shuffle(ex.options.map((label, k) => ({ label, k }))) : []), [ex]);
  const tokens = useMemo(() => (ex.type === "order" ? shuffle(ex.answer.split(" ")) : []), [ex]);
  const audio = ex.type === "choice" ? ex.say : undefined;
  useEffect(() => { if (audio) { const h = setTimeout(() => say(audio), 350); return () => clearTimeout(h); } }, [i]); // eslint-disable-line
  useEffect(() => { if (state === "good" || state === "shown") nextRef.current?.focus(); }, [state]);

  const judge = (ok: boolean) => {
    const key = ex.word;
    if (ok) { if (tries === 0) { score.current.correct++; if (key) score.current.right.push(key); } setState("good"); return; }
    if (tries === 0 && key) score.current.wrong.push(key);
    if (retry && tries === 0) { setTries(1); setState("try"); } else setState("shown");
  };
  const next = () => {
    if (i + 1 >= items.length) return onDone({ correct: score.current.correct, total: items.length, wrong: score.current.wrong, right: score.current.right });
    setI(i + 1); setPicked(null); setTries(0); setState("ask"); setBuilt([]); setText("");
  };
  const done = state === "good" || state === "shown";
  const pictures = opts.length > 0 && !!audio && opts.every((o) => words.has(o.label));
  const answerText = "options" in ex ? ex.options[ex.answer] : ex.type === "order" ? ex.answer : ex.accept[0];
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 text-sm font-semibold text-muted"><span>{i + 1} / {items.length}</span><div className="flex flex-1 gap-1" aria-hidden>{items.map((_, k) => <span key={k} className="h-2 flex-1 rounded-full" style={{ background: k < i ? "var(--teal)" : k === i ? "var(--sun)" : "var(--line)" }} />)}</div></div>
      <div className="card rise space-y-4" key={i}>
        <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-bold md:text-2xl">{ex.type === "order" ? t("Xếp thành câu", "Build the sentence") + `: "${ex.vi}"` : ex.q}</h2>{audio && <Speak text={audio} />}</div>
        {audio && <p className="sr-only">{t("Bấm nút loa để nghe lại.", "Press the speaker to replay.")}</p>}
        {"options" in ex && (
          <div className={pictures ? "grid grid-cols-3 gap-3" : "grid gap-3 sm:grid-cols-2"}>
            {opts.map((o) => { const w = pictures ? words.get(o.label)! : null; const st = done && o.k === ex.answer ? "good" : picked === o.k && state !== "ask" && o.k !== ex.answer ? "try" : undefined;
              return <button key={o.k} className={`opt ${pictures ? "!grid place-items-center gap-1 !text-center" : "text-lg"}`} data-state={st} disabled={done || (state === "try" && picked === o.k)} onClick={() => { setPicked(o.k); judge(o.k === ex.answer); }} aria-label={w ? w.vi : undefined}>{w ? <><WordArt w={w} size={kid ? 100 : 80} quiet />{done && <span className="word text-lg">{w.en}</span>}</> : o.label}</button>; })}
          </div>)}
        {ex.type === "order" && <>
          <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-line bg-sunken p-3" aria-label={t("Câu của bạn", "Your sentence")}>{built.map((k, p) => <button key={p} disabled={done} className="btn btn-main !min-h-11 !px-4" onClick={() => setBuilt(built.filter((_, q) => q !== p))}>{tokens[k]}</button>)}</div>
          <div className="flex flex-wrap gap-2">{tokens.map((tk, k) => <button key={k} disabled={built.includes(k) || done} className="btn btn-soft !min-h-11 !px-4" onClick={() => { setBuilt([...built, k]); if (state === "try") setState("ask"); }}>{tk}</button>)}</div>
          {!done && <button className="btn btn-main" disabled={built.length !== tokens.length} onClick={() => judge(built.map((k) => tokens[k]).join(" ") === ex.answer)}>{t("Kiểm tra", "Check")}</button>}</>}
        {ex.type === "type" && <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) judge(ex.accept.some((a) => norm(a) === norm(text))); }} className="flex flex-wrap gap-2"><input className="field flex-1" aria-label={ex.q} value={text} disabled={done} autoCapitalize="off" autoComplete="off" spellCheck={false} onChange={(e) => setText(e.target.value)} />{!done && <button className="btn btn-main">{t("Kiểm tra", "Check")}</button>}</form>}
      </div>
      {state !== "ask" && <div className="pop"><Guide mood={state === "good" ? "cheer" : state === "try" ? "thinking" : "happy"} size={kid ? 92 : 62}>
        {state === "good" ? <><b>{PRAISE[i % PRAISE.length]}</b> <span className="text-muted">{ex.explain}</span></> : state === "try" ? <b>{TRY[i % TRY.length]}</b> : <><b>{t("Đáp án", "Answer")}: {answerText}.</b> <span className="text-muted">{ex.explain}</span></>}</Guide></div>}
      {done && <button ref={nextRef} className="btn btn-main btn-xl w-full sm:w-auto" onClick={next}>{i + 1 >= items.length ? t("Xong!", "Finish") : t("Tiếp tục", "Next")} →</button>}
      {(!settings.sound || voice === "none") && audio && <p className="text-sm text-muted">{t("Chưa có âm thanh, từ cần nghe là", "No sound; the word is")}: <b>{audio}</b></p>}
    </div>
  );
}
