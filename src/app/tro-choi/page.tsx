"use client";
import Link from "next/link";
import { useApp } from "@/lib/client";
import { GAMES } from "@/components/games";
import { Pic } from "@/components/art";
import { Page } from "@/components/ui";
export default function Games() {
  const { t, young, data } = useApp();
  return <Page title={t("Sân chơi tiếng Anh", "Game yard")} sub={t("Chơi bao nhiêu tùy thích, dừng lúc nào cũng được.", "Play as you like, stop any time.")}><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{GAMES.filter((g) => !young || g.young).map((g) => { const n = data?.results.filter((r) => r.ref === g.id).length ?? 0; return <Link key={g.id} href={`/tro-choi/${g.id}`} className="opt !grid place-items-center gap-1 !py-5 !text-center"><Pic e={g.e} size={64} /><b className="text-xl">{t(g.vi, g.en)}</b>{n > 0 && <span className="text-sm font-normal text-muted">{t(`Đã chơi ${n} lần`, `Played ${n}×`)}</span>}</Link>; })}</div></Page>;
}
