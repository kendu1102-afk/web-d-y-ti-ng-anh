"use client";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/lib/client";
import { LEVEL_INFO } from "@/content/levels";
import { Pic, WordArt } from "@/components/art";
import { Bar, Page, Stars } from "@/components/ui";

export default function Roadmap() {
  const { items, data, learner, t } = useApp();
  const [open, setOpen] = useState<string>(learner!.level);
  return (
    <Page title={t("Lộ trình Pre-A1 đến C2", "Roadmap Pre-A1 to C2")} sub={t("Mở bất kỳ bài nào, không khóa. Số giờ chỉ để tham khảo, kết quả tùy nhịp học của bạn.", "Every lesson is open.")}>
      <ol className="space-y-3">{LEVEL_INFO.map((l) => {
        const ls = items("lesson").filter((x) => x.level === l.code), done = ls.filter((x) => data?.progress.some((p) => p.lesson_id === x.id)).length, is = open === l.code;
        return <li key={l.code} className="card !p-0">
          <button aria-expanded={is} onClick={() => setOpen(is ? "" : l.code)} className="flex w-full flex-wrap items-center gap-3 p-4 text-left"><span className="w-20 text-2xl font-bold">{l.name}</span><span className="min-w-40 flex-1"><b>{l.title}</b>{learner!.level === l.code && <span className="chip ml-2">{t("Bạn đang ở đây", "You are here")}</span>}<span className="mt-1 block"><Bar value={(100 * done) / Math.max(1, ls.length + l.planned.length)} label={`Tiến độ ${l.name}`} /></span></span><span className="chip">{l.status === "full" ? `Đủ bài cốt lõi · ${done}/${ls.length}` : `Bài mẫu · ${ls.length} có sẵn, ${l.planned.length} đang biên soạn`}</span></button>
          {is && <div className="space-y-5 border-t border-line p-4">
            <div className="grid gap-4 md:grid-cols-2"><div><h3 className="font-bold">Mục tiêu đầu ra</h3><ul className="mt-1 list-disc pl-5">{l.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></div><dl className="space-y-1 text-sm">{[["Ngữ pháp", l.grammar.join(", ")], ["Phát âm", l.pronunciation.join(", ")], ["Nghe", l.listening], ["Nói", l.speaking], ["Đọc", l.reading], ["Viết", l.writing], ["Điều kiện chuyển cấp", l.pass], ["Thời gian", l.hours]].map(([k, v]) => <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline text-muted">{v}</dd></div>)}</dl></div>
            <ol className="grid gap-2 md:grid-cols-2">{ls.map((x, i) => { const p = data?.progress.find((q) => q.lesson_id === x.id); return <li key={x.id}><Link href={`/bai-hoc/${x.id}`} className="opt flex items-center gap-3"><WordArt w={x.data.words[0]} size={48} quiet /><span className="flex-1"><b>{i + 1}. {x.data.title}</b><span className="block text-sm font-normal text-muted">{x.data.titleVi} · {x.data.minutes} phút</span></span>{p && <Stars n={p.stars} size={18} />}</Link></li>; })}</ol>
            {l.planned.length > 0 && <div><h3 className="font-bold">Đang biên soạn (chưa học được)</h3><ul className="mt-1 flex flex-wrap gap-2">{l.planned.map((p) => <li key={p} className="chip">{p}</li>)}</ul></div>}
            {l.status === "full" && <Link href={`/kiem-tra?cap=${l.code}`} className="btn btn-main"><Pic e="✅" size={22} />Kiểm tra cuối cấp {l.name}</Link>}
          </div>}</li>; })}</ol>
    </Page>
  );
}
