"use client";
import { useState } from "react";
import { ITEM_PHOTOS, PHOTOS } from "@/content/photos";
import { MOVING } from "@/content/rigs";
import { Puppet } from "./puppet";
import { emojiFile } from "@/lib/emoji";
import { OUTFIT, type Slot, type Wear } from "@/lib/rewards";
import type { Companion, Word } from "@/lib/types";

export type BuddyId = Companion;
export type Mood = "happy" | "surprised" | "cheer" | "thinking" | "talking";
export const BUDDIES: { id: BuddyId; name: string; vi: string; line: string }[] = [
  { id: "fox", name: "Foxy", vi: "Cáo Foxy thông minh", line: "Hi! I'm Foxy." }, { id: "bunny", name: "Bim", vi: "Thỏ Bim đáng yêu", line: "Hello! I'm Bim." },
  { id: "robot", name: "Bo", vi: "Robot Bo thân thiện", line: "Beep! I'm Bo." }, { id: "bear", name: "Teddy", vi: "Gấu Teddy vui tính", line: "Hey! I'm Teddy." },
  { id: "doll", name: "Lily", vi: "Búp bê Lily", line: "Hi! I'm Lily. Let's play!" }, { id: "princess", name: "Rosa", vi: "Công chúa Rosa", line: "Hello! I'm Princess Rosa." },
  { id: "hero", name: "Max", vi: "Siêu nhân Max", line: "Hi! I'm Super Max!" }, { id: "shero", name: "Nova", vi: "Nữ siêu nhân Nova", line: "Hi! I'm Super Nova!" },
  { id: "prince", name: "Leo", vi: "Hoàng tử Leo", line: "Hello! I'm Prince Leo." }, { id: "fairy", name: "Fay", vi: "Nàng tiên Fay", line: "Hello! I'm Fay the fairy." },
  { id: "astro", name: "Sky", vi: "Phi hành gia Sky", line: "Hi! I'm Sky. I can fly!" }, { id: "aodai", name: "Mai", vi: "Mai áo dài", line: "Hello! I'm Mai. I'm from Vietnam." },
];

/** Hình 3D (Fluent Emoji) tự lưu; thiếu thì lùi về Twemoji, rồi tới emoji của máy. */
export function Pic({ e, size = 64, alt = "", className = "" }: { e: string; size?: number | string; alt?: string; className?: string }) {
  const [step, setStep] = useState(0);
  if (e.startsWith("/")) return <img src={e} alt={alt} className={className} style={{ width: size, height: size, objectFit: "contain" }} />;
  if (step > 1) return <span role="img" aria-label={alt} aria-hidden={!alt} className={className} style={{ fontSize: size, lineHeight: 1 }}>{e}</span>;
  return <img src={`/emoji/${emojiFile(e)}.${step ? "svg" : "webp"}`} alt={alt} draggable={false} onError={() => setStep((n) => n + 1)} className={className} style={{ width: size, height: size }} />;
}

/** Món đồ sưu tập, mảnh ghép: ảnh chụp thật nếu có, không thì hình 3D. */
export function ItemArt({ e, size = 60, className = "" }: { e: string; size?: number; className?: string }) {
  const p = ITEM_PHOTOS[e];
  return p ? <img src={`/photo/${p[0]}.webp`} alt="" draggable={false} className={`object-cover shadow-sm ${className}`} style={{ width: size, height: size, borderRadius: size / 5 }} /> : <Pic e={e} size={size} className={className} />;
}

const HATS: Record<string, string> = { "🎩": "tophat", "🧢": "cap", "👒": "straw", "🎓": "grad", "👑": "crown", "🪖": "helmet", "🎀": "ribbon", "🌺": "flower", "⛑️": "racer" };
/** Hình riêng của một món trang phục (public/art/item). */
const gear = (slot: string, v: string) => (slot === "hat" ? HATS[v] && `hat-${HATS[v]}` : OUTFIT.has(v) && `${slot}-${v.slice(2)}`) || "";
export function Gear({ slot, v, size = "100%", className = "" }: { slot: Slot; v: string; size?: number | string; className?: string }) {
  const f = gear(slot, v); return f ? <img src={`/art/item/${f}.webp`} alt="" draggable={false} className={`object-contain ${className}`} style={{ width: size, height: size }} /> : null;
}
const SPOT: Record<Slot, string> = { hat: "-right-[5%] -top-[5%]", face: "-left-[5%] -top-[5%]", back: "-left-[5%] top-[33%]", body: "-bottom-[5%] -left-[5%]", hand: "-bottom-[5%] -right-[5%]" };
/** Chân dung nhân vật đồng hành. Món đồ đang mặc hiện thành huy hiệu quanh khung; tâm trạng hiện bằng chuyển động và viền. */
function Portrait({ who = "fox", mood = "happy", size = 140, hat, wear, label, className = "" }: { who?: BuddyId; mood?: Mood; size?: number | string; hat?: string; wear?: Wear; label?: string; className?: string }) {
  const on = (Object.keys(SPOT) as Slot[]).map((k) => [k, (k === "hat" ? hat : wear?.[k]) ?? ""] as const).filter(([k, v]) => gear(k, v));
  return (
    <span className={`relative block ${mood === "cheer" ? "hop" : ""} ${className}`} style={{ width: size, maxWidth: "100%" }}>
      {mood === "talking" && <span className="buddy-talk absolute inset-0 rounded-[24%]" />}
      <img src={`/art/avatar/${who}.webp`} alt={label ?? ""} draggable={false} className="relative block aspect-square w-full rounded-[24%] border-[3px] border-white bg-soft object-cover shadow-md" />
      {on.map(([k, v]) => <span key={k} className={`absolute grid aspect-square w-[29%] place-items-center rounded-full border border-line bg-white p-[4%] shadow-sm ${SPOT[k]}`}><Gear slot={k} v={v} /></span>)}
      {(mood === "thinking" || mood === "surprised") && !on.some(([k]) => k === "hat") && <span className="pop absolute -right-[5%] -top-[5%] w-[32%]"><Pic e={mood === "thinking" ? "🤔" : "😮"} size="100%" /></span>}
    </span>
  );
}

/** Nhân vật đồng hành toàn thân, cử động theo tâm trạng và mặc đồ bé đã chọn. */
export function Buddy({ who = "fox", mood = "happy", size = 140, hat, wear, label, className = "" }: { who?: BuddyId; mood?: Mood; size?: number | string; hat?: string; wear?: Wear; label?: string; className?: string }) {
  if (!MOVING) return <Portrait {...{ who, mood, size, hat, wear, label, className }} />;
  const worn = (["back", "body", "face", "hat", "hand"] as Slot[]).flatMap((slot) => { const f = gear(slot, (slot === "hat" ? hat : wear?.[slot]) ?? ""); return f ? [{ slot, src: `/art/item/${f}.webp` }] : []; });
  return <span role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={`block ${className}`} style={{ width: size, maxWidth: "100%" }}><Puppet who={who} move={mood} worn={worn} /></span>;
}

/** Ảnh thật của một từ hoặc hành động (nguồn và tác giả ở trang /nguon-anh). */
export function Photo({ word, size = 160, label = "" }: { word: string; size?: number | string; label?: string }) {
  return <img src={`/photo/${PHOTOS[word][0]}.webp`} alt={label} draggable={false} className="rounded-2xl object-cover shadow-sm" style={{ width: size, maxWidth: "100%", aspectRatio: "1", height: "auto" }} />;
}

/** Chọn hình đúng nghĩa cho một từ: ảnh chụp thật, quả bóng màu, số lượng, hoặc hình 3D cho từ trừu tượng. */
export function WordArt({ w, size = 150, quiet = false }: { w: Word; size?: number; quiet?: boolean }) {
  const label = quiet ? "hình minh họa" : `${w.vi}`;
  if (w.color) return <span role="img" aria-label={label} className="inline-block rounded-full" style={{ width: size * 0.86, height: size * 0.86, background: `radial-gradient(circle at 34% 28%, #ffffffd9 0 5%, #ffffff66 13%, #ffffff00 34%), radial-gradient(circle at 40% 36%, #00000000 48%, #00000052 100%), ${w.color}`, boxShadow: "0 12px 16px -10px #0007, inset 0 0 0 1px #0000001f" }} />;
  if (w.num) return <div role="img" aria-label={label} className="flex flex-wrap items-center justify-center gap-0.5" style={{ width: size, minHeight: size * 0.8 }}>{Array.from({ length: w.num }, (_, i) => <Pic key={i} e={w.emoji} size={size / (w.num! > 6 ? 5 : 3.6)} />)}</div>;
  const word = PHOTOS[w.en] ? w.en : w.anim && PHOTOS[w.anim] ? w.anim : "";
  return word ? <Photo word={word} size={size} label={label} /> : <Pic e={w.emoji} size={size * 0.82} alt={label} />;
}

const SCENES = ["forest", "river", "farm", "city", "home", "market", "station", "school", "airport", "sky"];
export function Scene({ name, children, label }: { name: string; children?: React.ReactNode; label?: string }) {
  return (
    <div className="relative w-full overflow-hidden rounded-card bg-soft" style={{ aspectRatio: "16/9" }} role="group" aria-label={label}>
      <img src={`/art/scene/${SCENES.includes(name) ? name : "forest"}.webp`} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-[3%] flex items-end justify-center gap-[4%] px-[4%]">{children}</div>
    </div>
  );
}

/** Mặt cắt minh họa vị trí môi, hàm, lưỡi. */
export function MouthDiagram({ lips, jaw, tongue, voiced, moving }: { lips: string; jaw: number; tongue: [number, number]; voiced?: boolean; moving?: boolean }) {
  const drop = lips === "closed" ? 0 : 6 + jaw * 34;
  const tx = 62 + tongue[0] * 62, ty = 74 + tongue[1] * (12 + drop * 0.8);
  const push = lips === "round" ? -9 : lips === "spread" ? 5 : 0;
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <svg viewBox="0 0 200 170" width="230" role="img" aria-label={`Mặt cắt miệng: hàm mở ${Math.round(jaw * 100)}%, môi ${lips}`}>
        <path d="M70 8 C130 0 186 30 184 90 C182 130 170 150 168 168 H96 L92 128 C70 130 52 124 54 108 L52 66 L36 60 L52 40 C52 22 58 12 70 8z" fill="#f6cfae" />
        <path d={`M56 66 Q90 52 132 66 Q150 74 150 120 V168 H132 V126 Q126 ${98 + drop * 0.7} 90 ${92 + drop} L58 ${84 + drop}z`} fill="#8c3b3f" />
        <path d="M58 70 v10 h7 v-12z" fill="#fff" /><path d={`M60 ${84 + drop} v-9 h7 v10z`} fill="#fff" />
        <g className={moving ? "a bob" : ""}><path d={`M136 ${118 + drop * 0.3} C126 ${tongue[0] > 0.7 ? ty - 6 : 90 + drop * 0.6}, ${tx + 18} ${ty - 6}, ${tx} ${ty} C${tx - 8} ${ty + 6}, ${tx - 2} ${94 + drop}, 90 ${96 + drop} C110 ${102 + drop}, 126 ${128 + drop * 0.3}, 136 ${118 + drop * 0.3}z`} fill="#e8707d" /></g>
        <ellipse cx={52 + push} cy="72" rx="9" ry="7" fill="#d9646a" /><ellipse cx={(lips === "teeth" ? 60 : 53) + push} cy={(lips === "teeth" ? 80 : 84) + drop} rx="9" ry="7" fill="#d9646a" />
        {voiced && <g stroke="#0f766e" strokeWidth="3" fill="none" className="a bob"><path d="M150 148 q6 -6 12 0 t12 0 M150 157 q6 -6 12 0 t12 0" /></g>}
      </svg>
      <svg viewBox="0 0 120 90" width="130" role="img" aria-label={`Khẩu hình nhìn thẳng: môi ${lips}`}>
        {(() => { const rx = lips === "round" ? 22 : lips === "spread" ? 46 : 36; const ry = lips === "closed" ? 7 : 12 + jaw * 26; return <><ellipse cx="60" cy="45" rx={rx} ry={ry} fill="#d9646a" />{lips === "closed" ? <path d={`M${60 - rx + 4} 45 h${rx * 2 - 8}`} stroke="#8c3b3f" strokeWidth="3" /> : <><ellipse cx="60" cy="45" rx={rx - 8} ry={Math.max(3, ry - 8)} fill="#8c3b3f" />{lips !== "round" && <rect x={60 - rx * 0.5} y={45 - Math.max(3, ry - 8)} width={rx} height="5" rx="2" fill="#fff" />}</>}</>; })()}
      </svg>
    </div>
  );
}
