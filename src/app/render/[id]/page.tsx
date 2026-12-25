"use client";
/** Khung hình để dựng video (scripts/render-videos.mjs quay lại trang này). */
import { use, useEffect, useState } from "react";
import { VIDEOS } from "@/content/extra";
import { Buddy, Photo, Pic, Scene } from "@/components/art";
const ACT = ["run", "jump", "dance", "eat", "sleep"];
export default function Render({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const v = VIDEOS.find((x) => x.id === id); const [now, setNow] = useState(-1);
  useEffect(() => { const s = performance.now(); (window as any).__started = true; const h = setInterval(() => setNow((performance.now() - s) / 1000), 100); return () => clearInterval(h); }, []);
  if (!v) return null; const i = v.cues.findIndex((c) => now >= c.t && now < c.end); const near = Math.max(0, v.cues.findLastIndex((c) => now >= c.t - 0.3));
  return <div style={{ width: 960, height: 540 }}><Scene name={id === "action-time" ? (near === 4 ? "home" : near % 2 ? "farm" : "forest") : near >= 3 ? "farm" : "forest"}>
    {id === "action-time" ? <div key={near} className="pop" style={{ width: 380 }}><Photo word={ACT[near]} size={380} /></div> : <><div style={{ width: 230 }}><Buddy who="fox" size={230} mood={i === 0 || i === 2 || i === 4 ? "talking" : i === 3 ? "cheer" : "happy"} /></div>{near >= 3 && <Pic e="⚽" size={80} className="bob mb-8" />}<div style={{ width: 230 }}><Buddy who="bunny" size={230} mood={i === 1 || i === 3 ? "talking" : i === 2 ? "surprised" : near === 4 ? "cheer" : "happy"} /></div></>}</Scene></div>;
}
