"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useApp, useRecorder } from "@/lib/client";
import { Buddy, Pic, type Mood } from "./art";

export function Speak({ text, label, big, slow }: { text: string; label?: string; big?: boolean; slow?: boolean }) {
  const { say, settings, t } = useApp();
  return (
    <button type="button" className={`btn ${big ? "btn-main btn-xl" : "btn-soft"} !px-3`} onClick={() => say(text, slow ? { rate: Math.max(0.5, settings.rate - 0.3) } : {})}
      aria-label={label ?? `${slow ? t("Nghe chậm", "Listen slowly") : t("Nghe", "Listen")}: ${text}`} disabled={!settings.sound}>
      <Pic e={slow ? "🐢" : "🔊"} size={big ? 34 : 24} />{label && <span>{label}</span>}
    </button>
  );
}
export function Guide({ children, mood = "happy", size = 92, say }: { children: React.ReactNode; mood?: Mood; size?: number; say?: string }) {
  const { settings, speaking } = useApp();
  return (
    <div className="flex items-end gap-3">
      <div className="shrink-0"><Buddy who={settings.companion} hat={settings.hat} wear={settings.wear} mood={speaking && mood === "happy" ? "talking" : mood} size={size} /></div>
      <div className="card relative mb-6 flex items-center gap-3 !py-3 text-lg font-medium" aria-live="polite"><div>{children}</div>{say && <Speak text={say} />}</div>
    </div>
  );
}
export function Stars({ n, size = 26 }: { n: number; size?: number }) {
  return <span role="img" aria-label={`${n} trên 3 sao`} className="inline-flex">{[1, 2, 3].map((i) => <span key={i} style={{ opacity: i <= n ? 1 : 0.2, filter: i <= n ? "" : "grayscale(1)" }}><Pic e="⭐" size={size} /></span>)}</span>;
}
export function Bar({ value, label, color = "var(--teal)" }: { value: number; label: string; color?: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return <div role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} className="h-3 w-full overflow-hidden rounded-full bg-sunken"><div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${v}%`, background: color }} /></div>;
}
export function Page({ title, sub, children, back }: { title: string; sub?: string; children: React.ReactNode; back?: string }) {
  const { t } = useApp();
  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 px-4 py-5 md:px-8 md:py-8">
      <header>{back && <Link href={back} className="mb-2 inline-block py-2 font-semibold text-teal">← {t("Quay lại", "Back")}</Link>}<h1 className="text-3xl font-bold md:text-4xl">{title}</h1>{sub && <p className="mt-1 max-w-2xl text-muted">{sub}</p>}</header>
      {children}
    </div>
  );
}
export function Note({ children, kind = "info" }: { children: React.ReactNode; kind?: "info" | "error" }) {
  return <div role={kind === "error" ? "alert" : "note"} className={`rounded-xl border px-4 py-3 text-sm ${kind === "error" ? "border-try bg-try-soft text-ink" : "border-line bg-sunken text-muted"}`}>{children}</div>;
}
export function Loading() {
  return <div className="grid min-h-[50vh] place-items-center" role="status"><div className="text-center"><Buddy mood="thinking" size={110} className="mx-auto" /><p className="mt-2 font-semibold text-muted">Đang tải...</p></div></div>;
}
export function VoiceNotice() {
  const { voice, settings, t } = useApp();
  if (!settings.sound) return <Note>{t("Âm thanh đang tắt. Bật lại trong Cài đặt.", "Sound is off. Turn it on in Settings.")}</Note>;
  if (voice !== "none") return null;
  return <Note kind="error">{t("Thiết bị này không có giọng đọc tiếng Anh. Hãy dùng Chrome, Edge hoặc Safari bản mới, hoặc cài thêm giọng tiếng Anh trong cài đặt máy. Bài học vẫn dùng được, chỉ thiếu phần nghe.", "No English voice on this device. Use a recent Chrome, Edge or Safari, or install an English voice.")}</Note>;
}
/** Nghe mẫu, ghi âm, nghe lại. Không chấm điểm phát âm. */
export function RepeatBox({ text, vi, onDone }: { text: string; vi?: string; onDone?: () => void }) {
  const { settings, t } = useApp();
  const rec = useRecorder();
  const [said, setSaid] = useState(false);
  return (
    <div className="card space-y-3 text-center">
      <p className="text-2xl font-bold">{text}</p>{vi && <p className="text-muted">{vi}</p>}
      <div className="flex flex-wrap justify-center gap-2">
        <Speak text={text} label={t("Nghe mẫu", "Listen")} /><Speak text={text} slow />
        {settings.mic && settings.recording ? (rec.state === "rec"
          ? <button className="btn btn-main" onClick={() => { rec.stop(); setSaid(true); onDone?.(); }}><Pic e="⏹️" size={22} />{t("Dừng ghi", "Stop")}</button>
          : <button className="btn btn-main" onClick={rec.start}><Pic e="🎙️" size={22} />{t("Ghi giọng của con", "Record")}</button>)
          : <button className="btn btn-main" onClick={() => { setSaid(true); onDone?.(); }}><Pic e="🗣️" size={22} />{t("Mình đã nói theo", "I said it")}</button>}
      </div>
      {rec.url && <div className="flex flex-wrap items-center justify-center gap-2"><span className="text-sm text-muted">{t("Giọng của bạn:", "Your voice:")}</span><audio controls src={rec.url} className="h-10" /><button className="btn btn-soft" onClick={rec.clear}>{t("Xóa", "Delete")}</button></div>}
      {rec.state === "denied" && <Note kind="error">{t("Chưa có quyền dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ web để cho phép.", "Microphone permission denied.")}</Note>}
      {rec.state === "unsupported" && <Note kind="error">{t("Trình duyệt này không hỗ trợ ghi âm.", "Recording is not supported here.")}</Note>}
      {said && <p className="font-semibold text-good">{t("Tuyệt! Nghe mẫu một lần nữa và so sánh nhé.", "Great! Listen again and compare.")}</p>}
    </div>
  );
}
export function ParentGate({ children }: { children: React.ReactNode }) {
  const { me, refresh, t } = useApp();
  const [v, setV] = useState(""); const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const child = me?.learners.some((l) => l.age_group !== "18+");
  if (!me?.user || me.user.role === "guest" || !child || me.user.parent_unlocked) return <>{children}</>;
  return (
    <form className="card mx-auto mt-10 max-w-sm space-y-4" onSubmit={async (e) => { e.preventDefault(); setErr(""); try { const { api } = await import("@/lib/client"); await api("/api/auth", "POST", { action: "unlock", secret: v }); await refresh(); } catch (x: any) { setErr(x.message); } }}>
      <h2 className="text-2xl font-bold">{t("Khu vực của phụ huynh", "Parents only")}</h2>
      <p className="text-muted">{t("Nhập mã PIN hoặc mật khẩu tài khoản để tiếp tục. Mở khóa trong 10 phút.", "Enter your PIN or password. Unlocks for 10 minutes.")}</p>
      <label className="block font-semibold">{t("PIN hoặc mật khẩu", "PIN or password")}<input ref={ref} type="password" autoComplete="off" className="field mt-1" value={v} onChange={(e) => setV(e.target.value)} /></label>
      {err && <Note kind="error">{err}</Note>}
      <button className="btn btn-main w-full">{t("Mở khóa", "Unlock")}</button>
    </form>
  );
}
