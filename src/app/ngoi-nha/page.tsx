"use client";
import Link from "next/link";
import { useApp } from "@/lib/client";
import { Coins, HousePanel, TryOn, useRewards } from "@/components/rewards";
import { OUTFIT } from "@/lib/rewards";
import { Loading, Note, Page } from "@/components/ui";

export default function House() {
  const { t } = useApp(); const rw = useRewards(); const title = t("Ngôi nhà mơ ước", "Dream house");
  if (!rw.r) return rw.err ? <Page title={title}><Note kind="error">{rw.err}</Note></Page> : <Loading />;
  const gift = rw.gifts.map((g) => OUTFIT.get(g)).find((x) => !!x);
  return <Page title={title} sub={t("Học bài để có xu, dùng xu xây từng phần của ngôi nhà.", "Learn to earn coins, then build.")}>
    <p className="text-2xl"><Coins n={rw.r.coins} size={36} /></p>
    {gift && <div className="card pop space-y-3 text-center !border-sun" role="status"><h2 className="text-2xl font-bold">{t("Con đã xây xong ngôi nhà!", "House finished!")}</h2><TryOn x={gift} size={120} className="mx-auto" /><p>{t("Quà tặng", "Gift")}: <b>{gift.name}</b></p><Link href="/cua-hang" className="btn btn-main">{t("Vào tủ quần áo", "Go to wardrobe")}</Link></div>}
    {rw.err && <Note kind="error">{rw.err}</Note>}
    <HousePanel rw={rw} />
  </Page>;
}
