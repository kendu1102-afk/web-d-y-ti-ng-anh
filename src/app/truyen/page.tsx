"use client";
import Link from "next/link";
import { useApp } from "@/lib/client";
import { Pic } from "@/components/art";
import { Page } from "@/components/ui";
export default function Stories() {
  const { items, learner, t, data } = useApp(); const fit = <T extends { ages: string[] }>(x: T[]) => [...x.filter((s) => s.ages.includes(learner!.age_group)), ...(learner!.age_group === "3-5" ? [] : x.filter((s) => !s.ages.includes(learner!.age_group)))];
  const videos = fit(items("video"));
  return <Page title={t("Truyện tranh và video", "Stories and videos")}>
    <section><h2 className="mb-3 text-2xl font-bold">{t("Truyện", "Stories")}</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{fit(items("story")).map((s) => <Link key={s.id} href={`/truyen/${s.id}`} className="opt flex items-center gap-4 !p-4"><Pic e={s.data.cover} size={72} /><span><b className="text-xl">{s.data.title}</b><span className="block font-normal text-muted">{s.data.titleVi}</span><span className="chip mt-1">{s.level.toUpperCase()} · {s.ages[0]}{s.ages.length > 1 ? ` đến ${s.ages.at(-1)}` : ""} tuổi{data?.results.some((r) => r.kind === "story" && r.ref === s.id) ? " · đã đọc" : ""}</span></span></Link>)}</div></section>
    {videos.length > 0 && <section><h2 className="mb-3 text-2xl font-bold">{t("Video hoạt hình", "Cartoons")}</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => <Link key={v.id} href={`/video/${v.id}`} className="opt flex items-center gap-4 !p-4"><Pic e="🎬" size={64} /><span><b className="text-xl">{v.data.title}</b><span className="block font-normal text-muted">{v.data.titleVi}</span></span></Link>)}</div></section>}
  </Page>;
}
