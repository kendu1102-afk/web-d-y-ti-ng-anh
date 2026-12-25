"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { shuffle, useApp } from "@/lib/client";
import type { Exercise, Skill, Word } from "@/lib/types";
import { RIDDLES } from "@/content/extra";
import { Buddy, Photo, Pic, Scene, WordArt } from "./art";
import { ScenarioPlayer } from "./scenario";
import { StoryPlayer } from "./story";
import { Runner } from "./runner";
import { Guide, RepeatBox, Speak } from "./ui";

export type Result = { correct: number; total: number; right: string[]; wrong: string[] };
type Props = { pool: Word[]; level: number; onDone: (r: Result) => void };
export type GameDef = { id: string; e: string; vi: string; en: string; how: string; skill: Skill; young?: boolean; C: (p: Props) => React.ReactNode };

type Round = { prompt: React.ReactNode; say?: string; options: { key: string; node: React.ReactNode; label: string }[]; answer: string; word?: string; explain: string };
/** Khung chung cho trò chọn đáp án: thử lại được, không trừ điểm nặng. */
function Pick({ rounds, onDone, pictures }: { rounds: Round[]; onDone: Props["onDone"]; pictures?: boolean }) {
  const { say, t, settings, voice } = useApp();
  const [i, setI] = useState(0); const [bad, setBad] = useState<string[]>([]); const [ok, setOk] = useState(false);
  const r = rounds[i]; const res = useRef<Result>({ correct: 0, total: rounds.length, right: [], wrong: [] });
  useEffect(() => { if (r.say) { const h = setTimeout(() => say(r.say!), 350); return () => clearTimeout(h); } }, [i]); // eslint-disable-line
  const choose = (k: string) => {
    if (ok) return;
    if (k === r.answer) { setOk(true); if (!bad.length) { res.current.correct++; if (r.word) res.current.right.push(r.word); } else if (r.word) res.current.wrong.push(r.word); if (r.word) say(r.word); }
    else { setBad([...bad, k]); if (r.say) say(r.say); }
  };
  const next = () => { if (i + 1 >= rounds.length) return onDone(res.current); setI(i + 1); setBad([]); setOk(false); };
  return (
    <div className="space-y-4"><Dots n={rounds.length} i={i} />
      <div key={i} className="rise space-y-4"><div className="card flex items-center justify-center gap-4 text-center text-2xl font-bold">{r.prompt}{r.say && <Speak text={r.say} big />}{r.say && !r.options.some((o) => o.key === r.answer && o.label === r.say) && (!settings.sound || voice === "none") && <span className="word">{r.say}</span>}</div>
        <div className={pictures ? "grid grid-cols-2 gap-3 sm:grid-cols-3" : "grid gap-3 sm:grid-cols-2"}>{r.options.map((o) => <button key={o.key} aria-label={o.label} disabled={ok || bad.includes(o.key)} data-state={ok && o.key === r.answer ? "good" : bad.includes(o.key) ? "try" : undefined} className={`opt ${pictures ? "!grid place-items-center" : "!text-center text-xl"}`} onClick={() => choose(o.key)}>{o.node}</button>)}</div></div>
      {bad.length > 0 && !ok && <Guide mood="thinking">{t("Không sao đâu, thử lại nhé!", "It's okay, try again!")}</Guide>}
      {ok && <div className="pop flex flex-wrap items-end justify-between gap-3"><Guide mood="cheer">Great job! <span className="font-normal text-muted">{r.explain}</span></Guide><button autoFocus className="btn btn-main btn-xl mb-6" onClick={next}>{t("Tiếp", "Next")} →</button></div>}</div>
  );
}
const Dots = ({ n, i }: { n: number; i: number }) => <div className="flex gap-1.5" role="img" aria-label={`Lượt ${i + 1} trên ${n}`}>{Array.from({ length: n }, (_, k) => <span key={k} className="h-3 flex-1 rounded-full" style={{ background: k < i ? "var(--teal)" : k === i ? "var(--sun)" : "var(--line)" }} />)}</div>;
const take = (pool: Word[], n: number) => shuffle(pool.slice(0, Math.max(n + 4, 14))).slice(0, n);
const others = (pool: Word[], w: Word, n: number, ok: (x: Word) => boolean = () => true) => shuffle(pool.filter((x) => x.en !== w.en && x.vi !== w.vi && x.emoji + (x.num ?? "") + (x.color ?? "") !== w.emoji + (w.num ?? "") + (w.color ?? "") && ok(x))).slice(0, n);
const picOpt = (w: Word) => ({ key: w.en, node: <WordArt w={w} size={110} quiet />, label: w.vi });
const txtOpt = (s: string) => ({ key: s, node: <span className="word">{s}</span>, label: s });
const ROUNDS = 6;

function ListenPick({ pool, level, onDone }: Props) {
  const rounds = useMemo<Round[]>(() => take(pool, ROUNDS).map((w) => ({ prompt: <Buddy size={80} mood="talking" who="fox" />, say: w.en, options: shuffle([w, ...others(pool, w, level + 1)]).map(picOpt), answer: w.en, word: w.en, explain: `${w.en} = ${w.vi}` })), []); // eslint-disable-line
  return <Pick rounds={rounds} onDone={onDone} pictures />;
}
function ListenGuess({ pool, level, onDone }: Props) {
  const { t } = useApp();
  const rounds = useMemo<Round[]>(() => take(pool, ROUNDS).map((w) => ({ prompt: <span>{t("Bạn nghe thấy từ nào?", "What did you hear?")}{level < 2 && <span className="block text-lg font-normal text-muted">Gợi ý: {w.en[0]}{w.en.slice(1).replace(/[a-z]/gi, " _")}</span>}</span>, say: w.en, options: shuffle([w, ...others(pool, w, level + 1)]).map((x) => txtOpt(x.en)), answer: w.en, word: w.en, explain: `${w.en} = ${w.vi}` })), []); // eslint-disable-line
  return <Pick rounds={rounds} onDone={onDone} />;
}
function FillGame({ pool, level, onDone }: Props) {
  const rounds = useMemo<Round[]>(() => { const ok = pool.filter((w) => new RegExp(`\\b${w.en}\\b`, "i").test(w.example)); return take(ok, ROUNDS).map((w) => ({ prompt: <span className="flex items-center gap-4"><WordArt w={w} size={90} quiet /><span>{w.example.replace(new RegExp(`\\b${w.en}\\b`, "i"), "____")}<span className="block text-base font-normal text-muted">{w.exampleVi}</span></span></span>, options: shuffle([w, ...others(ok, w, level + 1)]).map((x) => txtOpt(x.en)), answer: w.en, word: w.en, explain: w.example })); }, []); // eslint-disable-line
  return <Pick rounds={rounds} onDone={onDone} />;
}
const firstSound = (w: Word) => { const s = w.ipa.replace(/[/ˈˌ]/g, ""); return /^(tʃ|dʒ)/.test(s) ? s.slice(0, 2) : /^[pbtdkɡfvθðszʃhmnlrwj]/.test(s) ? s[0] : ""; };
function Phonics({ pool, level, onDone }: Props) {
  const { words } = useApp();
  const rounds = useMemo<Round[]>(() => { const all = [...words.values()].filter((w) => firstSound(w) && !w.en.includes(" ")); const cand = shuffle(all.filter((w) => all.some((x) => x.en !== w.en && firstSound(x) === firstSound(w)))); const seen = new Set<string>();
    return cand.filter((w) => !seen.has(firstSound(w)) && seen.add(firstSound(w))).slice(0, ROUNDS).map((w) => { const s = firstSound(w); const right = shuffle(all.filter((x) => x.en !== w.en && firstSound(x) === s))[0]; return { prompt: <span>Từ nào bắt đầu bằng âm <b className="text-brand">/{s}/</b> như “{w.en}”?</span>, say: w.en, options: shuffle([right, ...others(all, right, level + 1, (x) => firstSound(x) !== s)]).map((x) => ({ key: x.en, label: x.en, node: <span className="flex items-center justify-center gap-3"><Pic e={x.emoji} size={48} />{x.en}</span> })), answer: right.en, word: right.en, explain: `${w.en} và ${right.en} cùng bắt đầu bằng /${s}/` }; }); }, []); // eslint-disable-line
  return <Pick rounds={rounds} onDone={onDone} />;
}
const ACTS: [string, string, string][] = [["run", "Run!", "Chạy"], ["jump", "Jump!", "Nhảy lên"], ["sleep", "Go to sleep!", "Đi ngủ"], ["eat", "Eat your lunch!", "Ăn trưa"], ["dance", "Let's dance!", "Cùng nhảy múa"], ["drink", "Drink some water!", "Uống nước"], ["read", "Read a book!", "Đọc sách"], ["sing", "Sing a song!", "Hát một bài"], ["swim", "Let's swim!", "Cùng bơi"], ["wave", "Wave your hand!", "Vẫy tay"]];
function ActionGame({ level, onDone }: Props) {
  const rounds = useMemo<Round[]>(() => shuffle(ACTS).slice(0, ROUNDS).map((a) => ({ prompt: <span className="word text-3xl">{a[1]}</span>, say: a[1], options: shuffle([a, ...shuffle(ACTS.filter((x) => x !== a)).slice(0, level + 1)]).map((x) => ({ key: x[0], node: <Photo word={x[0]} size={120} label="" />, label: x[2] })), answer: a[0], word: a[0], explain: `${a[1]} = ${a[2]}!` })), []); // eslint-disable-line
  return <Pick rounds={rounds} onDone={onDone} pictures />;
}
function Riddle({ onDone }: Props) {
  const { words, young, settings } = useApp();
  const rounds = useMemo<Round[]>(() => shuffle(RIDDLES).slice(0, 5).map((r) => ({ prompt: <span>{r.clue}{(young || settings.viRatio === "high") && <span className="block text-base font-normal text-muted">{r.vi}</span>}</span>, say: r.clue, options: r.options.map((o) => ({ key: o, label: o, node: <span className="grid place-items-center gap-1">{words.get(o) && <Pic e={words.get(o)!.emoji} size={70} />}{o}</span> })), answer: r.options[r.answer], word: words.has(r.options[r.answer]) ? r.options[r.answer] : undefined, explain: `Đáp án: ${r.options[r.answer]}` })), []); // eslint-disable-line
  return <Pick rounds={rounds} onDone={onDone} pictures />;
}
const COMICS: { scene: string; a: string; b: string; first: string; vi: string; options: string[]; answer: number; end: string }[] = [
  { scene: "city", a: "fox", b: "robot", first: "Hello! What's your name?", vi: "Xin chào! Bạn tên gì?", options: ["My name is Bo.", "It's green.", "Good night!"], answer: 0, end: "Nice to meet you, Bo!" }, { scene: "market", a: "bunny", b: "bear", first: "Do you like carrots?", vi: "Bạn thích cà rốt không?", options: ["I'm seven.", "No, but I like honey!", "It's Monday."], answer: 1, end: "Honey is yummy, too!" },
  { scene: "home", a: "bear", b: "fox", first: "I'm hungry!", vi: "Mình đói!", options: ["Goodbye!", "It's a clock.", "Here is some bread."], answer: 2, end: "Thank you, Foxy!" }, { scene: "forest", a: "robot", b: "bunny", first: "Can you jump?", vi: "Bạn nhảy được không?", options: ["Yes, I can!", "Yes, it is red.", "I'm from Hue."], answer: 0, end: "Wow, so high!" },
  { scene: "school", a: "fox", b: "bunny", first: "Can I borrow a pencil?", vi: "Cho mình mượn bút chì nhé?", options: ["Sure, here you are.", "I'm sleeping.", "It's Sunday."], answer: 0, end: "Thanks! You're a good friend." } ];
function Comic({ onDone }: Props) {
  const { say, t } = useApp(); const list = useMemo(() => shuffle(COMICS).slice(0, 4), []); const [i, setI] = useState(0); const [bad, setBad] = useState<number[]>([]); const [ok, setOk] = useState(false); const c = list[i]; const score = useRef(0);
  const opts = useMemo(() => shuffle(c.options.map((x, k) => ({ x, k }))), [c]); useEffect(() => { const h = setTimeout(() => say(c.first), 400); return () => clearTimeout(h); }, [i]); // eslint-disable-line
  const Bubble = ({ children, right }: { children: React.ReactNode; right?: boolean }) => <div className={`absolute top-[5%] ${right ? "right-[4%]" : "left-[4%]"} max-w-[62%] rounded-2xl bg-white px-3 py-2 text-sm font-bold text-[#17343f] sm:text-base`}>{children}</div>;
  return <div className="space-y-4"><Dots n={list.length} i={i} /><div key={i} className="rise grid gap-3 md:grid-cols-3"><div className="relative"><Scene name={c.scene}><div className="w-[36%]"><Buddy who={c.a as any} mood="talking" size="100%" /></div></Scene><Bubble>{c.first}</Bubble></div><div className="relative"><Scene name={c.scene}><div className="w-[36%]"><Buddy who={c.b as any} mood={ok ? "talking" : "thinking"} size="100%" /></div></Scene><Bubble right>{ok ? c.options[c.answer] : "?"}</Bubble></div><div className="relative" style={{ opacity: ok ? 1 : 0.35 }}><Scene name={c.scene}><div className="w-[32%]"><Buddy who={c.a as any} mood="cheer" size="100%" /></div><div className="w-[32%]"><Buddy who={c.b as any} mood="cheer" size="100%" /></div></Scene>{ok && <Bubble>{c.end}</Bubble>}</div></div>
    <p className="text-center text-lg font-semibold">{t("Chọn lời thoại cho khung thứ hai", "Pick the line for panel two")} <span className="text-muted">({c.vi})</span></p><div className="grid gap-3 sm:grid-cols-3">{opts.map(({ x, k }) => <button key={k} className="opt !text-center text-lg" disabled={ok || bad.includes(k)} data-state={ok && k === c.answer ? "good" : bad.includes(k) ? "try" : undefined} onClick={() => { if (k === c.answer) { if (!bad.length) score.current++; setOk(true); say(x + " ... " + c.end); } else { setBad([...bad, k]); say(c.first); } }}>{x}</button>)}</div>
    {ok && <button autoFocus className="btn btn-main btn-xl w-full" onClick={() => { if (i + 1 >= list.length) onDone({ correct: score.current, total: list.length, right: [], wrong: [] }); else { setI(i + 1); setBad([]); setOk(false); } }}>{t("Tiếp", "Next")} →</button>}</div>;
}
/** Ghép từ với hình: chọn một từ rồi chọn hình (không cần kéo thả, dùng được bàn phím). */
function Match({ pool, level, onDone }: Props) {
  const { say, t } = useApp(); const ws = useMemo(() => take(pool.filter((w, i, a) => a.findIndex((x) => x.vi === w.vi || (x.emoji === w.emoji && x.num === w.num && x.color === w.color)) === i), 3 + level), []); const pics = useMemo(() => shuffle(ws), [ws]); // eslint-disable-line
  const [sel, setSel] = useState(""); const [done, setDone] = useState<string[]>([]); const [wrong, setWrong] = useState<string[]>([]); const [shake, setShake] = useState("");
  const pick = (w: Word) => { if (!sel) return; if (w.en === sel) { const d = [...done, sel]; setDone(d); setSel(""); say(w.en); if (d.length === ws.length) setTimeout(() => onDone({ correct: ws.length - new Set(wrong).size, total: ws.length, right: ws.map((x) => x.en).filter((x) => !wrong.includes(x)), wrong: [...new Set(wrong)] }), 900); } else { setWrong([...wrong, sel]); setShake(w.en); say(sel); setTimeout(() => setShake(""), 600); } };
  return <div className="space-y-5"><p className="text-center text-lg font-semibold" aria-live="polite">{sel ? <>{t("Hình nào là", "Which picture is")} <b className="text-brand">{sel}</b>?</> : t("Chọn một từ trước", "Pick a word first")}</p><div className="flex flex-wrap justify-center gap-3">{ws.map((w) => <button key={w.en} disabled={done.includes(w.en)} aria-pressed={sel === w.en} data-state={done.includes(w.en) ? "good" : undefined} className="opt word text-2xl" onClick={() => { setSel(w.en); say(w.en); }}>{w.en}</button>)}</div>
    <div className="grid grid-cols-3 gap-3">{pics.map((w) => <button key={w.en} aria-label={w.vi} disabled={done.includes(w.en) || !sel} data-state={done.includes(w.en) ? "good" : shake === w.en ? "try" : undefined} className="opt !grid place-items-center" onClick={() => pick(w)}><WordArt w={w} size={100} quiet /></button>)}</div></div>;
}
function Memory({ pool, level, onDone }: Props) {
  const { say, t } = useApp(); const n = 2 + level * 2; const ws = useMemo(() => take(pool.filter((w, i, a) => a.findIndex((x) => x.emoji === w.emoji && x.num === w.num) === i), n), []); // eslint-disable-line
  const cards = useMemo(() => shuffle(ws.flatMap((w) => [{ w, k: "p" }, { w, k: "t" }])), [ws]); const [open, setOpen] = useState<number[]>([]); const [done, setDone] = useState<string[]>([]); const [moves, setMoves] = useState(0);
  const flip = (i: number) => { if (open.length === 2 || open.includes(i)) return; const o = [...open, i]; setOpen(o); say(cards[i].w.en); if (o.length === 2) { setMoves(moves + 1); const [a, b] = o.map((x) => cards[x].w.en); setTimeout(() => { if (a === b) { const d = [...done, a]; setDone(d); if (d.length === ws.length) onDone({ correct: ws.length, total: ws.length, right: ws.map((x) => x.en), wrong: [] }); } setOpen([]); }, 1100); } };
  return <div className="space-y-3"><p className="text-center text-lg font-semibold">{t("Tìm cặp từ và hình giống nhau", "Match words with pictures")} · {done.length}/{ws.length} {t("cặp", "pairs")} · {moves} {t("lượt", "moves")}</p><div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{cards.map((c, i) => { const up = open.includes(i) || done.includes(c.w.en); return <button key={i} onClick={() => flip(i)} disabled={done.includes(c.w.en)} data-state={done.includes(c.w.en) ? "good" : undefined} aria-label={up ? (c.k === "t" ? c.w.en : c.w.vi) : `Thẻ úp số ${i + 1}`} className="opt !grid aspect-square place-items-center !p-1 !text-center" style={up ? undefined : { background: "var(--teal)", borderColor: "var(--teal)" }}>{up ? c.k === "p" ? <WordArt w={c.w} size={84} quiet /> : <span className="word text-xl">{c.w.en}</span> : <Pic e="🌱" size={40} />}</button>; })}</div></div>;
}
function Order({ onDone }: Props) {
  const { items, learner } = useApp(); const list = useMemo(() => { const ok = items("lesson").filter((l) => l.level === learner!.level || l.level === "pre-a1").flatMap((l) => l.data.exercises).filter((e) => e.type === "order"); return shuffle(ok).slice(0, 5) as Exercise[]; }, []); // eslint-disable-line
  return <Runner items={list} onDone={(r) => onDone(r)} />;
}
function Spell({ pool, level, onDone }: Props) {
  const { say, t } = useApp(); const ws = useMemo(() => take(pool.filter((w) => /^[a-z]+$/.test(w.en) && w.en.length <= 3 + level * 2), 5), []); const [i, setI] = useState(0); const w = ws[i]; const [pos, setPos] = useState(0); const miss = useRef<Set<string>>(new Set()); const [no, setNo] = useState(-1); // eslint-disable-line
  const tiles = useMemo(() => shuffle([...w.en, ...shuffle([..."abcdefghijklmnoprstuvw"].filter((c) => !w.en.includes(c))).slice(0, level)]), [w]); const [used, setUsed] = useState<number[]>([]); useEffect(() => { const h = setTimeout(() => say(w.en), 350); return () => clearTimeout(h); }, [i]); // eslint-disable-line
  const full = pos === w.en.length;
  return <div className="space-y-5 text-center"><Dots n={ws.length} i={i} /><div key={i} className="rise grid place-items-center gap-2"><WordArt w={w} size={150} quiet /><p className="text-muted">{w.vi}</p><Speak text={w.en} /></div><div className="flex justify-center gap-2" aria-live="polite" aria-label={w.en.slice(0, pos)}>{[...w.en].map((c, k) => <span key={k} className="word grid size-12 place-items-center rounded-xl border-2 border-line bg-surface text-3xl font-bold" style={k < pos ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}>{k < pos ? c : ""}</span>)}</div>
    <div className="flex flex-wrap justify-center gap-2">{tiles.map((c, k) => <button key={k} disabled={used.includes(k) || full} data-state={no === k ? "try" : undefined} className="opt word size-16 !p-0 !text-center text-3xl" onClick={() => { if (c === w.en[pos]) { setUsed([...used, k]); setPos(pos + 1); setNo(-1); if (pos + 1 === w.en.length) say(w.en); } else { miss.current.add(w.en); setNo(k); } }}>{c}</button>)}</div>{no >= 0 && !full && <p className="font-semibold text-muted">{t("Gần đúng rồi, thử chữ khác nhé!", "Close! Try another letter.")}</p>}
    {full && <button autoFocus className="btn btn-main btn-xl" onClick={() => { if (i + 1 >= ws.length) onDone({ correct: ws.length - miss.current.size, total: ws.length, right: ws.map((x) => x.en).filter((x) => !miss.current.has(x)), wrong: [...miss.current] }); else { setI(i + 1); setPos(0); setUsed([]); setNo(-1); } }}>{t("Tiếp", "Next")} →</button>}</div>;
}
const GROUPS: [string, string, string, string][] = [["animals", "🐾", "Động vật", "Animals"], ["fruit", "🍎", "Trái cây", "Fruit"], ["home-things", "🏠", "Đồ trong nhà", "Things at home"], ["family", "👪", "Gia đình", "Family"]];
function Sort({ level, onDone }: Props) {
  const { items, say, t } = useApp(); const groups = useMemo(() => shuffle(GROUPS).slice(0, level > 1 ? 3 : 2), []); const list = useMemo(() => shuffle(groups.flatMap((g) => shuffle(items("lesson").find((l) => l.id === g[0])?.data.words ?? []).slice(0, 4).map((w) => ({ w, g: g[0] })))), [groups]); const [i, setI] = useState(0); const [miss, setMiss] = useState<string[]>([]); const [no, setNo] = useState(""); const c = list[i]; // eslint-disable-line
  useEffect(() => { if (c) { const h = setTimeout(() => say(c.w.en), 300); return () => clearTimeout(h); } }, [i]); // eslint-disable-line
  return <div className="space-y-5"><Dots n={list.length} i={i} /><div key={i} className="card pop grid place-items-center"><WordArt w={c.w} size={140} quiet /><p className="word text-3xl font-bold">{c.w.en}</p></div><p className="text-center text-lg font-semibold" aria-live="polite">{no ? t("Thử giỏ khác nhé!", "Try another basket!") : t("Bỏ vào giỏ nào?", "Which basket?")}</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{groups.map((g) => <button key={g[0]} data-state={no === g[0] ? "try" : undefined} className="opt !grid place-items-center !text-center text-lg" onClick={() => { if (g[0] !== c.g) { setNo(g[0]); if (!miss.includes(c.w.en)) setMiss([...miss, c.w.en]); return; } setNo(""); if (i + 1 >= list.length) onDone({ correct: list.length - miss.length, total: list.length, right: list.map((x) => x.w.en).filter((x) => !miss.includes(x)), wrong: miss }); else setI(i + 1); }}><Pic e={g[1]} size={64} />{g[2]}<span className="text-sm font-normal text-muted">{g[3]}</span></button>)}</div></div>;
}
function Adventure({ onDone }: Props) {
  const { items, learner } = useApp(); const list = useMemo(() => items("story").filter((s) => s.data.pages.some((p) => p.choices)), [items]); const ok = list.filter((s) => s.ages.includes(learner!.age_group)); const [st] = useState(() => shuffle(ok.length ? ok : list)[0]);
  return <StoryPlayer story={st.data} onDone={(r) => onDone({ ...r, right: [], wrong: [] })} />;
}
function Role({ onDone }: Props) {
  const { items, learner, young } = useApp(); const list = items("scenario").filter((s) => s.ages.includes(learner!.age_group) && (young ? s.level === "pre-a1" : ["pre-a1", "a1", learner!.level].includes(s.level))); const [sc] = useState(() => shuffle(list.length ? list : items("scenario"))[0]);
  return <ScenarioPlayer data={sc.data} onDone={(r) => onDone({ ...r, right: [], wrong: [] })} />;
}
function Repeat({ pool, onDone }: Props) {
  const { t, young } = useApp(); const ws = useMemo(() => take(pool, 5), []); const [i, setI] = useState(0); const w = ws[i]; // eslint-disable-line
  return <div className="space-y-4"><Dots n={5} i={i} /><div className="grid place-items-center"><WordArt w={w} size={160} quiet /></div><RepeatBox key={i} text={young ? w.en : w.example} vi={young ? w.vi : w.exampleVi} /><button className="btn btn-main btn-xl w-full" onClick={() => (i + 1 >= ws.length ? onDone({ correct: 0, total: 0, right: [], wrong: [] }) : setI(i + 1))}>{t("Tiếp", "Next")} →</button></div>;
}
export const GAMES: GameDef[] = [
  { id: "nghe-chon-hinh", e: "👂", vi: "Nghe và chọn hình", en: "Listen and pick", how: "Bấm loa để nghe một từ, rồi chạm vào hình đúng.", skill: "listening", young: true, C: ListenPick },
  { id: "ghep-tu", e: "🧩", vi: "Ghép từ với hình", en: "Match", how: "Chạm vào một từ, rồi chạm vào hình của từ đó.", skill: "vocabulary", young: true, C: Match },
  { id: "lat-the", e: "🃏", vi: "Lật thẻ tìm cặp", en: "Memory", how: "Lật hai thẻ mỗi lượt. Tìm từ và hình cùng nghĩa.", skill: "vocabulary", young: true, C: Memory },
  { id: "xep-cau", e: "🧱", vi: "Xếp từ thành câu", en: "Build a sentence", how: "Chạm các từ theo đúng thứ tự để tạo thành câu.", skill: "grammar", C: Order },
  { id: "dien-tu", e: "✍️", vi: "Điền từ còn thiếu", en: "Fill the gap", how: "Đọc câu, nhìn hình và chọn từ còn thiếu.", skill: "vocabulary", C: FillGame },
  { id: "nghe-doan", e: "🕵️", vi: "Nghe và đoán từ", en: "Guess the word", how: "Nghe kỹ rồi chọn từ bạn vừa nghe.", skill: "listening", C: ListenGuess },
  { id: "chu-cai", e: "🔤", vi: "Chọn chữ cái", en: "Spell it", how: "Chạm từng chữ cái để viết thành từ trong hình.", skill: "writing", C: Spell },
  { id: "san-am", e: "🎵", vi: "Săn âm đầu", en: "Sound hunt", how: "Nghe từ mẫu, tìm từ khác bắt đầu bằng cùng một âm.", skill: "pronunciation", C: Phonics },
  { id: "phieu-luu", e: "🧭", vi: "Phiêu lưu theo truyện", en: "Story adventure", how: "Nghe truyện và chọn đường đi cho nhân vật.", skill: "reading", young: true, C: Adventure },
  { id: "dong-vai", e: "🎭", vi: "Đóng vai hội thoại", en: "Role play", how: "Nghe nhân vật nói, rồi chọn câu trả lời phù hợp.", skill: "speaking", C: Role },
  { id: "phan-loai", e: "🧺", vi: "Phân loại vào giỏ", en: "Sort it", how: "Xem hình và chọn giỏ đúng chủ đề.", skill: "vocabulary", young: true, C: Sort },
  { id: "hanh-dong", e: "🏃", vi: "Làm theo lời nói", en: "Action!", how: "Nghe câu tiếng Anh, chọn bạn đang làm đúng hành động.", skill: "listening", young: true, C: ActionGame },
  { id: "nhac-lai", e: "🦜", vi: "Nghe và nhắc lại", en: "Parrot time", how: "Nghe mẫu rồi nói theo. Có thể ghi âm để nghe lại giọng mình.", skill: "speaking", young: true, C: Repeat },
  { id: "truyen-tranh", e: "💭", vi: "Hoàn thành truyện tranh", en: "Finish the comic", how: "Chọn lời thoại đúng cho bong bóng còn trống.", skill: "reading", C: Comic },
  { id: "cau-do", e: "❓", vi: "Giải đố tiếng Anh", en: "Riddles", how: "Nghe câu đố và đoán xem đó là gì.", skill: "reading", C: Riddle },
];
