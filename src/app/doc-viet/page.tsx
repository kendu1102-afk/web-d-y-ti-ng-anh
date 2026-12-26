"use client";
import { QuestHere } from "@/components/house";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/client";
import { LEVELS } from "@/lib/types";
import { WritingTask } from "@/components/writing";
import { Note, Page, Speak } from "@/components/ui";
const CRIT = ["Trả lời đủ yêu cầu của đề", "Mỗi câu có chủ ngữ và động từ, viết hoa và chấm câu đúng", "Động từ đúng thì, thêm -s khi cần", "Dùng được từ vựng của bài"];
export default function ReadWrite() {
  const { items, t, learner } = useApp(); const list = items("lesson").filter((l) => l.data.reading || l.data.writing); const near = [...list].sort((a, b) => Math.abs(LEVELS.indexOf(a.level) - LEVELS.indexOf(learner!.level)) - Math.abs(LEVELS.indexOf(b.level) - LEVELS.indexOf(learner!.level)))[0]; const [id, setId] = useState(near?.id); const [show, setShow] = useState(false);
  useEffect(() => { const x = new URLSearchParams(location.search).get("bai"); if (x && list.some((l) => l.id === x)) setId(x); }, []); // eslint-disable-line
  const l = list.find((x) => x.id === id); if (!l) return <Page title="Đọc và viết"><Note>Chưa có bài.</Note></Page>;
  return <Page title={t("Đọc và viết", "Reading and writing")}><QuestHere skills={["reading", "writing"]} /><label className="block max-w-md font-semibold">{t("Chọn bài", "Topic")}<select className="field mt-1" value={id} onChange={(e) => { setId(e.target.value); setShow(false); }}>{list.map((x) => <option key={x.id} value={x.id}>{x.level.toUpperCase()} · {x.data.titleVi}</option>)}</select></label>
    {l.data.reading && <section className="card space-y-3"><h2 className="text-xl font-bold">{t("Bài đọc", "Reading")}</h2><p className="max-w-prose text-xl leading-relaxed">{l.data.reading.text}</p><div className="flex gap-2"><Speak text={l.data.reading.text} label={t("Nghe bài đọc", "Listen")} /><button className="btn btn-soft" onClick={() => setShow(!show)}>{show ? t("Ẩn bản dịch", "Hide") : t("Xem bản dịch", "Translation")}</button></div>{show && <p className="max-w-prose text-muted">{l.data.reading.vi}</p>}</section>}
    {l.data.writing && <section className="space-y-3"><h2 className="text-xl font-bold">{t("Bài viết", "Writing")}</h2><WritingTask key={id} prompt={l.data.writing} criteria={CRIT} /></section>}</Page>;
}
