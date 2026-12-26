"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pic } from "@/components/art";
import { VoiceNotice } from "@/components/ui";
import { decksFor, shuffled, spoken, type Card, type Lang } from "@/content/toddler";
import VOICE from "@/content/vi-voice.json";
import { emojiFile } from "@/lib/emoji";
import { useApp } from "@/lib/client";

const INK = ["#d93b30", "#1e6fe0", "#2e8b3d", "#c25e00", "#8236b8", "#c7347a", "#0f766e"];
const src = (c?: Card) => (c?.photo ? `/photo/${c.photo}.webp` : c?.pic ? `/emoji/${emojiFile(c.pic)}.webp` : "");

const LANGS: [Lang, string, string][] = [["en", "Tiếng Anh", "Máy đọc tên bằng tiếng Anh."], ["vi", "Tiếng Việt", "Máy đọc tên bằng tiếng Việt."], ["both", "Cả hai", "Máy đọc tiếng Anh trước, tiếng Việt sau."]];
const KEY = "vta_be_lang", FILE = new Map(VOICE.map((w, i) => [w, i]));

/** Đọc một thẻ. Tiếng Việt dùng giọng của máy nếu có, không thì phát tiếng thu sẵn. */
function useReader(lang: Lang) {
  const { say, hush, settings } = useApp(); const turn = useRef(0), clip = useRef<HTMLAudioElement>(null);
  const stop = useCallback(() => { turn.current++; clip.current?.pause(); hush(); }, [hush]);
  const read = (c: Card) => {
    stop(); const me = turn.current, parts = spoken(c, lang);
    const go = (k: number) => {
      if (me !== turn.current || k >= parts.length) return;
      const then = () => { if (me === turn.current) setTimeout(() => go(k + 1), 350); };
      if (parts[k] === "en") return say(c.say, { rate: 0.75, onEnd: then });
      if (window.speechSynthesis?.getVoices().some((v) => v.lang.startsWith("vi"))) return say(c.vi, { lang: "vi-VN", rate: 0.8, onEnd: then });
      const n = FILE.get(c.vi); if (n === undefined || !settings.sound) return;
      const a = (clip.current ??= new Audio()); a.src = `/vi/${n}.mp3`; a.onended = then; a.play().catch(() => {});
    };
    go(0);
  };
  return { read, stop };
}

/** Một hình lớn duy nhất. Chạm bất cứ đâu để sang hình khác. */
function Player({ cards, lang, onExit }: { cards: Card[]; lang: Lang; onExit: () => void }) {
  const { read, stop } = useReader(lang); const [queue, setQueue] = useState(() => shuffled(cards)); const [n, setN] = useState(0); const [hint, setHint] = useState(false);
  const at = useRef(0), hold = useRef<ReturnType<typeof setTimeout>>(undefined); const card = queue[0];
  const next = useCallback(() => {
    if (performance.now() - at.current < 450) return; at.current = performance.now(); // bé hay đập nhiều lần liền
    setQueue((q) => (q.length > 1 ? q.slice(1) : shuffled(cards, q[0]))); setN((x) => x + 1);
  }, [cards]);
  useEffect(() => { read(card); const i = new Image(), s = src(queue[1]); if (s) i.src = s; /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [n]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onExit(); else if ((e.key === " " || e.key === "Enter" || e.key === "ArrowRight") && !(e.target as HTMLElement).closest?.("[data-exit]")) { e.preventDefault(); next(); } };
    addEventListener("keydown", key); document.body.style.overflow = "hidden"; let lock: { release(): Promise<void> } | undefined, off = false;
    (navigator as any).wakeLock?.request("screen").then((l: any) => { if (off) l.release(); else lock = l; }).catch(() => {});
    return () => { off = true; removeEventListener("keydown", key); document.body.style.overflow = ""; clearTimeout(hold.current); lock?.release().catch(() => {}); stop(); };
  }, [next, onExit, stop]);
  const press = () => { clearTimeout(hold.current); hold.current = setTimeout(onExit, 900); }, lift = () => clearTimeout(hold.current), ink = INK[(card.say.charCodeAt(0) + n) % INK.length];
  return <div className="fixed inset-0 z-50 select-none" style={{ background: card.color === "#ffffff" ? "#7cc4ee" : "#fff", touchAction: "manipulation", WebkitTouchCallout: "none" }} onContextMenu={(e) => e.preventDefault()}>
    <button aria-label={`${lang === "en" ? card.say : lang === "vi" ? card.vi : `${card.say}, ${card.vi}`}. Chạm để sang hình khác`} data-word={card.say} className="absolute inset-0 grid h-full w-full place-items-center outline-none" onClick={next}>
      <span key={n} className="pop grid place-items-center">
        {card.color ? <span className="block rounded-full" style={{ width: "82vmin", height: "82vmin", background: card.color }} />
          : card.text ? <span className="font-extrabold leading-none" style={{ fontFamily: "var(--font-display)", fontSize: card.text.length > 1 ? "72vmin" : "88vmin", color: ink }}>{card.text}</span>
          : <img src={src(card)} alt="" draggable={false} className={card.photo ? "rounded-[6vmin] object-cover" : "object-contain"} style={{ width: card.photo ? "94vmin" : "80vmin", height: card.photo ? "94vmin" : "80vmin" }} />}
      </span>
    </button>
    <button data-exit aria-label="Giữ để thoát" className="absolute right-3 top-3 grid h-12 w-12 place-items-center rounded-full bg-white/80 text-xl font-bold text-[#53646b] shadow" style={{ touchAction: "none" }} onPointerDown={press} onPointerUp={lift} onPointerLeave={lift} onPointerCancel={lift} onClick={(e) => { if (e.detail === 0) onExit(); else { setHint(true); setTimeout(() => setHint(false), 1800); } }}>✕</button>
    {hint && <span role="status" className="absolute right-3 top-16 rounded-xl bg-[#17323c] px-3 py-2 text-sm font-semibold text-white">Bố mẹ giữ nút này 1 giây để thoát</span>}
  </div>;
}

export default function Toddler() {
  const { me } = useApp(); const [deck, setDeck] = useState<Card[] | null>(null); const [lang, setLang] = useState<Lang>("en");
  useEffect(() => { const k = localStorage.getItem(KEY); if (LANGS.some(([x]) => x === k)) setLang(k as Lang); }, []);
  const decks = decksFor(lang), all = decks.flatMap((d) => d.cards); const exit = useCallback(() => setDeck(null), []);
  if (deck) return <Player cards={deck} lang={lang} onExit={exit} />;
  return <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
    <Link href={me?.user ? "/hoc" : "/"} className="font-semibold text-teal">← Quay lại</Link>
    <header className="text-center"><h1 className="text-4xl font-extrabold">Bé 2–3 tuổi nhìn hình, tập nói</h1><p className="mt-2 text-lg text-muted">Mỗi lần một hình lớn. {LANGS.find(([k]) => k === lang)![2]} Bé chạm vào màn hình để sang hình khác.</p></header>
    <div role="group" aria-label="Máy đọc bằng tiếng gì" className="grid grid-cols-3 gap-2">{LANGS.map(([k, name]) => <button key={k} aria-pressed={lang === k} className="opt !justify-center !px-2 !text-center text-lg font-bold" onClick={() => { setLang(k); localStorage.setItem(KEY, k); }}>{name}</button>)}</div>
    {lang !== "vi" && <VoiceNotice />}
    <button className="btn btn-main btn-xl w-full !min-h-20 !text-2xl" onClick={() => setDeck(all)}><Pic e="🌈" size={44} />Tất cả {all.length} hình</button>
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{decks.map((d) => <li key={d.id}><button className="opt !grid h-full w-full place-items-center gap-1 !text-center text-lg" onClick={() => setDeck(d.cards)}><Pic e={d.e} size={76} /><b>{d.vi}</b><small className="text-muted">{d.cards.length} hình</small></button></li>)}</ul>
    <div className="card space-y-1"><h2 className="text-lg font-bold">Dành cho bố mẹ</h2><p>Ngồi cùng con, đọc theo máy và chỉ vào vật thật quanh nhà. Mỗi lần vài phút là đủ, con chán thì dừng.</p><p>Để thoát khỏi màn hình của bé, giữ nút ✕ ở góc trên trong 1 giây. Nhớ bật âm lượng.</p></div>
  </div>;
}
