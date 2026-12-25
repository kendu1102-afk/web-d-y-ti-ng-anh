"use client";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/lib/client";
import { LEVELS } from "@/lib/types";
import { REGIONS } from "@/content/levels";
import { Buddy, Pic, WordArt } from "@/components/art";
import { RegionBuild } from "@/components/rewards";
import { Page, Stars } from "@/components/ui";

export default function MapPage() {
  const { items, data, settings, say, t, young, learner } = useApp();
  const done = new Map(data?.progress.map((p) => [p.lesson_id, p.stars]));
  const lessons = (id: string) => items("lesson").filter((l) => l.data.region === id && (!young || l.level === "pre-a1"));
  const current = REGIONS.find((r) => lessons(r.id).some((l) => !done.has(l.id) && LEVELS.indexOf(l.level) <= LEVELS.indexOf(learner!.level))) ?? REGIONS[0];
  const [sel, setSel] = useState(current.id);
  const region = REGIONS.find((r) => r.id === sel)!, list = lessons(sel);
  const firstOpen = list.findIndex((l) => !done.has(l.id));
  return (
    <Page title={t("Bản đồ khám phá", "Adventure map")}>
      <div className="relative overflow-hidden rounded-card border border-line" style={{ aspectRatio: "10/8", background: "#7cc7e2" }}>
        <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M4 26 C6 8 28 4 48 7 C70 2 96 6 96 24 C99 44 98 70 86 75 C60 79 30 79 12 75 C0 68 3 44 4 26z" fill="#a7d58c" stroke="#f6e3b0" strokeWidth="2.4" /><path d="M30 36 C36 30 54 31 58 39 C60 48 48 53 38 50 C28 48 26 42 30 36z" fill="#58b4dd" stroke="#f6e3b0" />
          <path d="M8 22 l7 -11 7 11z M18 23 l6 -9 6 9z" fill="#8d9f94" /><path d="M13 14 l2 -3 2 3z M22.4 16.5 l1.6 -2.5 1.6 2.5z" fill="#fff" />
          <polyline points={REGIONS.map((r) => `${r.x},${r.y * 0.8}`).join(" ")} fill="none" stroke="#fff7df" strokeWidth="1.6" strokeDasharray="1 2.6" strokeLinecap="round" />
          <g className="a drift" fill="#fff" opacity=".85"><ellipse cx="52" cy="13" rx="7" ry="2.4" /><ellipse cx="56" cy="11.6" rx="4" ry="2.6" /></g></svg>
        {REGIONS.map((r) => { const ls = lessons(r.id), n = ls.filter((l) => done.has(l.id)).length; if (!ls.length) return null;
          return <button key={r.id} aria-pressed={sel === r.id} onClick={() => { setSel(r.id); say(r.en); }} className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl p-1 transition-transform hover:scale-105" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
            <span className="grid size-12 place-items-center rounded-full border-4 sm:size-20" style={{ background: "#fff", borderColor: sel === r.id ? "#c8431a" : r.color }}><Pic e={r.emoji} size="62%" /></span>
            <span className="mt-0.5 max-w-24 rounded-lg bg-white px-1.5 text-center text-[11px] font-bold leading-tight text-[#17343f] sm:max-w-36 sm:text-sm"><span className="sr-only lg:not-sr-only">{r.name} </span>{n}/{ls.length}</span>
            {current.id === r.id && <span className="pointer-events-none absolute -right-5 -top-3 w-9 sm:-right-9 sm:-top-6 sm:w-16"><Buddy who={settings.companion} hat={settings.hat} wear={settings.wear} size="100%" /></span>}</button>; })}
      </div>
      <section className="card" aria-live="polite"><h2 className="flex items-center gap-2 text-2xl font-bold"><Pic e={region.emoji} size={36} />{t(region.name, region.en)}</h2><RegionBuild region={sel} n={items("lesson").filter((l) => l.data.region === sel && done.has(l.id)).length} />
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">{list.map((l, i) => { const open = done.has(l.id) || firstOpen < 0 || i <= firstOpen; const inner = <><WordArt w={l.data.words[0]} size={64} quiet /><span className="flex-1"><b className="text-lg">{t(l.data.titleVi, l.data.title)}</b><span className="block text-sm font-normal text-muted">{open ? `${l.data.minutes} ${t("phút", "min")}` : t("Hoàn thành bài trước để mở", "Finish the one before")}</span></span>{done.has(l.id) ? <Stars n={done.get(l.id)!} size={20} /> : <Pic e={open ? "▶️" : "🔒"} size={26} />}</>;
          return <li key={l.id}>{open ? <Link className="opt flex items-center gap-3" href={`/bai-hoc/${l.id}`}>{inner}</Link> : <div className="opt flex items-center gap-3 opacity-60">{inner}</div>}</li>; })}</ol>
        {!young && <p className="mt-3 text-sm text-muted">{t("Muốn chọn bài tự do?", "Prefer a list?")} <Link href="/lo-trinh" className="font-semibold text-teal underline">{t("Học theo danh sách", "Use the list")}</Link></p>}</section>
    </Page>
  );
}
