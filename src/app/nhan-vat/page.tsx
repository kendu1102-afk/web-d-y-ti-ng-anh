"use client";
import Link from "next/link";
import { useApp } from "@/lib/client";
import { BUDDIES, Buddy, Scene } from "@/components/art";
import { CompanionPicker } from "@/components/companion";
import { Page } from "@/components/ui";

export default function Companions() {
  const { settings: s, t, say } = useApp(); const me = BUDDIES.find((b) => b.id === s.companion)!;
  return <Page title={t("Chọn nhân vật đồng hành", "Choose your companion")} sub={t("Con đổi bạn lúc nào cũng được. Quần áo, xu và sao vẫn còn nguyên.", "Change any time. Outfits, coins and stars stay.")}>
    <Scene name="forest" label={me.vi}><button className="w-[30%] max-w-52" aria-label={`Nghe ${me.vi} chào`} onClick={() => say(me.line)}><Buddy who={s.companion} hat={s.hat} wear={s.wear} mood="cheer" size="100%" /></button></Scene>
    <CompanionPicker />
    {s.theme === "kid" && <div className="flex flex-wrap gap-3"><Link href="/cua-hang" className="btn btn-main">{t("Mặc đồ cho bạn ấy", "Dress up")}</Link><Link href="/hoc" className="btn btn-soft">{t("Về trang của tôi", "My page")}</Link></div>}
  </Page>;
}
