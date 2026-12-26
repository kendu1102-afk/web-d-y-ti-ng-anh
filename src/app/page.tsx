"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, useApp } from "@/lib/client";
import { LEVEL_INFO } from "@/content/levels";
import { BUDDIES, Buddy, Photo, Pic, Scene, WordArt } from "@/components/art";
import { Note, Speak } from "@/components/ui";

const HELLO = (["princess", "fox", "hero", "doll"] as const).map((id) => BUDDIES.find((b) => b.id === id)!);

export default function Home() {
  const { me, refresh, say, words } = useApp();
  const router = useRouter();
  const [hi, setHi] = useState<string | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const go = async () => { if (me?.user) return router.push("/hoc"); setBusy(true); try { await api("/api/auth", "POST", { action: "guest" }); await refresh(); router.push("/bat-dau"); } catch (e: any) { setErr(e.message); setBusy(false); } };
  const cat = words.get("cat");
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 md:px-8"><span className="flex items-center gap-2 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}><Pic e="🌱" size={32} />Bé Học Tốt</span><Link href={me?.user ? "/hoc" : "/dang-nhap"} className="btn btn-soft">{me?.user ? "Vào học" : "Đăng nhập"}</Link></header>
      <section className="mx-auto max-w-6xl px-4 md:px-8">
        <Scene name="forest" label="Khu rừng với cáo, công chúa, siêu nhân và búp bê. Bấm vào nhân vật để nghe lời chào.">
          {HELLO.map((b) => <button key={b.id} className="w-[21%] max-w-44" aria-label={`Nghe ${b.vi} chào`} onClick={() => { setHi(b.id); say(b.line, { onEnd: () => setHi(null) }); }}><Buddy who={b.id} mood={hi === b.id ? "talking" : "happy"} size="100%" /></button>)}
        </Scene>
        <div className="mx-auto max-w-3xl py-8 text-center">
          <h1 className="text-4xl font-extrabold md:text-6xl">Bấm vào các bạn nhỏ. Nghe các bạn chào bằng tiếng Anh!</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">Bắt đầu từ con số 0, hướng dẫn bằng tiếng Việt. Bài ngắn, có hoạt hình, trò chơi và truyện cho bé; có lộ trình giao tiếp và luyện thi cho người lớn.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><button disabled={busy} onClick={go} className="btn btn-main btn-xl">{me?.user ? "Tiếp tục học" : "Học thử ngay"}</button><Link href="/dang-nhap?moi=1" className="btn btn-soft btn-xl">Tạo tài khoản gia đình</Link></div>
          <Link href="/be-2-3-tuoi" className="opt mx-auto mt-6 flex max-w-xl items-center gap-4 text-left"><Pic e="🐣" size={64} /><span><b className="block text-xl">Bé 2–3 tuổi: chạm và nghe</b><span className="font-normal text-muted">Một hình lớn mỗi lần, đọc bằng tiếng Anh, tiếng Việt hoặc cả hai. Không cần tài khoản.</span></span></Link>
          {err && <div className="mt-3"><Note kind="error">{err}</Note></div>}
        </div>
      </section>
      <section className="bg-surface py-12"><div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:px-8">
        <div><h2 className="text-3xl font-bold">Học từ bằng mắt, tai và cả cơ thể</h2><p className="mt-3 text-muted">Từ “run” có ảnh người chạy thật, “sleep” có chú mèo đang ngủ. Bé nghe, nhìn, làm theo, rồi mới tới chữ viết.</p></div>
        <div className="grid grid-cols-3 gap-3">{["run", "jump", "dance", "sleep", "eat"].map((a) => <button key={a} className="opt !grid place-items-center !p-2" onClick={() => say(a)} aria-label={`Nghe từ ${a}`}><Photo word={a} size={110} /><span className="word text-lg">{a}</span></button>)}{cat && <button className="opt !grid place-items-center !p-2" onClick={() => say("cat")} aria-label="Nghe từ cat"><WordArt w={cat} size={92} /><span className="word text-lg">cat</span></button>}</div></div></section>
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8"><h2 className="text-3xl font-bold">Một lộ trình, bảy chặng</h2><p className="mt-2 text-muted">Đủ bài cho cả bảy cấp, từ Pre-A1 đến C2. Mỗi cấp có mục tiêu, ngữ pháp và bài kiểm tra cuối cấp.</p>
        <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{LEVEL_INFO.map((l) => <li key={l.code} className="card !p-4"><b className="text-xl">{l.name}</b><p>{l.title}</p><p className="mt-1 text-sm text-muted">{l.outcomes[0]}</p><span className="chip mt-2">{l.status === "full" ? "Đủ bài cốt lõi" : "Có bài mẫu"}</span></li>)}</ol></section>
      <section className="bg-surface py-12"><div className="mx-auto max-w-6xl px-4 md:px-8"><h2 className="text-3xl font-bold">Phụ huynh nắm quyền</h2>
        <ul className="mt-4 grid gap-4 text-muted md:grid-cols-3"><li>Micro, ghi âm và trò chuyện AI của trẻ mặc định tắt. Chỉ phụ huynh bật được bằng mã PIN.</li><li>Đặt thời lượng mỗi ngày. Đủ giờ, nhân vật sẽ rủ bé nghỉ. Nghỉ học không bị mất sao.</li><li>Không quảng cáo, không mua vật phẩm, không trò chuyện với người lạ. Chỉ cần biệt danh.</li></ul>
        <div className="mt-6 flex items-center gap-3"><Speak text="See you soon!" label="See you soon!" /><Link href="/quyen-rieng-tu" className="font-semibold text-teal underline">Quyền riêng tư</Link></div></div></section>
      <footer className="px-4 py-6 text-center text-sm text-muted">Nhân vật, ngôi nhà, khung cảnh và bài học do Bé Học Tốt tự tạo. <Link href="/nguon-anh" className="underline">Nguồn ảnh và giấy phép</Link></footer>
    </>
  );
}
