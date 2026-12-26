"use client";
import Link from "next/link";
import { useState } from "react";
import ART from "@/content/house-art.json";
import { useApp } from "@/lib/client";
import { BASE, FURNITURE, gotOf, HOUSE_LEVELS, houseLevel, isFull, itemBlocked, levelOf, nextItem, SKILL_ICON, SKILL_NAME, TOP, upId, type Furniture } from "@/lib/house";
import { HOUSE } from "@/lib/rewards";
import type { Skill } from "@/lib/types";
import { Pic } from "./art";
import { Coins, PieceCard, useRewards, type Rw } from "./rewards";

const LAYERS = ["path", "fence", "garden", "pool", "base", "walls", "windows", "door", "roof", "chimney", "tree", "swing"];
/** Ngôi nhà dựng 3D: mỗi phần là một lớp ảnh; phần chưa có hiện mờ để bé biết còn thiếu gì. */
export function DreamHouse({ own }: { own: Set<string> }) {
  return <div className="relative w-full overflow-hidden rounded-card border border-line" style={{ aspectRatio: "8/5" }} role="img" aria-label={`Ngôi nhà mơ ước, đã có ${gotOf(1, own)} trên 12 phần`}>
    {["bg", ...LAYERS].map((x) => { const has = x === "bg" || own.has("h-" + x); return <img key={x} src={`/art/house/${x}.webp`} alt="" draggable={false} className="absolute inset-0 h-full w-full transition-all duration-700" style={has ? undefined : { opacity: 0.16, filter: "grayscale(1) brightness(1.5)" }} />; })}
  </div>;
}
/** Ngôi nhà nhìn từ ngoài ở cấp hiện tại. */
export function HouseFront({ own }: { own: Set<string> }) {
  const n = houseLevel(own), l = HOUSE_LEVELS[n - 1];
  return <div className="relative">{n === 1 ? <DreamHouse own={own} /> : <img src={`/art/house/e${n}.webp`} width={1120} height={700} alt={`${l.name}, ngôi nhà cấp ${n}`} draggable={false} className="block h-auto w-full rounded-card border border-line" />}
    <span className="absolute left-3 top-3 rounded-full bg-surface px-4 py-1 font-bold shadow">Cấp {n}/{TOP} · {l.name}</span></div>;
}
/** Căn phòng của một cấp: mỗi món là một lớp ảnh, món chưa có hiện mờ. */
export function Room({ n, own }: { n: number; own: Set<string> }) {
  const l = HOUSE_LEVELS[n - 1], boxes = (ART as unknown as Record<string, [string, number, number, number, number][]>)[n];
  return <div className="relative w-full overflow-hidden rounded-card border border-line" style={{ aspectRatio: "8/5" }} role="img" aria-label={`${l.room}, đã có ${gotOf(n, own)} trên ${l.items.length} món`}>
    <img src={`/art/house/r${n}.webp`} alt="" draggable={false} className="absolute inset-0 h-full w-full" />
    {boxes.map(([id, x, y, w, h]) => <img key={id} src={`/art/house/${id}.webp`} alt="" draggable={false} className="absolute transition-all duration-700" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, ...(own.has(id) ? {} : { opacity: 0.13, filter: "grayscale(1) brightness(1.3)" }) }} />)}</div>;
}
export function ItemPic({ id, size = 96, dim }: { id: string; size?: number; dim?: boolean }) { return <img src={`/art/house/i-${id}.webp`} width={size} height={size} alt="" className="mx-auto" style={dim ? { opacity: 0.55, filter: "grayscale(1)" } : undefined} />; }

/** Một món đồ: đã có, hoặc đường dẫn tới bài thi chứa món đó. */
function ItemCard({ x, own }: { x: Furniture; own: Set<string> }) {
  const { t } = useApp(); const has = own.has(x.id), why = itemBlocked(x.id, own);
  return <li className="card !p-3 flex flex-col justify-between gap-2 text-center"><ItemPic id={x.id} dim={!has} /><b className="block leading-tight">{x.name}</b><span className="flex items-center justify-center gap-1 text-sm text-muted"><Pic e={SKILL_ICON[x.skill]} size={20} />{t("Bài", "Test")} {SKILL_NAME[x.skill]}</span>
    {has ? <Link href={`/de-thi/${x.id}`} className="block py-2 font-semibold text-good">{t("Đã có", "Owned")}</Link> : why ? <span className="block py-2 text-sm text-muted">{why}</span> : <Link href={`/de-thi/${x.id}`} className="btn btn-main !min-h-11 w-full !px-2" aria-label={`Làm bài ${SKILL_NAME[x.skill]} để lấy ${x.name}`}>{t("Làm bài lấy đồ", "Take the test")}</Link>}</li>;
}
/** Việc nên làm tiếp: xây phần tiếp theo, làm bài lấy đồ, hoặc nâng cấp nhà. */
function NextStep({ rw, own }: { rw: Rw; own: Set<string> }) {
  const { t } = useApp(); const n = houseLevel(own), l = HOUSE_LEVELS[n - 1], got = gotOf(n, own), all = n === 1 ? BASE.length : l.items.length, up = HOUSE_LEVELS[n], coins = rw.r!.coins;
  if (isFull(n, own)) {
    if (!up) return <div className="card !bg-soft"><b className="text-lg">{t("Lâu đài đã đầy đủ đồ đạc. Con đã hoàn thành cả 10 cấp!", "All ten levels complete!")}</b></div>;
    const left = up.up - coins;
    return <div className="card pop grid items-center gap-4 !border-sun sm:grid-cols-[1.2fr_1fr]"><img src={`/art/house/t${up.n}.webp`} width={480} height={300} alt={`Hình ${up.name}`} className="h-auto w-full rounded-xl" /><div className="space-y-2"><h2 className="text-2xl font-bold">{t(`Lên cấp ${up.n}: ${up.name}`, `Level ${up.n}`)}</h2><p>{t(`Nhà to hơn, có thêm ${up.room.toLowerCase()} với ${up.items.length} món đồ mới.`, `A new room with ${up.items.length} new items.`)}</p>
      {left > 0 ? <><p className="text-muted">{t(`Cần thêm ${left} xu.`, `${left} more coins.`)}</p><Link href="/ban-do" className="btn btn-main">{t("Học để kiếm xu", "Earn coins")}</Link></> : <button className="btn btn-main btn-xl" disabled={rw.busy} aria-label={`Nâng cấp nhà lên cấp ${up.n}, ${up.up} xu`} onClick={() => rw.buy(upId(up.n))}>{t("Nâng cấp", "Upgrade")} <Coins n={up.up} size={26} /></button>}</div></div>;
  }
  if (n === 1) {
    const next = HOUSE.find((h) => !own.has(h.id) && (!h.needs || own.has(h.needs)))!, left = next.price - coins;
    return <div className="card flex flex-wrap items-center justify-between gap-3 !bg-soft"><div><b className="text-lg">{t(`Đã xây ${got}/${all} phần`, `${got}/${all} parts built`)}</b><p className="text-muted">{left > 0 ? t(`Cần thêm ${left} xu để xây ${next.name.toLowerCase()}.`, `${left} more coins for the next part.`) : t(`Con đủ xu để xây ${next.name.toLowerCase()} rồi!`, "You can build the next part!")}</p></div>{left > 0 ? <Link href="/ban-do" className="btn btn-main">{t("Học để kiếm xu", "Earn coins")}</Link> : <button className="btn btn-main" disabled={rw.busy} onClick={() => rw.buy(next.id)}>{t("Xây", "Build")} {next.name.toLowerCase()} <Coins n={next.price} size={24} /></button>}</div>;
  }
  const x = nextItem(own)!;
  return <div className="card flex flex-wrap items-center justify-between gap-3 !bg-soft"><div className="flex items-center gap-3"><ItemPic id={x.id} size={72} /><div><b className="text-lg">{t(`${l.room}: đã có ${got}/${all} món`, `${got}/${all} items`)}</b><p className="text-muted">{t(`Tiếp theo: ${x.name.toLowerCase()}, nằm trong bài ${SKILL_NAME[x.skill]}.`, "Next item is in a test.")}</p></div></div><Link href={`/de-thi/${x.id}`} className="btn btn-main">{t("Làm bài lấy đồ", "Take the test")}</Link></div>;
}
/** Trang ngôi nhà: hình nhà, việc tiếp theo, các phòng đã mở và đường đi tới cấp 10. */
export function HousePanel({ rw }: { rw: Rw }) {
  const { t } = useApp(); const [pick, setPick] = useState<number | null>(null); if (!rw.r) return null;
  const own = new Set(rw.r.owned), now = houseLevel(own), n = Math.min(pick ?? now, now), l = HOUSE_LEVELS[n - 1];
  return <section className="space-y-4"><HouseFront own={own} /><NextStep key={now} rw={rw} own={own} />
    {now > 1 && <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn phòng">{HOUSE_LEVELS.slice(0, now).map((x) => <button key={x.n} aria-pressed={x.n === n} className="opt !min-h-11 !py-1" onClick={() => setPick(x.n)}>{x.room}</button>)}</div>}
    {n > 1 ? <><h2 className="text-2xl font-bold">{l.room}</h2><Room n={n} own={own} /><ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">{l.items.map((x) => <ItemCard key={x.id} x={x} own={own} />)}</ul></>
      : <><p className="text-muted">{t("Xây xong nhà cấp 1 sẽ được tặng", "Gift")}: <b>Áo kỹ sư xây dựng</b></p><ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">{HOUSE.map((p) => <PieceCard key={p.id} p={p} rw={rw} />)}</ul></>}
    <h2 className="text-2xl font-bold">{t("Mười cấp của ngôi nhà", "Ten levels")}</h2><ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">{HOUSE_LEVELS.map((x) => <li key={x.n} className={`card !p-2 text-center ${x.n === now ? "!border-sun" : ""}`}><img src={`/art/house/t${x.n}.webp`} width={480} height={300} alt="" loading="lazy" className="h-auto w-full rounded-lg" style={x.n > now ? { filter: "grayscale(.85)", opacity: 0.6 } : undefined} /><b className="mt-1 block leading-tight">{x.n}. {x.name}</b><span className="block text-sm text-muted">{x.n < now ? t("Đã xong", "Done") : x.n === now ? t("Đang ở", "Now") : <><Coins n={x.up} size={18} /> · {x.items.length} {t("món", "items")}</>}</span></li>)}</ol></section>;
}
/** Ô ngôi nhà ở trang chính và cuối bài: bấm vào để xây tiếp. */
export function HouseCard() {
  const { t } = useApp(); const { r } = useRewards(); if (!r) return null;
  const own = new Set(r.owned), n = houseLevel(own), got = gotOf(n, own), l = HOUSE_LEVELS[n - 1], full = isFull(n, own);
  return <Link href="/ngoi-nha" className="card block space-y-3 text-left"><span className="flex flex-wrap items-center justify-between gap-2"><b className="flex items-center gap-2 text-xl"><Pic e="🏡" size={36} />{t("Ngôi nhà mơ ước của con", "My dream house")}</b><span className="btn btn-main">{full ? (n === TOP ? t("Ngắm nhà", "See it") : t("Nâng cấp nhà", "Upgrade")) : n === 1 ? (got ? t("Xây tiếp", "Keep building") : t("Bắt đầu xây", "Start building")) : t("Sắm đồ tiếp", "Get items")}</span></span><HouseFront own={own} /><span className="block text-muted">{n === 1 ? t(`Đã xây ${got}/${BASE.length} phần. Dùng xu học được để xây.`, `${got}/${BASE.length} parts built.`) : t(`${l.room}: đã có ${got}/${l.items.length} món.`, `${got}/${l.items.length} items.`)}</span></Link>;
}
/** Báo món đồ đang nằm ở góc học này (đọc, viết, ngữ pháp...). */
export function QuestHere({ skills }: { skills: Skill[] }) {
  const { t, settings: s } = useApp(); const { r } = useRewards(); if (!r || s.theme !== "kid") return null;
  const own = new Set(r.owned), list = HOUSE_LEVELS[houseLevel(own) - 1].items.filter((x) => skills.includes(x.skill) && !own.has(x.id) && !itemBlocked(x.id, own)); if (!list.length) return null;
  return <section className="card space-y-3 !border-sun"><h2 className="flex items-center gap-2 text-xl font-bold"><Pic e="🎁" size={30} />{t("Có đồ cho ngôi nhà của con ở đây", "Items for your house")}</h2><ul className="flex flex-wrap gap-3">{list.map((x) => <li key={x.id}><Link href={`/de-thi/${x.id}`} className="opt flex items-center gap-3 !py-2"><ItemPic id={x.id} size={56} /><span><b className="block">{x.name}</b><span className="text-sm font-normal text-muted">{t("Bài", "Test")} {SKILL_NAME[x.skill]}</span></span></Link></li>)}</ul></section>;
}
export const furnitureName = (id: string) => FURNITURE.get(id)?.name ?? ""; export const roomOf = (id: string) => HOUSE_LEVELS[levelOf(id) - 1].room;
