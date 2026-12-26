"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/client";
import { Buddy, Pic } from "./art";
import { Loading, Note } from "./ui";

export const NAV: { href: string; e: string; vi: string; en: string; young?: boolean; main?: boolean; kid?: boolean }[] = [
  { href: "/hoc", e: "🏠", vi: "Trang của tôi", en: "Home", young: true, main: true }, { href: "/ban-do", e: "🗺️", vi: "Bản đồ", en: "Map", young: true, main: true },
  { href: "/tro-choi", e: "🎲", vi: "Trò chơi", en: "Games", young: true, main: true }, { href: "/truyen", e: "📚", vi: "Truyện & video", en: "Stories", young: true, main: true },
  { href: "/be-2-3-tuoi", e: "🐣", vi: "Bé 2–3 tuổi", en: "Ages 2–3", young: true, kid: true },
  { href: "/ngoi-nha", e: "🏡", vi: "Ngôi nhà mơ ước", en: "Dream house", young: true, kid: true },
  { href: "/cua-hang", e: "🛍️", vi: "Cửa hàng", en: "Shop", young: true, kid: true }, { href: "/xep-hang", e: "🏆", vi: "Xếp hạng", en: "Ranking", young: true, kid: true },
  { href: "/lo-trinh", e: "🪜", vi: "Lộ trình", en: "Roadmap" }, { href: "/giao-vien", e: "💬", vi: "Trò chuyện", en: "Conversation" }, { href: "/phat-am", e: "👄", vi: "Phát âm", en: "Pronunciation" },
  { href: "/luyen-nghe", e: "🎧", vi: "Luyện nghe", en: "Listening" }, { href: "/tu-vung", e: "🗂️", vi: "Từ vựng", en: "Flashcards" }, { href: "/ngu-phap", e: "🧩", vi: "Ngữ pháp", en: "Grammar" },
  { href: "/doc-viet", e: "✏️", vi: "Đọc & viết", en: "Read & write" }, { href: "/kiem-tra", e: "✅", vi: "Kiểm tra", en: "Tests" }, { href: "/luyen-thi", e: "🎓", vi: "Luyện thi", en: "Exams" }, { href: "/tien-bo", e: "📈", vi: "Tiến bộ", en: "Progress" },
];
const ADULT_MAIN = ["/hoc", "/lo-trinh", "/giao-vien", "/tu-vung"];
const PUBLIC = ["/", "/dang-nhap", "/dat-lai-mat-khau", "/quyen-rieng-tu", "/nguon-anh", "/be-2-3-tuoi"];
const NO_LEARNER = ["/bat-dau", "/ho-so", "/quan-tri", "/phu-huynh"];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(); const router = useRouter();
  const { me, learner, ready, error, settings, t, young, kid, todaySeconds, refresh, hush } = useApp();
  const [open, setOpen] = useState(false);
  const [rested, setRested] = useState(false);
  const bare = path.startsWith("/render");
  const isPublic = PUBLIC.includes(path) || bare;
  useEffect(() => {
    setOpen(false);
    if (!me || isPublic) return;
    if (!me.user) router.replace("/dang-nhap");
    else if (!learner && !NO_LEARNER.includes(path)) router.replace(me.learners.length ? "/ho-so" : me.user.role === "admin" ? "/quan-tri" : "/bat-dau");
  }, [me, learner, path, isPublic, router]);

  if (bare) return <>{children}</>;
  if (isPublic) return <main>{children}</main>;
  if (error && !ready) return <div className="mx-auto max-w-md space-y-3 p-8"><Note kind="error">{error}</Note><button className="btn btn-main" onClick={() => location.reload()}>Tải lại</button></div>;
  if (!ready || !me?.user) return <Loading />;
  if (!learner && !NO_LEARNER.includes(path)) return <Loading />;

  const nav = NAV.filter((n) => (!young || n.young) && (kid || !n.kid));
  const main = nav.filter((n) => (kid ? n.main : ADULT_MAIN.includes(n.href)));
  const rest: { href: string; e: string; vi: string; en: string }[] = [...(me.learners.length > 1 ? [{ href: "/ho-so", e: "👥", vi: "Đổi hồ sơ", en: "Switch profile" }] : []), { href: "/phu-huynh", e: "👨‍👩‍👧", vi: "Phụ huynh", en: "Parents" }, { href: "/nhan-vat", e: "🦸", vi: "Nhân vật", en: "Companion" }, { href: "/cai-dat", e: "⚙️", vi: "Cài đặt", en: "Settings" }, ...(me.user.role === "admin" ? [{ href: "/quan-tri", e: "🛠️", vi: "Quản trị", en: "Admin" }] : [])];
  const limit = settings.dailyLimit * 60;
  const overLimit = limit > 0 && todaySeconds >= limit && !me.user.parent_unlocked && !NO_LEARNER.includes(path) && !["/hoc", "/cai-dat", "/tien-bo"].includes(path);
  const item = (n: { href: string; e: string; vi: string; en: string }, cls: string, size: number) => (
    <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined} className={`${cls} rounded-xl font-semibold transition-colors hover:bg-soft aria-[current=page]:bg-soft aria-[current=page]:text-brand`}><Pic e={n.e} size={size} /><span>{t(n.vi, n.en)}</span></Link>);
  const logout = async () => { const { api } = await import("@/lib/client"); hush(); await api("/api/auth", "POST", { action: "logout" }); localStorage.removeItem("vta_learner"); await refresh(); router.push("/"); };

  return (
    <div className="md:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-surface focus:p-3">{t("Tới nội dung chính", "Skip to content")}</a>
      {learner && <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col overflow-y-auto border-r border-line bg-surface p-3 md:flex">
        <Link href="/hoc" className="mb-3 flex items-center gap-2 px-2 py-1 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}><Pic e="🌱" size={30} />Bé Học Tốt</Link>
        <nav aria-label={t("Điều hướng chính", "Main")} className="space-y-0.5">{nav.map((n) => item(n, "flex items-center gap-3 px-3 py-2", kid ? 28 : 21))}</nav>
        <div className="mt-auto space-y-0.5 border-t border-line pt-2">{rest.map((n) => item(n, "flex items-center gap-3 px-3 py-2 text-sm", 20))}<button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-soft"><Pic e="👋" size={20} />{t("Đăng xuất", "Log out")}</button></div>
      </aside>}
      <main id="main" className="min-w-0 flex-1 pb-28 md:pb-10">
        {error && <div className="p-4"><Note kind="error">{error}</Note></div>}
        {overLimit ? (
          <div className="mx-auto grid min-h-[80dvh] max-w-lg place-items-center px-6 text-center"><div className="space-y-4">
            <Buddy who={settings.companion} mood="cheer" size={180} className="mx-auto" /><h1 className="text-3xl font-bold">{t("Hôm nay con học đủ rồi!", "That's enough for today!")}</h1>
            <p className="text-lg text-muted">{t("Cho mắt nghỉ ngơi, uống nước và chạy nhảy một chút nhé. Bài học vẫn chờ con ngày mai.", "Rest your eyes, drink some water and play. Your lessons will wait.")}</p>
            <Link href="/hoc" className="btn btn-main btn-xl">{t("Về trang của tôi", "Go home")}</Link><p><Link href="/phu-huynh" className="text-sm font-semibold text-teal underline">{t("Phụ huynh muốn cho học thêm", "Parent: allow more time")}</Link></p></div></div>
        ) : children}
        {!overLimit && !rested && young && todaySeconds > 0 && todaySeconds % 300 < 15 && todaySeconds >= 300 && <div className="pop fixed inset-x-4 bottom-28 z-30 mx-auto max-w-md md:bottom-6"><div className="card flex items-center gap-3 shadow-lg"><Pic e="🌤️" size={36} /><p className="flex-1">{t("Con muốn nghỉ mắt một chút không? Dừng lúc nào cũng được nhé.", "Time for a little break?")}</p><button className="btn btn-soft" onClick={() => setRested(true)}>OK</button></div></div>}
      </main>
      {learner && <nav aria-label={t("Điều hướng nhanh", "Quick nav")} className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        {open && <div className="grid max-h-[60dvh] grid-cols-3 gap-1 overflow-y-auto border-b border-line p-3">{[...nav.filter((n) => !main.includes(n)), ...rest].map((n) => item(n, "flex flex-col items-center gap-1 p-2 text-center text-sm", 30))}<button onClick={logout} className="flex flex-col items-center gap-1 p-2 text-sm font-semibold"><Pic e="👋" size={30} />{t("Đăng xuất", "Log out")}</button></div>}
        <div className="flex">{main.map((n) => item(n, "flex flex-1 flex-col items-center gap-0.5 px-1 py-2 text-center text-xs", kid ? 32 : 24))}<button aria-expanded={open} onClick={() => setOpen(!open)} className="flex flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-xs font-semibold"><Pic e={open ? "✖️" : "🧭"} size={kid ? 32 : 24} />{t("Thêm", "More")}</button></div>
      </nav>}
    </div>
  );
}
