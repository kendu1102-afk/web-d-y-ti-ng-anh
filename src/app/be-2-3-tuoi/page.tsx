"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pic } from "@/components/art";
import { VoiceNotice } from "@/components/ui";
import { ALL_CARDS, DECKS, shuffled, type Card } from "@/content/toddler";
import { emojiFile } from "@/lib/emoji";
import { useApp } from "@/lib/client";

const INK = ["#d93b30", "#1e6fe0", "#2e8b3d", "#c25e00", "#8236b8", "#c7347a", "#0f766e"];
const src = (c?: Card) => (c?.photo ? `/photo/${c.photo}.webp` : c?.pic ? `/emoji/${emojiFile(c.pic)}.webp` : "");

/** Một hình lớn duy nhất. Chạm bất cứ đâu để sang hình khác. */
function Player({ cards, onExit }: { cards: Card[]; onExit: () => void }) {
  const { say, hush } = useApp(); const [queue, setQueue] = useState(() => shuffled(cards)); const [n, setN] = useState(0); const [hint, setHint] = useState(false);
  const at = useRef(0), hold = useRef<ReturnType<typeof setTimeout>>(undefined); const card = queue[0];
  const next = useCallback(() => {
    if (performance.now() - at.current < 450) return; at.current = performance.now(); // bé hay đập nhiều lần liền
    setQueue((q) => (q.length > 1 ? q.slice(1) : shuffled(cards, q[0]))); setN((x) => x + 1);
  }, [cards]);
  useEffect(() => { say(card.say, { rate: 0.75 }); const i = new Image(), s = src(queue[1]); if (s) i.src = s; /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [n]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onExit(); else if ((e.key === " " || e.key === "Enter" || e.key === "ArrowRight") && !(e.target as HTMLElement).closest?.("[data-exit]")) { e.preventDefault(); next(); } };
    addEventListener("keydown", key); document.body.style.overflow = "hidden"; let lock: { release(): Promise<void> } | undefined, off = false;
    (navigator as any).wakeLock?.request("screen").then((l: any) => { if (off) l.release(); else lock = l; }).catch(() => {});
    return () => { off = true; removeEventListener("keydown", key); document.body.style.overflow = ""; clearTimeout(hold.current); lock?.release().catch(() => {}); hush(); };
  }, [next, onExit, hush]);
  const press = () => { clearTimeout(hold.current); hold.current = setTimeout(onExit, 900); }, lift = () => clearTimeout(hold.current), ink = INK[(card.say.charCodeAt(0) + n) % INK.length];
  return <div className="fixed inset-0 z-50 select-none" style={{ background: card.color === "#ffffff" ? "#7cc4ee" : "#fff", touchAction: "manipulation", WebkitTouchCallout: "none" }} onContextMenu={(e) => e.preventDefault()}>
    <button aria-label={`${card.say}. Chạm để sang hình khác`} data-word={card.say} className="absolute inset-0 grid h-full w-full place-items-center outline-none" onClick={next}>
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
  const { me } = useApp(); const [deck, setDeck] = useState<Card[] | null>(null); const exit = useCallback(() => setDeck(null), []);
  if (deck) return <Player cards={deck} onExit={exit} />;
  return <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
    <Link href={me?.user ? "/hoc" : "/"} className="font-semibold text-teal">← Quay lại</Link>
    <header className="text-center"><h1 className="text-4xl font-extrabold">Bé 2–3 tuổi làm quen tiếng Anh</h1><p className="mt-2 text-lg text-muted">Mỗi lần một hình lớn, máy đọc tên bằng tiếng Anh. Bé chạm vào màn hình để sang hình khác.</p></header>
    <VoiceNotice />
    <button className="btn btn-main btn-xl w-full !min-h-20 !text-2xl" onClick={() => setDeck(ALL_CARDS)}><Pic e="🌈" size={44} />Tất cả {ALL_CARDS.length} hình</button>
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{DECKS.map((d) => <li key={d.id}><button className="opt !grid h-full w-full place-items-center gap-1 !text-center text-lg" onClick={() => setDeck(d.cards)}><Pic e={d.e} size={76} /><b>{d.vi}</b><small className="text-muted">{d.cards.length} hình</small></button></li>)}</ul>
    <div className="card space-y-1"><h2 className="text-lg font-bold">Dành cho bố mẹ</h2><p>Ngồi cùng con, đọc theo máy và chỉ vào vật thật quanh nhà. Mỗi lần vài phút là đủ, con chán thì dừng.</p><p>Để thoát khỏi màn hình của bé, giữ nút ✕ ở góc trên trong 1 giây. Nhớ bật âm lượng.</p></div>
  </div>;
}
