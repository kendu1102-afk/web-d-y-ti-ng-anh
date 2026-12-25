"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, useApp } from "@/lib/client";
import { Buddy } from "@/components/art";
import { Note } from "@/components/ui";

export default function ResetPassword() {
  const { refresh } = useApp(); const router = useRouter();
  const [token, setToken] = useState<string | null>(null); const [f, setF] = useState({ password: "", again: "", pin: "" }); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  // Mã nằm sau dấu # nên trình duyệt không gửi nó trong địa chỉ trang tới máy chủ.
  useEffect(() => { const read = () => setToken(new URLSearchParams(location.hash.slice(1)).get("ma") ?? ""); read(); addEventListener("hashchange", read); return () => removeEventListener("hashchange", read); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    if (f.password !== f.again) return setErr("Hai ô mật khẩu chưa giống nhau.");
    setBusy(true);
    try { await api("/api/auth", "POST", { action: "reset", token, password: f.password, ...(f.pin ? { pin: f.pin } : {}) }); localStorage.removeItem("vta_learner"); await refresh(); router.replace("/hoc"); }
    catch (x: any) { setErr(x.message); setBusy(false); }
  };
  if (token === null) return null;
  return (
    <div className="mx-auto max-w-md px-4 py-8"><Link href="/dang-nhap" className="font-semibold text-teal">← Đăng nhập</Link>
      <div className="-mb-5 mt-2 flex justify-center"><Buddy who="bunny" mood="happy" size={120} /></div>
      {!token ? <div className="card relative space-y-4"><h1 className="text-2xl font-bold">Đường dẫn chưa đủ</h1><p>Hãy mở lại đường dẫn trong email, hoặc xin đường dẫn mới.</p><Link href="/dang-nhap?quen=1" className="btn btn-main w-full">Xin đường dẫn mới</Link></div>
        : <form onSubmit={submit} className="card relative space-y-4"><h1 className="text-2xl font-bold">Đặt mật khẩu mới</h1>
          <label className="block font-semibold">Mật khẩu mới<input required type="password" minLength={8} maxLength={100} autoComplete="new-password" className="field mt-1" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /><span className="text-sm font-normal text-muted">Ít nhất 8 ký tự</span></label>
          <label className="block font-semibold">Nhập lại mật khẩu mới<input required type="password" autoComplete="new-password" className="field mt-1" value={f.again} onChange={(e) => setF({ ...f, again: e.target.value })} /></label>
          <label className="block font-semibold">Mã PIN phụ huynh mới (không bắt buộc)<input inputMode="numeric" pattern="\d{4,6}" title="4 đến 6 chữ số" type="password" autoComplete="off" className="field mt-1" value={f.pin} onChange={(e) => setF({ ...f, pin: e.target.value })} /><span className="text-sm font-normal text-muted">Bỏ trống để giữ PIN cũ</span></label>
          <p className="text-sm text-muted">Mọi thiết bị đang đăng nhập tài khoản này sẽ bị đăng xuất. Hồ sơ và tiến độ của bé giữ nguyên.</p>
          {err && <Note kind="error">{err}</Note>}<button disabled={busy} className="btn btn-main w-full">Lưu mật khẩu mới</button></form>}</div>
  );
}
