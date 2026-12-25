"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Earned } from "./rewards";
import { defaultSettings, type ContentData, type Item, type Kind, type Learner, type LearnerSettings, type Lesson, type Word } from "./types";

export async function api<T = any>(url: string, method = "GET", data?: unknown): Promise<T> {
  let res: Response;
  try { res = await fetch(url, { method, headers: data ? { "Content-Type": "application/json" } : undefined, body: data ? JSON.stringify(data) : undefined }); }
  catch { throw new Error("Mất kết nối mạng. Hãy kiểm tra internet rồi thử lại."); }
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error ?? "Có lỗi xảy ra.");
  return out;
}

export type Progress = {
  progress: { lesson_id: string; stars: number; best: number; attempts: number; day: string }[];
  results: { kind: string; ref: string; skill: string; correct: number; total: number; day: string }[];
  reviews: { word: string; box: number; due: string; right_count: number; wrong_count: number }[];
  days: { day: string; seconds: number }[]; today: string; coins: number;
};
type Me = { user: { id: string; email: string; role: string; has_pin: boolean; parent_unlocked: boolean } | null; learners: Learner[]; aiConfigured: boolean; mailConfigured: boolean };
type App = {
  me: Me | null; learner: Learner | null; settings: LearnerSettings; data: Progress | null; error: string;
  items: <K extends Kind>(kind: K) => (Item<K>)[]; ready: boolean; words: Map<string, Word>;
  refresh: () => Promise<void>; refreshData: () => Promise<void>; pick: (id: string) => void;
  save: (s: Partial<LearnerSettings>, top?: Partial<Pick<Learner, "nickname" | "age_group" | "level">>) => Promise<void>;
  record: (p: Record<string, unknown>) => Promise<{ earned: Earned[] } | null>; t: (vi: string, en: string) => string;
  say: (text: string, o?: { rate?: number; lang?: string; onEnd?: () => void }) => void; hush: () => void; voice: "ok" | "none" | "loading"; speaking: boolean;
  todaySeconds: number; young: boolean; kid: boolean;
};
const Ctx = createContext<App | null>(null);
export const useApp = () => useContext(Ctx)!;

const STUDY = /^\/(bai-hoc|tro-choi|truyen|giao-vien|phat-am|luyen-nghe|tu-vung|ngu-phap|doc-viet|luyen-thi|kiem-tra)/;

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState<Me | null>(null);
  const [content, setContent] = useState<Item[] | null>(null);
  const [id, setId] = useState<string | null>(null);
  const [data, setData] = useState<Progress | null>(null);
  const [error, setError] = useState("");
  const [voice, setVoice] = useState<App["voice"]>("loading");
  const [speaking, setSpeaking] = useState(false);
  const [extra, setExtra] = useState(0);
  const path = usePathname();

  const refresh = useCallback(async () => { try { setMe(await api<Me>("/api/me")); setError(""); } catch (e: any) { setError(e.message); } }, []);
  useEffect(() => {
    setId(localStorage.getItem("vta_learner"));
    refresh();
    api<{ items: Item[] }>("/api/content").then((r) => setContent(r.items)).catch((e) => setError(e.message));
    const synth = window.speechSynthesis;
    if (!synth) { setVoice("none"); return; }
    const check = () => { if (synth.getVoices().some((v) => v.lang.startsWith("en"))) setVoice("ok"); };
    check(); synth.addEventListener?.("voiceschanged", check);
    const timer = setTimeout(() => setVoice((v) => (v === "loading" ? "none" : v)), 4000);
    return () => { clearTimeout(timer); synth.removeEventListener?.("voiceschanged", check); };
  }, [refresh]);

  const learner = useMemo(() => me?.learners.find((l) => l.id === id) ?? (me?.learners.length === 1 ? me.learners[0] : null), [me, id]);
  const settings = useMemo(() => ({ ...defaultSettings(learner?.age_group ?? "6-8"), ...learner?.settings }), [learner]);
  const lid = learner?.id;
  const refreshData = useCallback(async () => { if (lid) { try { setData(await api<Progress>("/api/progress?learner=" + lid)); setExtra(0); } catch (e: any) { setError(e.message); } } }, [lid]);
  useEffect(() => { setData(null); refreshData(); }, [refreshData]);

  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = settings.theme; el.dataset.dark = String(settings.dark); el.dataset.motion = settings.motion ? "on" : "off"; el.lang = settings.uiLang;
  }, [settings]);

  const hush = useCallback(() => { window.speechSynthesis?.cancel(); setSpeaking(false); }, []);
  useEffect(() => () => hush(), [path, hush]);
  const say = useCallback<App["say"]>((text, o = {}) => {
    const synth = window.speechSynthesis;
    if (!synth || !settings.sound) { o.onEnd?.(); return; }
    synth.cancel();
    const lang = o.lang ?? settings.accent;
    const u = new SpeechSynthesisUtterance(text.replace(/_+/g, " ... "));
    const vs = synth.getVoices();
    const match = vs.filter((v) => v.lang.replace("_", "-") === lang);
    const v = match.find((x) => /natural|neural|google|samantha|daniel/i.test(x.name)) ?? match[0] ?? vs.find((x) => x.lang.startsWith(lang.slice(0, 2)));
    if (!v && vs.length && lang.startsWith("vi")) { o.onEnd?.(); return; }
    if (v) u.voice = v;
    u.lang = lang; u.rate = o.rate ?? settings.rate;
    let done = false;
    const end = () => { if (!done) { done = true; setSpeaking(false); o.onEnd?.(); } };
    u.onstart = () => setSpeaking(true); u.onend = end; u.onerror = end;
    setTimeout(end, 2500 + text.length * 160); // máy không có giọng đọc sẽ không gọi onend
    synth.speak(u);
  }, [settings.sound, settings.accent, settings.rate]);

  // Đếm thời gian học khi trang đang mở ở khu vực học
  const studying = STUDY.test(path);
  useEffect(() => {
    if (!lid || !studying) return;
    const h = setInterval(() => { if (document.visibilityState === "visible") { api("/api/progress", "POST", { learner: lid, seconds: 15 }).then(() => setExtra((x) => x + 15)).catch(() => {}); } }, 15000);
    return () => clearInterval(h);
  }, [lid, studying]);

  const record = useCallback(async (p: Record<string, unknown>) => {
    if (!lid) return null;
    try { const r = await api("/api/progress", "POST", { learner: lid, ...p }); await refreshData(); return r; } catch (e: any) { setError(e.message); return null; }
  }, [lid, refreshData]);
  const save = useCallback<App["save"]>(async (s, top) => { if (lid) { await api("/api/learners/" + lid, "PATCH", { settings: s, ...top }); await refresh(); } }, [lid, refresh]);
  const pick = useCallback((x: string) => { localStorage.setItem("vta_learner", x); setId(x); }, []);
  const items = useCallback(<K extends Kind>(k: K) => (content ?? []).filter((c) => c.kind === k) as Item<K>[], [content]);
  const words = useMemo(() => { const m = new Map<string, Word>(); for (const l of items("lesson")) for (const w of (l.data as Lesson).words) if (!m.has(w.en)) m.set(w.en, w); return m; }, [items]);
  const t = useCallback((vi: string, en: string) => (settings.uiLang === "en" ? en : vi), [settings.uiLang]);
  const todaySeconds = (data?.days.find((d) => d.day === data.today)?.seconds ?? 0) + extra;
  const age = learner?.age_group;

  return <Ctx.Provider value={{ me, learner, settings, data, error, items, ready: !!content && !!me, words, refresh, refreshData, pick, save, record, t, say, hush, voice, speaking, todaySeconds, young: age === "3-5", kid: settings.theme === "kid" }}>{children}</Ctx.Provider>;
}

export function shuffle<T>(a: T[]): T[] { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
export const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' -]/g, "").replace(/\s+/g, " ").trim();

/** Ghi âm: bản ghi chỉ nằm trong bộ nhớ của trang, không gửi đi, tự mất khi rời trang. */
export function useRecorder() {
  const [state, setState] = useState<"idle" | "rec" | "denied" | "unsupported">("idle");
  const [url, setUrl] = useState("");
  const ref = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);
  const start = async () => {
    if (!navigator.mediaDevices || typeof MediaRecorder === "undefined") return setState("unsupported");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) return stream.getTracks().forEach((x) => x.stop());
      const r = new MediaRecorder(stream); const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => { stream.getTracks().forEach((x) => x.stop()); if (alive.current) { setUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(new Blob(chunks, { type: r.mimeType })); }); setState("idle"); } };
      ref.current = r; r.start(); setState("rec");
    } catch { setState("denied"); }
  };
  const stop = () => { if (ref.current?.state === "recording") ref.current.stop(); };
  const clear = () => { if (url) URL.revokeObjectURL(url); setUrl(""); };
  useEffect(() => { alive.current = true; return () => { alive.current = false; if (ref.current?.state === "recording") ref.current.stop(); }; }, []);
  return { state, url, start, stop, clear };
}

/** Nhận giọng nói của trình duyệt (Chrome/Edge/Safari). Trình duyệt có thể gửi âm thanh tới máy chủ của hãng. */
export function useRecognition(lang: string) {
  const [listening, setListening] = useState(false);
  const [problem, setProblem] = useState("");
  const [supported, setSupported] = useState(true);
  const ref = useRef<any>(null);
  useEffect(() => { const w = window as any; setSupported(!!(w.SpeechRecognition || w.webkitSpeechRecognition)); return () => ref.current?.abort(); }, []);
  const listen = (onText: (s: string) => void) => {
    const w = window as any; const R = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!R) return setSupported(false);
    window.speechSynthesis?.cancel(); setProblem("");
    const r = new R(); r.lang = lang; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e: any) => onText(e.results[0][0].transcript);
    r.onerror = (e: any) => setProblem(e.error === "not-allowed" ? "Micro đang bị chặn. Hãy cho phép micro ở thanh địa chỉ." : e.error === "no-speech" ? "Chưa nghe thấy gì. Thử nói to hơn một chút nhé." : "Không nhận được giọng nói. Hãy thử lại hoặc gõ chữ.");
    r.onend = () => setListening(false);
    ref.current = r; setListening(true); r.start();
  };
  return { listening, listen, stop: () => ref.current?.stop(), problem, supported };
}
