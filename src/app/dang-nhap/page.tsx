"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, useApp } from "@/lib/client";
import { Buddy } from "@/components/art";
import { Note } from "@/components/ui";

export default function Login() {
  const { refresh } = useApp(); const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [f, setF] = useState({ email: "", password: "", pin: "", consent: false }); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { if (new URLSearchParams(location.search).get("moi")) setMode("register"); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(""); setBusy(true);
    try { await api("/api/auth", "POST", mode === "login" ? { action: "login", email: f.email, password: f.password } : { action: "register", ...f }); localStorage.removeItem("vta_learner"); await refresh(); router.push("/hoc"); }
    catch (x: any) { setErr(x.message); setBusy(false); }
  };
  return (
    <div className="mx-auto max-w-md px-4 py-8"><Link href="/" className="font-semibold text-teal">← Trang chủ</Link>
      <div className="-mb-5 mt-2 flex justify-center"><Buddy who="bunny" mood={mode === "login" ? "happy" : "cheer"} size={120} /></div>
      <form onSubmit={submit} className="card relative space-y-4"><h1 className="text-2xl font-bold">{mode === "login" ? "Đăng nhập" : "Tạo tài khoản gia đình"}</h1>
        <label className="block font-semibold">Email<input required type="email" autoComplete="email" className="field mt-1" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="block font-semibold">Mật khẩu<input required type="password" minLength={mode === "register" ? 8 : 1} autoComplete={mode === "login" ? "current-password" : "new-password"} className="field mt-1" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />{mode === "register" && <span className="text-sm font-normal text-muted">Ít nhất 8 ký tự</span>}</label>
        {mode === "register" && <><label className="block font-semibold">Mã PIN phụ huynh<input required inputMode="numeric" pattern="\d{4,6}" title="4 đến 6 chữ số" type="password" autoComplete="off" className="field mt-1" value={f.pin} onChange={(e) => setF({ ...f, pin: e.target.value })} /><span className="text-sm font-normal text-muted">4-6 chữ số, dùng để mở khu vực phụ huynh</span></label>
          <label className="flex gap-3 text-sm"><input required type="checkbox" className="mt-1 size-5 shrink-0" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} /><span>Tôi từ 18 tuổi trở lên. Nếu tạo hồ sơ cho trẻ, tôi là cha mẹ hoặc người giám hộ và đồng ý với <Link className="font-semibold text-teal underline" href="/quyen-rieng-tu">chính sách quyền riêng tư</Link>.</span></label></>}
        {err && <Note kind="error">{err}</Note>}<button disabled={busy} className="btn btn-main w-full">{mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}</button>
        <button type="button" className="w-full py-2 font-semibold text-teal" onClick={() => { setErr(""); setMode(mode === "login" ? "register" : "login"); }}>{mode === "login" ? "Chưa có tài khoản? Tạo mới" : "Đã có tài khoản? Đăng nhập"}</button></form></div>
  );
}
