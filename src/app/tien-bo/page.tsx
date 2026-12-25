"use client";
import { useApp } from "@/lib/client";
import { badges } from "@/lib/learn";
import { Pic } from "@/components/art";
import { Report } from "@/components/report";
import { Loading, Page } from "@/components/ui";
export default function ProgressPage() {
  const { data, t, kid } = useApp(); if (!data) return <Loading />; const stars = data.progress.reduce((a, p) => a + p.stars, 0);
  return <Page title={t("Tiến bộ của tôi", "My progress")}>{kid && <p className="card flex items-center gap-3 text-2xl font-bold"><Pic e="⭐" size={44} />{stars} {t("sao", "stars")}</p>}<ul className="card flex flex-wrap justify-center gap-5">{badges(data).map((b) => <li key={b.id} className="w-24 text-center text-sm" style={{ opacity: b.got ? 1 : 0.4 }}><Pic e={b.e} size={52} className="mx-auto" /><b className="block">{b.name}</b>{b.how}</li>)}</ul>{kid ? <p className="text-center text-muted">{t("Báo cáo chi tiết nằm trong Khu vực phụ huynh.", "Detailed reports are in the Parents area.")}</p> : <Report d={data} />}</Page>;
}
