"use client";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/client";
import type { Line } from "@/lib/types";
import { Buddy, Pic, Scene, type BuddyId } from "./art";

export function DialogPlayer({ lines, scene, cast }: { lines: Line[]; scene: string; cast?: [BuddyId, BuddyId] }) {
  const { settings: s, say, hush, t } = useApp();
  const other: BuddyId = s.companion === "bunny" ? "bear" : "bunny"; const [a, b] = cast ?? [s.companion, other];
  const [i, setI] = useState(-1); const [auto, setAuto] = useState(false); const [role, setRole] = useState<"" | "A" | "B">(""); const [vi, setVi] = useState(s.viRatio === "high"); const [rate, setRate] = useState(s.rate);
  const line = lines[i]; const mine = !!line && role === line.who;
  useEffect(() => {
    if (!auto || !line) return; if (mine) return; let live = true;
    say(line.en, { rate, onEnd: () => { if (live) setTimeout(() => live && (i + 1 < lines.length ? setI(i + 1) : setAuto(false)), 600); } });
    return () => { live = false; };
  }, [i, auto, mine]); // eslint-disable-line
  const play = () => { setI(i < 0 || i >= lines.length - 1 ? 0 : i); setAuto(true); };
  return (
    <div className="space-y-3"><Scene name={scene} label="Hoạt hình hội thoại"><div className="w-[38%]"><Buddy who={a} size="100%" mood={auto && line?.who === "A" && !mine ? "talking" : line?.who === "B" ? "happy" : "cheer"} /></div><div className="w-[38%]"><Buddy who={b} size="100%" mood={auto && line?.who === "B" && !mine ? "talking" : "happy"} /></div></Scene>
      {s.subtitles && <div className="card min-h-24 !py-3 text-center" aria-live="polite">{line ? <><p className="text-2xl font-bold">{mine ? <span className="text-brand">{t("Đến lượt bạn", "Your line")}: </span> : ""}{line.en}</p>{vi && <p className="text-muted">{line.vi}</p>}</> : <p className="text-muted">{t("Bấm Xem hoạt hình để bắt đầu.", "Press Play to start.")}</p>}</div>}
      <div className="flex flex-wrap items-center gap-2">{auto ? <button className="btn btn-main" onClick={() => { hush(); setAuto(false); }}><Pic e="⏸️" size={20} />{t("Tạm dừng", "Pause")}</button> : <button className="btn btn-main" onClick={play}><Pic e="▶️" size={20} />{t("Xem hoạt hình", "Play")}</button>}
        {mine && <button className="btn btn-main" onClick={() => (i + 1 < lines.length ? (setI(i + 1), setAuto(true)) : setAuto(false))}>{t("Mình nói xong", "I said it")} →</button>}<button className="btn btn-soft" onClick={() => { setI(0); setAuto(true); }}>{t("Xem lại", "Replay")}</button><button className="btn btn-soft" aria-pressed={vi} onClick={() => setVi(!vi)}>{vi ? t("Ẩn tiếng Việt", "Hide Vietnamese") : t("Hiện tiếng Việt", "Show Vietnamese")}</button>
        <label className="flex items-center gap-2 text-sm font-semibold">{t("Đóng vai", "Role")}<select className="field !w-auto" value={role} onChange={(e) => { hush(); setAuto(false); setRole(e.target.value as any); setI(-1); }}><option value="">{t("Chỉ xem", "Watch only")}</option><option value="A">{t("Bạn bên trái", "Left")}</option><option value="B">{t("Bạn bên phải", "Right")}</option></select></label><label className="flex items-center gap-2 text-sm font-semibold">{t("Tốc độ", "Speed")}<select className="field !w-auto" value={rate} onChange={(e) => setRate(+e.target.value)}>{[...new Set([0.6, 0.75, s.rate, 0.95, 1.1])].sort().map((r) => <option key={r} value={r}>{r}x</option>)}</select></label></div>
      <ul className="space-y-1">{lines.map((l, n) => <li key={n} className={`flex items-center gap-2 rounded-xl px-2 ${n === i ? "bg-soft" : ""}`}><button className="shrink-0 p-2" aria-label={`Nghe câu: ${l.en}`} onClick={() => { setAuto(false); setI(n); say(l.en, { rate }); }}><Pic e="🔊" size={22} /></button><span><b>{l.en}</b>{vi && <span className="text-muted"> - {l.vi}</span>}</span></li>)}</ul></div>
  );
}
