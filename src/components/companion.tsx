"use client";
import { useState } from "react";
import { useApp } from "@/lib/client";
import { BUDDIES, Buddy, type BuddyId } from "./art";
import { Note } from "./ui";

/** Lưới chọn nhân vật đồng hành. Đổi lúc nào cũng được, trang phục đang mặc được giữ nguyên. */
export function CompanionPicker() {
  const { settings: s, save, say, t } = useApp(); const [err, setErr] = useState(""); const [busy, setBusy] = useState<BuddyId | null>(null);
  const choose = async (id: BuddyId, line: string) => { say(line); if (id === s.companion) return; setErr(""); setBusy(id); try { await save({ companion: id }); } catch (e: any) { setErr(e.message); } finally { setBusy(null); } };
  return <>{err && <Note kind="error">{err}</Note>}
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">{BUDDIES.map((b) => { const on = s.companion === b.id; return <li key={b.id}><button aria-pressed={on} aria-label={`Chọn ${b.vi}`} disabled={!!busy} className="opt !grid h-full w-full place-items-center gap-1 !p-2 !text-center" onClick={() => choose(b.id, b.line)}><Buddy who={b.id} mood={on ? "cheer" : "happy"} size={130} /><b className="leading-tight">{t(b.vi, b.name)}</b><span className="text-sm font-normal text-muted">{on ? t("Đang đi cùng con", "With you now") : t("Bấm để chọn", "Tap to choose")}</span></button></li>; })}</ul></>;
}
