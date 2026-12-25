"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, useApp } from "@/lib/client";
import type { Wear } from "@/lib/rewards";
import { Buddy, Pic, type BuddyId } from "@/components/art";
import { Coins } from "@/components/rewards";
import { Loading, Note, Page } from "@/components/ui";

type Row = { rank: number; points: number; me: boolean; alias: string; companion: BuddyId; hat: string; wear: Wear };
export default function Ranking() {
  const { learner, t } = useApp(); const [d, setD] = useState<{ state: "on" | "off" | "guest"; alias: string; age: string; total: number; rows: Row[] } | null>(null); const [err, setErr] = useState("");
  useEffect(() => { if (learner) api("/api/ranking?learner=" + learner.id).then(setD).catch((e) => setErr(e.message)); }, [learner?.id]); // eslint-disable-line
  if (!d) return err ? <Page title="Bảng xếp hạng"><Note kind="error">{err}</Note></Page> : <Loading />;
  const mine = d.rows?.find((r) => r.me);
  return <Page title={t("Bảng xếp hạng tuần", "Weekly ranking")} sub={d.state === "on" ? t(`Nhóm ${d.age} tuổi. Tính theo xu kiếm được, bắt đầu lại mỗi thứ Hai. Tiêu xu không bị tụt hạng.`, `Age ${d.age}. Coins earned this week. Resets every Monday.`) : undefined}>
    {d.state === "guest" && <Note>Tài khoản học thử không tham gia xếp hạng. <Link href="/dang-nhap?moi=1" className="font-semibold text-teal underline">Tạo tài khoản gia đình</Link> để tham gia.</Note>}
    {d.state === "off" && <div className="card space-y-3 text-center"><Pic e="🏆" size={72} className="mx-auto" /><p className="text-lg">Phụ huynh đã tắt xếp hạng cho hồ sơ này. Khi bật, các bạn khác chỉ thấy biệt hiệu tự sinh, nhân vật và số xu, không thấy tên con.</p><Link href="/phu-huynh" className="btn btn-main">Nhờ phụ huynh bật lại</Link></div>}
    {d.state === "on" && <><p className="card !bg-soft">{t("Biệt hiệu của con", "Your alias")}: <b>{d.alias}</b>. <span className="text-muted">{t("Các bạn khác chỉ thấy biệt hiệu này, không thấy tên con.", "Others only see this alias.")} <Link href="/phu-huynh" className="underline">{t("Phụ huynh có thể tắt", "Parents can turn this off")}</Link></span></p>
      {!d.rows.length ? <Note>{t("Tuần này chưa ai có điểm. Học một bài để đứng đầu nhé!", "No scores yet this week.")}</Note>
        : <ol className="space-y-2">{d.rows.map((r, i) => <li key={i} aria-current={r.me || undefined} className={`card flex items-center gap-3 !py-2 ${r.me ? "!border-brand" : ""}`}><span className="grid w-10 place-items-center text-xl font-bold tabular-nums">{r.rank <= 3 ? <><Pic e={["🥇", "🥈", "🥉"][r.rank - 1]} size={36} /><span className="sr-only">Hạng {r.rank}</span></> : r.rank}</span><Buddy who={r.companion} hat={r.hat} wear={r.wear} size={52} /><span className="min-w-0 flex-1 font-semibold">{r.alias}{r.me && <span className="chip ml-2">{t("Con", "You")}</span>}</span><Coins n={r.points} /></li>)}</ol>}
      {!mine && d.rows.length > 0 && <Note>{t("Con chưa có xu trong tuần này. Học một bài để vào bảng nhé!", "Finish a lesson to join.")}</Note>}</>}
    <div className="flex flex-wrap gap-2"><Link href="/ban-do" className="btn btn-main">{t("Học tiếp", "Keep learning")}</Link><Link href="/cua-hang" className="btn btn-soft">{t("Vào cửa hàng", "Shop")}</Link></div></Page>;
}
