"use client";
import { useCallback, useEffect, useState } from "react";
import { api, useApp } from "@/lib/client";
import { assemble, OUTFITS, PIECES, type Earned, type Outfit } from "@/lib/rewards";
import { Buddy, Pic } from "./art";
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
/** Nhân vật mặc thử một món. */
export function TryOn({ x, size = 96 }: { x: Outfit; size?: number }) { const { settings: s } = useApp(); return <Buddy who={s.companion} hat={x.slot === "hat" ? x.e : ""} wear={x.slot === "hat" ? {} : { [x.slot]: x.id }} size={size} />; }

/** Chọn một trang phục miễn phí sau khi làm đúng hết một bài. */
export function PickOutfit({ rw }: { rw: ReturnType<typeof useRewards> }) {
  const { t } = useApp(); const [got, setGot] = useState<Outfit | null>(null); const [all, setAll] = useState(false);
  if (got) return <div className="card pop space-y-3 text-center"><TryOn x={got} size={150} /><p className="text-xl font-bold">{t("Con đã nhận", "You got")}: {got.name}!</p><div className="flex flex-wrap justify-center gap-2"><button className="btn btn-main" disabled={rw.busy} onClick={async () => { if (await rw.wear(got.slot, got.id)) setGot(null); }}>{t("Mặc luôn", "Wear it")}</button><button className="btn btn-soft" onClick={() => setGot(null)}>{t("Để sau", "Later")}</button></div></div>;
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
    {sum > 0 && <div className="card pop space-y-2"><p className="flex items-center justify-center gap-2 text-2xl font-bold">+<Coins n={sum} size={36} /></p>{part && item && <p className="flex flex-wrap items-center justify-center gap-2 text-lg"><Pic e={part.e} size={40} />{t("Mảnh ghép mới", "New part")}: <b>{part.name}</b><span className="text-muted">({item.name} {item.got}/{item.parts.length})</span></p>}{item?.done && <p className="flex items-center justify-center gap-2 text-xl font-bold text-teal"><Pic e={item.e} size={56} />{t("Ghép xong", "Built")}: {item.name}!</p>}</div>}
    {sum === 0 && <p className="text-muted">{t("Hôm nay con đã nhận đủ xu luyện tập. Học bài mới để có thêm xu nhé!", "Practice coins are full for today. Try a new lesson!")}</p>}
    <PickOutfit rw={rw} /></div>;
}

/** Tiến độ ghép đồ của một khu vực trên bản đồ. */
export function RegionBuild({ region, n }: { region: string; n: number }) {
  const { t } = useApp(); const { items } = assemble(region, n);
  const show = items.filter((x, i) => i === 0 || items[i - 1].done);
  return <div className="mt-3 grid gap-3 sm:grid-cols-2">{show.map((x) => <div key={x.name} className="rounded-xl bg-sunken p-3"><div className="flex items-center gap-3"><span style={x.done ? undefined : { filter: "grayscale(1)", opacity: 0.35 }}><Pic e={x.e} size={56} /></span><p><b className="text-lg">{x.name}</b><span className="block text-sm text-muted">{x.done ? t("Đã ghép xong", "Built") : t(`${x.got}/${x.parts.length} mảnh. Mỗi bài mới cho 1 mảnh.`, `${x.got}/${x.parts.length} parts`)}</span></p></div>
    <ul className="mt-2 flex flex-wrap gap-2">{x.parts.map((p, i) => <li key={p.name} className="chip flex items-center gap-1" style={i < x.got ? undefined : { opacity: 0.45 }}><Pic e={i < x.got ? p.e : "❔"} size={20} />{i < x.got ? p.name : t("Chưa có", "Missing")}</li>)}</ul></div>)}</div>;
}

/** Ngôi nhà mơ ước. Phần chưa có hiện nét đứt. */
export function DreamHouse({ own }: { own: Set<string> }) {
  const h = (id: string) => own.has("h-" + id); const g = { fill: "none", stroke: "#5f8a6a", strokeWidth: 1.5, strokeDasharray: "4 4", opacity: 0.7 };
  return <svg viewBox="0 0 320 200" className="w-full rounded-card border border-line" role="img" aria-label={`Ngôi nhà mơ ước, đã có ${[...own].filter((x) => x.startsWith("h-")).length} trên 12 phần`}>
    <rect width="320" height="200" fill="#bfe6f5" /><circle cx="284" cy="30" r="15" fill="#ffd34d" /><g fill="#fff" opacity=".9"><ellipse cx="60" cy="30" rx="22" ry="8" /><ellipse cx="74" cy="25" rx="13" ry="9" /></g><path d="M0 136 Q80 112 170 130 T320 122 V200 H0z" fill="#9bd07f" />
    {h("chimney") ? <g><path d="M184 38 h14 v32 h-14z" fill="#b5654a" /><path d="M181 34 h20 v6 h-20z" fill="#8f4b36" /><g className="a bob" fill="#fff" opacity=".85"><circle cx="193" cy="25" r="5" /><circle cx="199" cy="15" r="7" /></g></g> : <path d="M184 38 h14 v32 h-14z" {...g} />}
    {h("base") ? <path d="M100 144 h120 v10 h-120z" fill="#9a9a94" /> : <path d="M100 144 h120 v10 h-120z" {...g} />}
    {h("walls") ? <path d="M108 86 h104 v58 h-104z" fill="#ffe9c2" stroke="#e0bd84" strokeWidth="2" /> : <path d="M108 86 h104 v58 h-104z" {...g} />}
    {h("roof") ? <><path d="M96 88 L160 42 L224 88z" fill="#dc5b41" stroke="#b7432c" strokeWidth="2" strokeLinejoin="round" /><circle cx="160" cy="70" r="7" fill="#fff3d6" stroke="#b7432c" strokeWidth="2" /></> : <path d="M96 88 L160 42 L224 88z" {...g} />}
    {h("door") ? <><path d="M150 144 v-32 q10 -9 20 0 v32z" fill="#7a4a2b" /><circle cx="166" cy="129" r="1.8" fill="#ffd34d" /></> : <path d="M150 144 v-32 q10 -9 20 0 v32z" {...g} />}
    {[118, 180].map((x) => h("windows") ? <g key={x}><rect x={x} y="100" width="22" height="22" rx="3" fill="#9fdcf2" stroke="#fff" strokeWidth="3" /><path d={`M${x + 11} 100 v22 M${x} 111 h22`} stroke="#fff" strokeWidth="2" /></g> : <rect key={x} x={x} y="100" width="22" height="22" rx="3" {...g} />)}
    {h("path") ? <path d="M151 154 h18 q8 24 26 46 h-70 q18 -22 26 -46z" fill="#ead9b0" /> : <path d="M151 154 h18 q8 24 26 46 h-70 q18 -22 26 -46z" {...g} />}
    {h("tree") ? <g><path d="M46 100 h9 v46 h-9z" fill="#8a5a35" /><circle cx="50" cy="84" r="26" fill="#4fa85a" /><g fill="#e4483c"><circle cx="40" cy="80" r="4" /><circle cx="58" cy="74" r="4" /><circle cx="54" cy="95" r="4" /></g></g> : <><circle cx="50" cy="84" r="26" {...g} /><path d="M46 110 v36 h9 v-36" {...g} /></>}
    {h("swing") ? <g stroke="#7a5a3a" strokeWidth="2.5" fill="none"><path d="M55 100 h34 v46" /><g className="a wag" style={{ transformOrigin: "50% 0%" }}><path d="M66 100 v28 M80 100 v28" strokeWidth="1.6" /><path d="M63 129 h20" strokeWidth="5" stroke="#d9862f" /></g></g> : <path d="M58 100 h31 v46 M66 100 v28 h14 v-28" {...g} />}
    {h("garden") ? <g>{[[96, 166, "#ef5f8f"], [108, 172, "#ffb52e"], [120, 166, "#8e6bd1"], [84, 174, "#ff7a4d"], [100, 182, "#ef5f8f"], [116, 184, "#ffb52e"]].map(([x, y, c]) => <g key={`${x}${y}`}><path d={`M${x} ${y} v9`} stroke="#3f8a4a" strokeWidth="2" /><circle cx={x} cy={y} r="4.5" fill={c as string} /><circle cx={x} cy={y} r="1.7" fill="#fff6c9" /></g>)}</g> : <ellipse cx="102" cy="176" rx="26" ry="13" {...g} />}
    {h("pool") ? <g><ellipse cx="256" cy="160" rx="46" ry="19" fill="#f4ead2" /><ellipse cx="256" cy="160" rx="39" ry="14" fill="#4bb9e6" /><path d="M232 158 q6 -4 12 0 t12 0 M250 166 q6 -4 12 0 t12 0" stroke="#fff" strokeWidth="1.8" fill="none" /><circle cx="276" cy="156" r="6" fill="none" stroke="#ef5f5f" strokeWidth="4" /></g> : <ellipse cx="256" cy="160" rx="46" ry="19" {...g} />}
    {h("fence") ? <g fill="#fff" stroke="#cfd6d2" strokeWidth=".8">{[4, 16, 28, 40, 52, 64, 218, 230, 242, 254, 266, 278, 290, 302].map((x) => <path key={x} d={`M${x} 198 v-15 l4 -5 l4 5 v15z`} />)}<path d="M2 187 h74 v4 h-74z M216 187 h98 v4 h-98z" /></g> : <path d="M4 183 h70 v14 h-70z M218 183 h94 v14 h-94z" {...g} />}
  </svg>;
}
export const pieceName = (id: string) => PIECES.get(id)?.name ?? "";
