"use client";
import { useState, type CSSProperties } from "react";
import { emojiFile } from "@/lib/emoji";
import { OUTFIT, type Wear } from "@/lib/rewards";
import type { Word } from "@/lib/types";

export type BuddyId = "fox" | "bunny" | "robot" | "bear";
export type Mood = "happy" | "surprised" | "cheer" | "thinking" | "talking";
export const BUDDIES: { id: BuddyId; name: string; vi: string; line: string }[] = [
  { id: "fox", name: "Foxy", vi: "Cáo Foxy thông minh", line: "Hi! I'm Foxy." }, { id: "bunny", name: "Bim", vi: "Thỏ Bim đáng yêu", line: "Hello! I'm Bim." },
  { id: "robot", name: "Bo", vi: "Robot Bo thân thiện", line: "Beep! I'm Bo." }, { id: "bear", name: "Teddy", vi: "Gấu Teddy vui tính", line: "Hey! I'm Teddy." },
];

/** Hình minh họa Twemoji tự lưu; nếu thiếu tệp thì dùng emoji của máy. */
export function Pic({ e, size = 64, alt = "", className = "" }: { e: string; size?: number | string; alt?: string; className?: string }) {
  const [bad, setBad] = useState(false);
  if (e.startsWith("/")) return <img src={e} alt={alt} className={className} style={{ width: size, height: size, objectFit: "contain" }} />;
  if (bad) return <span role="img" aria-label={alt} aria-hidden={!alt} className={className} style={{ fontSize: size, lineHeight: 1 }}>{e}</span>;
  return <img src={`/emoji/${emojiFile(e)}.svg`} alt={alt} draggable={false} onError={() => setBad(true)} className={className} style={{ width: size, height: size }} />;
}

const EYE = "#22313a";
function Eyes({ mood, y = 58, dx = 15, r = 5 }: { mood: Mood; y?: number; dx?: number; r?: number }) {
  if (mood === "cheer") return <g stroke={EYE} strokeWidth="3.4" fill="none" strokeLinecap="round">{[-1, 1].map((s) => <path key={s} d={`M${60 + s * dx - 6} ${y + 2} q6 -8 12 0`} />)}</g>;
  const look = mood === "thinking" ? -2 : 0;
  return <g className="a blink">{[-1, 1].map((s) => (
    <g key={s}><circle cx={60 + s * dx} cy={y + look} r={mood === "surprised" ? r + 2 : r} fill={EYE} /><circle cx={60 + s * dx + 1.8} cy={y - 2 + look} r="1.8" fill="#fff" /></g>))}</g>;
}
function Mouth({ mood, y = 76 }: { mood: Mood; y?: number }) {
  if (mood === "talking") return <ellipse className="a talk" cx="60" cy={y + 2} rx="7" ry="6" fill="#7d2b2b" />;
  if (mood === "surprised") return <ellipse cx="60" cy={y + 2} rx="4.5" ry="6" fill="#7d2b2b" />;
  if (mood === "cheer") return <path d={`M50 ${y - 2} h20 q-2 13 -10 13 t-10 -13z`} fill="#7d2b2b" />;
  if (mood === "thinking") return <path d={`M55 ${y + 2} q6 -3 11 0`} stroke={EYE} strokeWidth="2.6" fill="none" strokeLinecap="round" />;
  return <path d={`M51 ${y - 1} q9 9 18 0`} stroke={EYE} strokeWidth="2.8" fill="none" strokeLinecap="round" />;
}

/** Bốn nhân vật nguyên bản, vẽ bằng SVG. */
export function Buddy({ who = "fox", mood = "happy", size = 140, hat, wear, label, className = "" }: { who?: BuddyId; mood?: Mood; size?: number | string; hat?: string; wear?: Wear; label?: string; className?: string }) {
  const arm = mood === "cheer"; const back = OUTFIT.get(wear?.back ?? ""), top = OUTFIT.get(wear?.body ?? ""), face = OUTFIT.get(wear?.face ?? ""), hand = OUTFIT.get(wear?.hand ?? "");
  const pic = (e: string, x: number, y: number, w: number, h = w) => <image href={`/emoji/${emojiFile(e)}.svg`} x={x} y={y} width={w} height={h} />;
  const body = { fox: "#ef7d3a", bunny: "#f4eef7", robot: "#58b7c9", bear: "#a9744a" }[who];
  const dark = { fox: "#c95b1f", bunny: "#d8c8e4", robot: "#2f8b9e", bear: "#7f5230" }[who];
  const belly = { fox: "#fff3e6", bunny: "#ffffff", robot: "#dff5f8", bear: "#e9cfa9" }[who];
  return (
    <svg viewBox="0 0 120 150" width={size} style={{ height: "auto", maxWidth: "100%" }} role={label ? "img" : undefined} aria-label={label} aria-hidden={!label} className={`${arm ? "hop" : ""} ${className}`}>
      <ellipse cx="60" cy="145" rx="32" ry="4" fill="#000" opacity=".1" />
      <g className="a breathe">
        {back && (back.draw === "cape" ? <><path d="M46 92 C30 106 20 124 14 140 Q37 133 60 141 Q83 133 106 140 C100 124 90 106 74 92z" fill={back.color} /><path d="M46 92 C30 106 20 124 14 140 L26 137 C32 120 40 106 52 95z" fill="#fff" opacity=".18" /></>
          : back.draw === "jetpack" ? <g><g className="a bob"><path d="M24 128 q6 18 12 0z M84 128 q6 18 12 0z" fill="#ff9d2e" /></g><rect x="22" y="94" width="16" height="36" rx="7" fill="#c9d3da" /><rect x="82" y="94" width="16" height="36" rx="7" fill="#c9d3da" /><path d="M22 104 h16 M82 104 h16" stroke="#e4483c" strokeWidth="4" /></g>
          : back.draw === "tail" ? <g><path d="M78 118 Q104 122 114 96 Q116 138 78 138z" fill="#58b368" /><path d="M96 116 l8 -10 2 13z M88 121 l5 -11 5 10z M106 106 l9 -7 -1 12z" fill="#f2b63d" /></g> : pic(back.e, 2, 74, 116, 70))}
        {who === "fox" && back?.draw !== "tail" && <g className="a wag" style={{ transformOrigin: "0% 100%" }}><path d="M82 128 q36 0 28 -38 q-6 18 -30 22z" fill={body} /><path d="M110 90 q3 13 -4 24 q-9 -4 -7 -12 q8 -5 11 -12z" fill="#fff3e6" /></g>}
        {who === "bunny" && back?.draw !== "tail" && <circle cx="87" cy="126" r="8" fill="#fff" stroke={dark} strokeWidth="1.5" />}
        <g stroke={who === "robot" ? dark : body} strokeWidth="11" strokeLinecap="round">
          <path d={arm ? "M40 104 L22 84" : "M40 104 L28 120"} /><path d={arm ? "M80 104 L98 84" : mood === "thinking" ? "M80 106 L74 90" : "M80 104 L92 120"} />
        </g>
        <path d="M46 134 v7 M74 134 v7" stroke={dark} strokeWidth="13" strokeLinecap="round" />
        {who === "robot" ? <><rect x="36" y="92" width="48" height="46" rx="12" fill={body} /><rect x="45" y="102" width="30" height="20" rx="6" fill={belly} /><circle cx="54" cy="112" r="3.5" fill="#ffc83d" /><circle cx="66" cy="112" r="3.5" fill="#ef6a4a" /></>
          : <><ellipse cx="60" cy="114" rx="26" ry="26" fill={body} /><ellipse cx="60" cy="118" rx="16" ry="19" fill={belly} /></>}
        {top && (top.draw === "gown" ? <><path d="M47 94 Q60 101 73 94 L92 139 Q60 147 28 139z" fill="#f08bb4" /><path d="M36 125 Q60 132 84 125 M31 134 Q60 141 89 134" stroke="#fff" strokeWidth="2" fill="none" /><path d="M46 104 Q60 110 74 104 l2 6 Q60 116 44 110z" fill="#ffd34d" /></>
          : top.draw === "suit" ? <><path d="M40 96 Q60 90 80 96 Q88 114 82 132 Q60 142 38 132 Q32 114 40 96z" fill="#2f63c9" /><path d="M36 124 Q60 131 84 124 l-1 6 Q60 138 37 130z" fill="#d83a34" />{pic("⭐", 48, 99, 24)}</> : pic(top.e, 31, 87, 58, 54))}
        {who === "fox" && <><path d="M24 48 L28 8 L56 30z" fill={body} /><path d="M96 48 L92 8 L64 30z" fill={body} /><path d="M31 34 L32 18 L44 29z M89 34 L88 18 L76 29z" fill="#4a2a20" />
          <path d="M60 24 C92 24 104 50 98 64 C92 82 72 94 60 94 C48 94 28 82 22 64 C16 50 28 24 60 24z" fill={body} /><path d="M22 64 C34 58 50 66 60 78 C70 66 86 58 98 64 C92 82 72 94 60 94 C48 94 28 82 22 64z" fill="#fff3e6" /><ellipse cx="60" cy="69" rx="5" ry="3.6" fill={EYE} /></>}
        {who === "bunny" && <><g className="a wag" style={{ transformOrigin: "50% 100%", animationDuration: "3.4s" }}><ellipse cx="44" cy="20" rx="9" ry="25" fill={body} stroke={dark} strokeWidth="1.5" /><ellipse cx="44" cy="22" rx="4" ry="17" fill="#f7a8bd" /></g><ellipse cx="76" cy="20" rx="9" ry="25" fill={body} stroke={dark} strokeWidth="1.5" /><ellipse cx="76" cy="22" rx="4" ry="17" fill="#f7a8bd" />
          <ellipse cx="60" cy="62" rx="36" ry="31" fill={body} stroke={dark} strokeWidth="1.5" /><circle cx="33" cy="70" r="6" fill="#f9c0cf" /><circle cx="87" cy="70" r="6" fill="#f9c0cf" /><path d="M56 67 h8 l-4 5z" fill="#ef7f9c" /></>}
        {who === "bear" && <><circle cx="32" cy="34" r="13" fill={body} /><circle cx="32" cy="34" r="6.5" fill="#d9a878" /><circle cx="88" cy="34" r="13" fill={body} /><circle cx="88" cy="34" r="6.5" fill="#d9a878" /><ellipse cx="60" cy="58" rx="38" ry="34" fill={body} /><ellipse cx="60" cy="74" rx="17" ry="13" fill={belly} /><ellipse cx="60" cy="67" rx="6" ry="4.2" fill={EYE} /></>}
        {who === "robot" && <><path d="M60 26 v-12" stroke={dark} strokeWidth="4" /><circle className="a bob" cx="60" cy="11" r="6" fill="#ffc83d" /><rect x="14" y="48" width="9" height="22" rx="4" fill={dark} /><rect x="97" y="48" width="9" height="22" rx="4" fill={dark} /><rect x="22" y="26" width="76" height="64" rx="20" fill={body} /><rect x="30" y="38" width="60" height="44" rx="14" fill={belly} /></>}
        <Eyes mood={mood} y={who === "robot" ? 54 : 55} dx={who === "bear" ? 16 : 17} />
        <Mouth mood={mood} y={who === "robot" ? 70 : 79} />
        {face && pic(face.e, 20, who === "robot" ? 14 : 15, 80, 80)}
        {hand && pic(hand.e, arm ? 88 : 82, arm ? 60 : 100, 32)}
        {hat && <image href={`/emoji/${emojiFile(hat)}.svg`} x="40" y={who === "bunny" ? 10 : 0} width="40" height="34" />}
      </g>
      {mood === "thinking" && <g fill="#7fa9b5"><circle cx="100" cy="36" r="3" /><circle cx="107" cy="26" r="4.5" /></g>}
    </svg>
  );
}

function Cat({ size, label }: { size: number | string; label?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} style={{ height: "auto", maxWidth: "100%" }} role="img" aria-label={label ?? "con mèo"}>
      <ellipse cx="58" cy="114" rx="34" ry="4" opacity=".12" />
      <path className="a wag" style={{ transformOrigin: "0% 100%" }} d="M80 104 C108 104 112 78 100 66" stroke="#e79a3c" strokeWidth="10" fill="none" strokeLinecap="round" />
      <g className="a breathe"><ellipse cx="58" cy="92" rx="28" ry="22" fill="#f4ae52" /><ellipse cx="58" cy="97" rx="15" ry="15" fill="#fff1dc" />
        <path d="M26 44 L28 12 L52 28z M90 44 L88 12 L64 28z" fill="#f4ae52" /><path d="M32 30 L33 20 L42 27z M84 30 L83 20 L74 27z" fill="#f79db0" />
        <ellipse cx="58" cy="50" rx="35" ry="29" fill="#f4ae52" /><path d="M50 22 l3 11 M58 21 v12 M66 22 l-3 11" stroke="#d58427" strokeWidth="4" strokeLinecap="round" />
        <g className="a blink"><ellipse cx="44" cy="47" rx="6" ry="7" fill="#fff" /><ellipse cx="72" cy="47" rx="6" ry="7" fill="#fff" /><circle cx="44" cy="48" r="4" fill={EYE} /><circle cx="72" cy="48" r="4" fill={EYE} /></g>
        <path d="M54 58 h8 l-4 5z" fill="#e8607d" /><path d="M58 63 q-5 7 -10 2 M58 63 q5 7 10 2" stroke={EYE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M32 58 h-16 M33 63 l-15 5 M84 58 h16 M83 63 l15 5" stroke="#8b6b45" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="46" cy="110" rx="9" ry="6" fill="#fff1dc" /><ellipse cx="70" cy="110" rx="9" ry="6" fill="#fff1dc" /></g>
    </svg>
  );
}

/** Bạn nhỏ thực hiện đúng hành động của động từ. */
export function Actor({ act, size = 160, label }: { act: string; size?: number | string; label?: string }) {
  const an = (name: string, dur: string, o = "50% 0%"): CSSProperties => ({ animation: `${name} ${dur} ease-in-out infinite`, transformOrigin: o });
  const skin = "#f3c39b", hair = "#3b2a25", shirt = "#ef6a4a", pants = "#2f6fa8";
  const sleep = act === "sleep", swim = act === "swim";
  const head = (cx = 80, cy = 46) => (
    <g><circle cx={cx} cy={cy} r="20" fill={skin} /><path d={`M${cx - 21} ${cy - 1} q-1 -23 21 -23 q22 0 21 23 q-8 -12 -21 -12 q-13 0 -21 12z`} fill={hair} />
      {sleep ? <g stroke={EYE} strokeWidth="2.4" fill="none" strokeLinecap="round"><path d={`M${cx - 11} ${cy + 3} q4 3 8 0 M${cx + 3} ${cy + 3} q4 3 8 0`} /></g> : <g className="a blink" fill={EYE}><circle cx={cx - 7} cy={cy + 2} r="2.6" /><circle cx={cx + 7} cy={cy + 2} r="2.6" /></g>}
      {["sing", "eat"].includes(act) ? <ellipse className="a talk" style={{ animationDuration: ".6s" }} cx={cx} cy={cy + 11} rx="4.5" ry="4.5" fill="#7d2b2b" /> : <path d={`M${cx - 5} ${cy + 9} q5 5 10 0`} stroke={EYE} strokeWidth="2.2" fill="none" strokeLinecap="round" />}
      <circle cx={cx - 13} cy={cy + 8} r="3" fill="#ef9c86" opacity=".7" /><circle cx={cx + 13} cy={cy + 8} r="3" fill="#ef9c86" opacity=".7" /></g>);
  const limb = (x: number, y: number, len: number, color: string, tip: string, st?: CSSProperties, rot = 0) => (
    <g className="a" style={st ?? { transform: `rotate(${rot}deg)`, transformOrigin: "50% 0%" }}><path d={`M${x} ${y} v${len}`} stroke={color} strokeWidth="9" strokeLinecap="round" /><circle cx={x} cy={y + len} r="5.4" fill={tip} /></g>);
  let inner;
  if (sleep) inner = <><rect x="12" y="104" width="136" height="26" rx="8" fill="#b98556" /><rect x="16" y="90" width="128" height="20" rx="10" fill="#fff" /><rect x="18" y="74" width="40" height="22" rx="10" fill="#dcecf7" />{head(42, 72)}<g className="a breathe"><path d="M60 106 V84 q30 -16 80 0 V106z" fill="#7fb4e0" /><path d="M60 92 q40 -12 80 0" stroke="#fff" strokeWidth="4" fill="none" opacity=".6" /></g>{[0, 1, 2].map((i) => <text key={i} x={72 + i * 12} y={52 - i * 10} fontSize={14 + i * 4} fontWeight="700" fill="#5a7fa6" className="a" style={{ animation: `floaty 3s ${i * 0.7}s infinite` }}>z</text>)}</>;
  else if (swim) inner = <><rect x="0" y="86" width="160" height="60" fill="#5fb8e0" /><g className="a" style={{ animation: "drift 3s ease-in-out infinite" }}>{head(80, 66)}<g className="a" style={{ ...an("swing", "1.2s", "0% 50%") }}><path d="M98 88 h30" stroke={skin} strokeWidth="9" strokeLinecap="round" /></g><g className="a" style={{ ...an("swing2", "1.2s", "100% 50%") }}><path d="M62 88 h-30" stroke={skin} strokeWidth="9" strokeLinecap="round" /></g></g><path d="M-10 94 q12 -10 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 V150 H-10z" fill="#3d9bd1" className="a drift" /></>;
  else {
    const run = act === "run", jump = act === "jump", dance = act === "dance", feed = act === "eat" || act === "drink", read = act === "read", sing = act === "sing", wave = act === "wave";
    const wrap: CSSProperties = jump ? an("jump", "1.1s", "50% 100%") : dance ? an("sway", ".9s", "50% 100%") : run ? { transform: "rotate(7deg)" } : {};
    inner = <>
      {run && <g className="a" style={{ animation: "slideBg .7s linear infinite" }} stroke="#a9c9c2" strokeWidth="4" strokeLinecap="round">{[0, 60, 120, 180].map((x) => <path key={x} d={`M${x} 144 h26`} />)}</g>}
      {jump && <ellipse cx="80" cy="142" rx="26" ry="4" opacity=".12" />}
      <g className="a" style={wrap}>
        {limb(72, 104, 30, pants, "#5a3b2a", run ? an("swing", ".55s") : dance ? an("swing2", "1.8s") : undefined, jump ? 24 : 0)}{limb(88, 104, 30, pants, "#5a3b2a", run ? an("swing2", ".55s") : undefined, jump ? -24 : 0)}
        {limb(62, 72, 28, shirt, skin, run ? an("swing2", ".55s") : undefined, jump || dance || sing ? 140 : read ? -38 : 14)}
        <rect x="62" y="64" width="36" height="46" rx="14" fill={shirt} />{head()}
        {feed ? <g className="a" style={an("toMouth", "1.8s", "0% 0%")}><path d="M96 74 L104 98" stroke={shirt} strokeWidth="9" strokeLinecap="round" /><circle cx="105" cy="100" r="5.4" fill={skin} /><image href={`/emoji/${act === "eat" ? "1f35a" : "1f95b"}.svg`} x="96" y="86" width="24" height="24" /></g>
          : wave ? <g className="a" style={an("waveArm", ".8s", "50% 0%")}><path d="M97 72 v28" stroke={shirt} strokeWidth="9" strokeLinecap="round" /><circle cx="97" cy="101" r="6" fill={skin} /></g>
          : limb(98, 72, 28, shirt, skin, run ? an("swing", ".55s") : undefined, jump || dance ? -140 : read ? 38 : sing ? 150 : -14)}
        {read && <image href="/emoji/1f4d6.svg" x="60" y="82" width="40" height="40" />}
        {sing && <><image href="/emoji/1f3a4.svg" x="84" y="50" width="24" height="24" /><text x="118" y="46" fontSize="22" fill="#8e7cc3" className="a" style={{ animation: "floaty 2s infinite" }}>♪</text><text x="30" y="52" fontSize="26" fill="#ef6a4a" className="a" style={{ animation: "floaty 2.4s .6s infinite" }}>♫</text></>}
      </g></>;
  }
  return <svg viewBox="0 0 160 150" width={size} style={{ height: "auto", maxWidth: "100%", overflow: act === "run" ? "hidden" : "visible" }} role="img" aria-label={label ?? act}>{inner}</svg>;
}

/** Chọn hình đúng nghĩa cho một từ: hoạt ảnh, mảng màu, số lượng hoặc hình Twemoji. */
export function WordArt({ w, size = 150, quiet = false }: { w: Word; size?: number; quiet?: boolean }) {
  const label = quiet ? "hình minh họa" : `${w.vi}`;
  if (w.anim === "cat") return <Cat size={size} label={label} />;
  if (w.anim) return <Actor act={w.anim} size={size} label={label} />;
  if (w.color) return <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={label}><path className="a breathe" d="M60 8 C86 4 116 26 112 58 C110 90 92 114 60 112 C28 114 8 92 8 60 C8 28 32 12 60 8z" fill={w.color} stroke="#17343f" strokeOpacity=".25" strokeWidth="2" /><ellipse cx="42" cy="36" rx="13" ry="8" fill="#fff" opacity=".4" /></svg>;
  if (w.num) return <div role="img" aria-label={label} className="flex flex-wrap items-center justify-center gap-0.5" style={{ width: size, minHeight: size * 0.8 }}>{Array.from({ length: w.num }, (_, i) => <Pic key={i} e={w.emoji} size={size / (w.num! > 6 ? 5 : 3.6)} />)}</div>;
  return <Pic e={w.emoji} size={size * 0.82} alt={label} className="bob" />;
}

const SKY: Record<string, [string, string]> = { forest: ["#bfe6dc", "#6fb27a"], river: ["#c9ecf5", "#7fbf7a"], farm: ["#fdeebd", "#8fbf5a"], city: ["#d9e6f7", "#b9c4cf"], home: ["#fbe3cf", "#d9a878"], market: ["#ffe5b8", "#d8b48a"], station: ["#d6e8ef", "#a5adb5"], school: ["#d7f0e3", "#9fc77e"], airport: ["#cfe5f7", "#aab8c2"], sky: ["#a9d8f5", "#ffffff"] };
export function Scene({ name, children, label }: { name: string; children?: React.ReactNode; label?: string }) {
  const [top, ground] = SKY[name] ?? SKY.forest;
  return (
    <div className="relative w-full overflow-hidden rounded-card" style={{ background: top, aspectRatio: "16/9" }} role="group" aria-label={label}>
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        {name !== "home" && <><circle cx="270" cy="34" r="16" fill="#ffd873" /><g className="a drift" fill="#fff" opacity=".9"><ellipse cx="70" cy="36" rx="24" ry="9" /><ellipse cx="86" cy="30" rx="16" ry="10" /></g><g className="a drift" style={{ animationDuration: "14s" }} fill="#fff" opacity=".8"><ellipse cx="190" cy="26" rx="20" ry="7" /></g></>}
        {name === "forest" && [20, 62, 110, 230, 285].map((x, i) => <g key={x}><rect x={x - 4} y="98" width="8" height="40" fill="#8a5f3c" /><circle cx={x} cy={88 - (i % 2) * 10} r={22 + (i % 3) * 4} fill={i % 2 ? "#3f8f5b" : "#58a869"} /></g>)}
        {name === "farm" && <><path d="M210 130 V92 l28 -22 28 22 V130z" fill="#c94f3a" /><rect x="228" y="102" width="20" height="28" fill="#fff4e0" /><path d="M0 120 q80 -30 160 0 t160 0 V180 H0z" fill="#a9cf70" /></>}
        {name === "city" && [10, 60, 105, 200, 250].map((x, i) => <g key={x}><rect x={x} y={60 + (i % 3) * 16} width="40" height="90" rx="4" fill={["#f0a58f", "#8fb8d6", "#f2cf7d", "#a6c9a0", "#bda5d6"][i]} />{[0, 1, 2].map((r) => <g key={r} fill="#fff" opacity=".8"><rect x={x + 8} y={76 + r * 18 + (i % 3) * 16} width="8" height="9" /><rect x={x + 24} y={76 + r * 18 + (i % 3) * 16} width="8" height="9" /></g>)}</g>)}
        {name === "home" && <><rect x="36" y="30" width="62" height="54" rx="4" fill="#bfe3f2" stroke="#fff" strokeWidth="6" /><path d="M67 30 v54 M36 57 h62" stroke="#fff" strokeWidth="4" /><rect x="220" y="40" width="60" height="40" fill="#fff" stroke="#b98556" strokeWidth="5" /><circle cx="250" cy="60" r="10" fill="#f28c6b" /></>}
        {name === "market" && <><rect x="40" y="56" width="240" height="80" fill="#fff6e6" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${40 + i * 30} 44 h30 v18 q-15 14 -30 0z`} fill={i % 2 ? "#fff" : "#e4604e"} />)}<rect x="50" y="112" width="220" height="26" fill="#b98556" /></>}
        {name === "station" && <><rect x="0" y="50" width="320" height="8" fill="#7b8a94" />{[30, 120, 210, 300].map((x) => <rect key={x} x={x} y="58" width="7" height="80" fill="#8d9ba5" />)}<path d="M0 150 h320 M0 162 h320" stroke="#6b5a4a" strokeWidth="4" /></>}
        {name === "school" && <><rect x="90" y="56" width="140" height="80" fill="#f6d98c" /><path d="M80 58 L160 22 L240 58z" fill="#c8553d" /><rect x="148" y="98" width="24" height="38" fill="#8a5f3c" />{[104, 196].map((x) => <rect key={x} x={x} y="78" width="22" height="20" fill="#bfe3f2" stroke="#fff" strokeWidth="3" />)}</>}
        {name === "airport" && <><rect x="0" y="66" width="320" height="70" fill="#e6f1f8" />{[0, 64, 128, 192, 256].map((x) => <rect key={x} x={x + 4} y="70" width="56" height="60" fill="#bcdcf0" />)}<path d="M196 104 h60 q12 0 12 7 h-72z M214 104 l-12 -16 h8 l18 16z" fill="#fff" /></>}
        {name !== "sky" && <rect x="0" y="132" width="320" height="48" fill={ground} />}
        {name === "river" && <path d="M0 148 q40 -10 80 0 t80 0 t80 0 t80 0 V180 H0z" fill="#58b4dd" className="a drift" />}
        {name === "sky" && <g fill="#fff"><ellipse cx="60" cy="170" rx="70" ry="24" /><ellipse cx="180" cy="176" rx="90" ry="26" /><ellipse cx="290" cy="168" rx="60" ry="22" /></g>}
      </svg>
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
