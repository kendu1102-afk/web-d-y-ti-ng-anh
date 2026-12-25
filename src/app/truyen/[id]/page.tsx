"use client";
import Link from "next/link";
import { use, useState } from "react";
import { useApp } from "@/lib/client";
import { Buddy } from "@/components/art";
import { StoryPlayer } from "@/components/story";
import { Note, Page, Speak, VoiceNotice } from "@/components/ui";
export default function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); const { items, t, record, settings } = useApp(); const s = items("story").find((x) => x.id === id); const [done, setDone] = useState(false); const [run, setRun] = useState(0);
  if (!s) return <Page title="Không tìm thấy truyện" back="/truyen"><Note>Truyện này chưa được xuất bản.</Note></Page>;
  return <Page title={s.data.title} sub={s.data.titleVi} back="/truyen"><VoiceNotice />{done ? <div className="rise space-y-4 text-center"><Buddy who={settings.companion} hat={settings.hat} wear={settings.wear} mood="cheer" size={170} className="mx-auto" /><h2 className="text-3xl font-bold">The End!</h2><div className="card"><h3 className="text-xl font-bold">{t("Từ trong truyện", "Story words")}</h3><ul className="mt-2 grid gap-2 sm:grid-cols-2">{s.data.words.map((w) => <li key={w.en} className="flex items-center gap-2 text-left"><Speak text={w.en} /><b>{w.en}</b><span className="text-muted">{w.vi}</span></li>)}</ul></div><div className="flex justify-center gap-3"><button className="btn btn-soft btn-xl" onClick={() => { setDone(false); setRun(run + 1); }}>{t("Đọc lại", "Read again")}</button><Link href="/truyen" className="btn btn-main btn-xl">{t("Truyện khác", "More stories")}</Link></div></div>
    : <StoryPlayer key={run} story={s.data} onDone={(r) => { setDone(true); record({ result: { kind: "story", ref: id, skill: "reading", ...r } }); }} />}</Page>;
}
