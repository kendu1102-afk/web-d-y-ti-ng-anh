"use client";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/lib/client";
import { OUTFIT, OUTFITS, SETS, SLOT_NAME, type Piece, type Slot } from "@/lib/rewards";
import { Buddy, Pic, ItemArt } from "@/components/art";
import { Buy, Coins, HousePanel, PickOutfit, PieceCard, TryOn, useRewards } from "@/components/rewards";
import { Bar, Loading, Note, Page } from "@/components/ui";

const TABS = [["wear", "👕", "Tủ quần áo"], ["sets", "🧸", "Bộ sưu tập"], ["house", "🏡", "Ngôi nhà mơ ước"]] as const;
export default function Shop() {
  const { settings: s, t } = useApp(); const rw = useRewards(); const [tab, setTab] = useState<(typeof TABS)[number][0]>("wear"); const [slot, setSlot] = useState<Slot>("body"); const [open, setOpen] = useState<string | null>(null);
  if (!rw.r) return rw.err ? <Page title={t("Cửa hàng", "Shop")}><Note kind="error">{rw.err}</Note></Page> : <Loading />;
  const { coins, owned } = rw.r, own = new Set(owned), worn = (x: { id: string; slot: Slot; e: string }) => (x.slot === "hat" ? s.hat === x.e : s.wear?.[x.slot] === x.id);
  const piece = (p: Piece) => <PieceCard key={p.id} p={p} rw={rw} />;
  const cur = SETS.find((x) => x.id === open);
  return <Page title={t("Cửa hàng", "Shop")}>
    <div className="card flex flex-wrap items-center justify-between gap-4 !bg-soft"><div className="flex items-center gap-4"><Buddy who={s.companion} hat={s.hat} wear={s.wear} mood="cheer" size={110} /><div className="space-y-2"><p className="text-3xl"><Coins n={coins} size={44} /></p><Link href="/nhan-vat" className="btn btn-soft">{t("Đổi nhân vật", "Change companion")}</Link></div></div><p className="max-w-sm text-sm text-muted">{t("Bài mới: 10 xu. Đúng hết: thêm 10 xu và một trang phục. Ghép xong một món trên bản đồ: 30 xu. Chơi hoặc học lại: 2 xu, tối đa 10 lần mỗi ngày.", "New lesson: 10. Perfect: +10 and an outfit. Map item built: 30. Games: 2, ten times a day.")}</p></div>
    {rw.gifts.length > 0 && <div className="card pop space-y-3 text-center !border-sun" role="status"><h2 className="text-2xl font-bold">{t("Con đã hoàn thành cả bộ!", "Collection complete!")}</h2><div className="flex justify-center gap-4">{rw.gifts.map((g) => { const x = OUTFIT.get(g)!; return <div key={g}><TryOn x={x} size={120} className="mx-auto" /><b>{x.name}</b></div>; })}</div><button className="btn btn-main" onClick={() => { setSlot(OUTFIT.get(rw.gifts[0])!.slot); setTab("wear"); rw.clearGifts(); }}>{t("Vào tủ quần áo", "Go to wardrobe")}</button></div>}
    <PickOutfit rw={rw} />
    <div className="flex flex-wrap gap-2">{TABS.map(([k, e, n]) => <button key={k} aria-pressed={tab === k} className="opt flex items-center gap-2 !py-2" onClick={() => { setTab(k); setOpen(null); }}><Pic e={e} size={28} />{n}</button>)}</div>{rw.err && <Note kind="error">{rw.err}</Note>}
    {tab === "wear" && <><p className="text-muted">{t("Bạn đồng hành mặc ngay món con chọn. Mỗi loại mặc được một món.", "Your companion wears what you pick. One per type.")}</p><div className="flex flex-wrap gap-2">{(Object.keys(SLOT_NAME) as Slot[]).map((k) => <button key={k} aria-pressed={slot === k} className="opt !min-h-11 !py-1" onClick={() => setSlot(k)}>{SLOT_NAME[k]}</button>)}</div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">{OUTFITS.filter((x) => x.slot === slot).map((x) => { const has = own.has(x.id), on = worn(x); return <li key={x.id} className="card !p-3 space-y-2 text-center"><div className="flex justify-center"><TryOn x={x} /></div><b className="block leading-tight">{x.name}</b>{has ? <button className={`btn !min-h-11 w-full ${on ? "btn-soft" : "btn-main"}`} disabled={rw.busy} aria-label={`${on ? "Cởi" : "Mặc"} ${x.name}`} onClick={() => rw.wear(x.slot, on ? null : x.id)}>{on ? t("Cởi ra", "Take off") : t("Mặc", "Wear")}</button> : x.gift ? <span className="block text-sm text-muted">{t("Quà khi xong", "Finish")}: {x.gift === "house" ? "Ngôi nhà mơ ước" : SETS.find((y) => y.id === x.gift)!.name}</span> : <Buy p={x} what={x.name} rw={rw} />}</li>; })}</ul></>}
    {tab === "sets" && !cur && <ul className="grid gap-3 sm:grid-cols-2">{SETS.map((x) => { const n = x.pieces.filter((p) => own.has(p.id)).length; return <li key={x.id}><button className="opt flex w-full items-center gap-3" onClick={() => setOpen(x.id)}><ItemArt e={x.e} size={60} /><span className="flex-1 space-y-1"><b className="text-lg">{x.name}</b><span className="block text-sm font-normal text-muted">{n === x.pieces.length ? t("Đã đủ bộ!", "Complete!") : `${n}/${x.pieces.length} món`}</span><Bar value={(100 * n) / x.pieces.length} label={x.name} /></span></button></li>; })}</ul>}
    {tab === "sets" && cur && <section className="space-y-3"><button className="btn btn-soft" onClick={() => setOpen(null)}>← {t("Tất cả bộ sưu tập", "All collections")}</button><h2 className="text-2xl font-bold">{cur.name}</h2><p className="text-muted">{t("Đủ bộ sẽ được tặng", "Gift")}: <b>{OUTFITS.filter((x) => x.gift === cur.id).map((x) => x.name).join(", ")}</b></p><ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{cur.pieces.map(piece)}</ul></section>}
    {tab === "house" && <HousePanel rw={rw} />}
    <p><Link href="/ban-do" className="font-semibold text-teal underline">{t("Đi kiếm xu trên bản đồ", "Earn coins on the map")}</Link></p></Page>;
}
