"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api, useApp } from "@/lib/client";
import { assemble, hatOf, OUTFITS, PIECES, type Earned, type Outfit, type Piece } from "@/lib/rewards";
import { Gear, Pic, ItemArt } from "./art";
import { Note } from "./ui";

export type Rewards = { coins: number; owned: string[]; picks: number };
export function useRewards() {
  const { learner, refresh, refreshData } = useApp(); const id = learner?.id;
  const [r, setR] = useState<Rewards | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [gifts, setGifts] = useState<string[]>([]);
  const load = useCallback(async () => { if (id) try { setR(await api("/api/rewards?learner=" + id)); } catch (e: any) { setErr(e.message); } }, [id]);
  useEffect(() => { load(); }, [load]);
  const run = async (data: Record<string, unknown>) => {
    setBusy(true); setErr("");
    try { const out = await api("/api/rewards", "POST", { learner: id, ...data }); if (out.owned) { setR(out); if (out.gifts.length) setGifts(out.gifts); refreshData(); } else await refresh(); return true; }
    catch (e: any) { setErr(e.message); return false; } finally { setBusy(false); }
  };
  return { r, err, busy, gifts, clearGifts: () => setGifts([]), buy: (item: string) => run({ action: "buy", item }), pick: (item: string) => run({ action: "pick", item }), wear: (slot: string, item: string | null) => run({ action: "wear", slot, item }) };
}
export function Coins({ n, size = 26 }: { n: number; size?: number }) { return <span className="inline-flex items-center gap-1 font-bold tabular-nums"><Pic e="🪙" size={size} />{n}<span className="sr-only"> xu</span></span>; }
/** Hình lớn của một món trang phục. */
export function TryOn({ x, size = 96, className = "" }: { x: Outfit; size?: number; className?: string }) { return <Gear slot={x.slot} v={x.slot === "hat" ? hatOf(x) : x.id} size={size} className={className} />; }

/** Chọn một trang phục miễn phí sau khi làm đúng hết một bài. */
export function PickOutfit({ rw }: { rw: ReturnType<typeof useRewards> }) {
  const { t } = useApp(); const [got, setGot] = useState<Outfit | null>(null); const [all, setAll] = useState(false);
  if (got) return <div className="card pop space-y-3 text-center"><TryOn x={got} size={150} className="mx-auto" /><p className="text-xl font-bold">{t("Con đã nhận", "You got")}: {got.name}!</p><div className="flex flex-wrap justify-center gap-2"><button className="btn btn-main" disabled={rw.busy} onClick={async () => { if (await rw.wear(got.slot, got.id)) setGot(null); }}>{t("Mặc luôn", "Wear it")}</button><button className="btn btn-soft" onClick={() => setGot(null)}>{t("Để sau", "Later")}</button></div></div>;
  if (!rw.r?.picks) return null;
  const left = OUTFITS.filter((x) => !x.gift && !rw.r!.owned.includes(x.id)); if (!left.length) return null;
  // Gợi ý khác loại nhau trước để bé dễ chọn.
  const seen = new Set<string>(), mix = [...left.filter((x) => !seen.has(x.slot) && seen.add(x.slot)), ...left].filter((x, i, a) => a.indexOf(x) === i);
  return <section className="card space-y-3 text-center !border-sun"><h3 className="flex items-center justify-center gap-2 text-2xl font-bold"><Pic e="🎁" size={34} />{t("Đúng hết! Chọn một trang phục nhé", "All correct! Pick an outfit")}</h3>{rw.r.picks > 1 && <p className="text-muted">{t(`Con còn ${rw.r.picks} lượt chọn`, `${rw.r.picks} picks left`)}</p>}
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">{(all ? mix : mix.slice(0, 6)).map((x) => <button key={x.id} disabled={rw.busy} aria-label={`Chọn ${x.name}`} className="opt !grid place-items-center gap-1 !p-2 !text-center text-sm" onClick={async () => { if (await rw.pick(x.id)) setGot(x); }}><TryOn x={x} size={76} />{x.name}</button>)}</div>
    {!all && mix.length > 6 && <button className="btn btn-soft" onClick={() => setAll(true)}>{t("Xem tất cả", "See all")}</button>}{rw.err && <Note kind="error">{rw.err}</Note>}</section>;
}

/** Bảng thưởng ở cuối bài học. */
export function RewardPanel({ earned, region }: { earned: Earned[]; region: string }) {
  const { t, data, items } = useApp(); const rw = useRewards(); const sum = earned.reduce((a, x) => a + x.amount, 0);
  const fresh = earned.some((x) => x.kind === "lesson"), done = new Set(data?.progress.map((p) => p.lesson_id));
  const n = items("lesson").filter((l) => l.data.region === region && done.has(l.id)).length;
  const a = assemble(region, n), before = assemble(region, n - 1), k = a.items.findIndex((x, i) => x.got > before.items[i].got), item = fresh && k >= 0 ? a.items[k] : null, part = item?.parts[item.got - 1];
  return <div className="space-y-4">
    {sum > 0 && <div className="card pop space-y-2"><p className="flex items-center justify-center gap-2 text-2xl font-bold">+<Coins n={sum} size={36} /></p>{part && item && <p className="flex flex-wrap items-center justify-center gap-2 text-lg"><ItemArt e={part.e} size={40} />{t("Mảnh ghép mới", "New part")}: <b>{part.name}</b><span className="text-muted">({item.name} {item.got}/{item.parts.length})</span></p>}{item?.done && <p className="flex items-center justify-center gap-2 text-xl font-bold text-teal"><ItemArt e={item.e} size={56} />{t("Ghép xong", "Built")}: {item.name}!</p>}</div>}
    {sum === 0 && <p className="text-muted">{t("Bài này con đã nhận thưởng rồi nên không có thêm xu. Học bài mới để có xu nhé!", "You already got the reward for this lesson. Try a new one!")}</p>}
    <PickOutfit rw={rw} /></div>;
}

/** Tiến độ ghép đồ của một khu vực trên bản đồ. */
export function RegionBuild({ region, n }: { region: string; n: number }) {
  const { t } = useApp(); const { items } = assemble(region, n);
  const show = items.filter((x, i) => i === 0 || items[i - 1].done);
  return <div className="mt-3 grid gap-3 sm:grid-cols-2">{show.map((x) => <div key={x.name} className="rounded-xl bg-sunken p-3"><div className="flex items-center gap-3"><span style={x.done ? undefined : { filter: "grayscale(1)", opacity: 0.35 }}><ItemArt e={x.e} size={56} /></span><p><b className="text-lg">{x.name}</b><span className="block text-sm text-muted">{x.done ? t("Đã ghép xong", "Built") : t(`${x.got}/${x.parts.length} mảnh. Mỗi bài mới cho 1 mảnh.`, `${x.got}/${x.parts.length} parts`)}</span></p></div>
    <ul className="mt-2 flex flex-wrap gap-2">{x.parts.map((p, i) => <li key={p.name} className="chip flex items-center gap-1" style={i < x.got ? undefined : { opacity: 0.45 }}><ItemArt e={i < x.got ? p.e : "❔"} size={20} />{i < x.got ? p.name : t("Chưa có", "Missing")}</li>)}</ul></div>)}</div>;
}

export const pieceName = (id: string) => PIECES.get(id)?.name ?? "";

export type Rw = ReturnType<typeof useRewards>;
/** Nút mua một món bằng xu. */
export function Buy({ p, what, rw }: { p: { id: string; price: number }; what: string; rw: Rw }) { return <button className="btn btn-main !min-h-11 w-full !px-2" disabled={rw.busy || (rw.r?.coins ?? 0) < p.price} aria-label={`Mua ${what}, ${p.price} xu`} onClick={() => rw.buy(p.id)}><Coins n={p.price} size={22} /></button>; }
/** Một món trong bộ sưu tập hoặc một phần của ngôi nhà. */
export function PieceCard({ p, rw }: { p: Piece; rw: Rw }) {
  const { t } = useApp(); const own = new Set(rw.r?.owned), has = own.has(p.id), locked = p.needs && !own.has(p.needs);
  return <li className="card !p-3 space-y-2 text-center"><span className="block" style={has ? undefined : { opacity: 0.55, filter: "grayscale(1)" }}>{p.id.startsWith("h-") ? <Pic e={`/art/house/i-${p.id.slice(2)}.webp`} size={88} className="mx-auto" /> : <ItemArt e={p.e} size={88} className="mx-auto" />}</span><b className="block leading-tight">{p.name}</b>{has ? <span className="block py-2 font-semibold text-good">{t("Đã có", "Owned")}</span> : locked ? <span className="block py-2 text-sm text-muted">{t(`Cần ${pieceName(p.needs!).toLowerCase()} trước`, "Locked")}</span> : <Buy p={p} what={p.name} rw={rw} />}</li>;
}
