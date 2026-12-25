"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, useApp } from "@/lib/client";
import { GOALS, INTEREST_LABEL, STYLES } from "@/lib/learn";
import { AGES, defaultSettings, type Age, type Level } from "@/lib/types";
import { LEVEL_INFO } from "@/content/levels";
import { BUDDIES, Buddy, Pic } from "@/components/art";
import { Note, ParentGate } from "@/components/ui";

const AGE_PIC: Record<Age, [string, string]> = { "3-5": ["🧸", "Chạm, nghe và chơi"], "6-8": ["🎨", "Truyện và khám phá"], "9-12": ["🚲", "Nhiệm vụ, truyện tranh"], "13-17": ["🎧", "Hội thoại, học thuật"], "18+": ["💼", "Giao tiếp, công việc"] };

function Form() {
  const { refresh, pick, say, me } = useApp(); const router = useRouter();
  const [step, setStep] = useState(0); const [age, setAge] = useState<Age | null>(null); const [level, setLevel] = useState<Level | "test">("pre-a1");
  const [name, setName] = useState(""); const [s, setS] = useState(defaultSettings("6-8")); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = age === "18+" ? "adult" : "kid"; }, [age]);
  const chooseAge = (a: Age) => { setAge(a); setS(defaultSettings(a)); setStep(1); say("Hello!"); };
  const finish = async () => {
    setBusy(true); setErr("");
    try { const { id } = await api("/api/learners", "POST", { nickname: name.trim() || BUDDIES.find((b) => b.id === s.companion)!.name + " Jr", age_group: age, level: level === "test" ? "pre-a1" : level, settings: s }); pick(id); await refresh(); router.push(level === "test" ? "/dau-vao" : "/hoc"); }
    catch (e: any) { setErr(e.message); setBusy(false); }
  };
  const toggle = (x: string) => setS({ ...s, interests: s.interests.includes(x) ? s.interests.filter((i) => i !== x) : [...s.interests, x] });
  const young = age === "3-5";
  const steps = young ? [0, 1, 2, 4] : [0, 1, 2, 3, 4];
  const go = (d: number) => setStep(steps[steps.indexOf(step) + d]);
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      {step > 0 && <div className="flex items-center gap-3"><button className="btn btn-soft" onClick={() => go(-1)}>← Quay lại</button><span className="text-muted">Bước {steps.indexOf(step) + 1} / {steps.length}</span></div>}
      {step === 0 && <><h1 className="text-3xl font-bold md:text-4xl">Ai sẽ học tiếng Anh?</h1><p className="text-muted">Chọn độ tuổi. Trình độ sẽ chọn riêng ở bước sau, tuổi nào cũng có thể bắt đầu từ số 0.</p><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{AGES.map((a) => <button key={a} className="opt !grid place-items-center gap-1 !py-5 !text-center" onClick={() => chooseAge(a)}><Pic e={AGE_PIC[a][0]} size={64} /><b className="text-xl">{a === "18+" ? "18 tuổi trở lên" : `${a} tuổi`}</b><span className="text-sm font-normal text-muted">{AGE_PIC[a][1]}</span></button>)}</div></>}
      {step === 1 && <><h1 className="text-3xl font-bold">Chọn bạn đồng hành</h1><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{BUDDIES.map((b) => <button key={b.id} aria-pressed={s.companion === b.id} className="opt !grid place-items-center !text-center" onClick={() => { setS({ ...s, companion: b.id }); say(b.line); }}><Buddy who={b.id} mood={s.companion === b.id ? "cheer" : "happy"} size={120} /><b>{b.vi}</b></button>)}</div>
        <label className="block max-w-sm font-semibold">Biệt danh<input className="field mt-1" maxLength={24} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ví dụ: Mimi" /><span className="text-sm font-normal text-muted">Không dùng họ tên thật của trẻ</span></label><button className="btn btn-main btn-xl" onClick={() => go(1)}>Tiếp tục</button></>}
      {step === 2 && <><h1 className="text-3xl font-bold">Trình độ tiếng Anh hiện tại?</h1><div className="grid gap-2 sm:grid-cols-2"><button aria-pressed={level === "pre-a1"} className="opt" onClick={() => setLevel("pre-a1")}><b className="text-lg">Học từ con số 0</b><p className="text-sm font-normal text-muted">Chưa biết gì hoặc đã quên hết</p></button><button aria-pressed={level === "test"} className="opt" onClick={() => setLevel("test")}><b className="text-lg">Không chắc, kiểm tra giúp tôi</b><p className="text-sm font-normal text-muted">Khoảng 3 phút, dừng lúc nào cũng được</p></button>{LEVEL_INFO.slice(1).map((l) => <button key={l.code} aria-pressed={level === l.code} className="opt" onClick={() => setLevel(l.code)}><b>{l.name} - {l.title}</b><p className="text-sm font-normal text-muted">{l.outcomes[0]}{l.status === "sample" ? " (hiện có bài mẫu)" : ""}</p></button>)}</div><button className="btn btn-main btn-xl" onClick={() => go(1)}>Tiếp tục</button></>}
      {step === 3 && <><h1 className="text-3xl font-bold">Mục tiêu và cách học</h1>
        <fieldset><legend className="mb-2 font-bold">Mục tiêu chính</legend><div className="flex flex-wrap gap-2">{GOALS.map(([k, v]) => <button key={k} aria-pressed={s.goal === k} className="opt !min-h-12 !py-2" onClick={() => setS({ ...s, goal: k })}>{v}</button>)}</div></fieldset>
        <fieldset><legend className="mb-2 font-bold">Phong cách học yêu thích</legend><div className="flex flex-wrap gap-2">{STYLES.map(([k, v]) => <button key={k} aria-pressed={s.style === k} className="opt !min-h-12 !py-2" onClick={() => setS({ ...s, style: k })}>{v}</button>)}</div></fieldset>
        <div className="grid gap-4 sm:grid-cols-2"><label className="font-semibold">Giọng đọc<select className="field mt-1" value={s.accent} onChange={(e) => setS({ ...s, accent: e.target.value as any })}><option value="en-US">Giọng Mỹ</option><option value="en-GB">Giọng Anh</option></select></label><label className="font-semibold">Mức dùng tiếng Việt<select className="field mt-1" value={s.viRatio} onChange={(e) => setS({ ...s, viRatio: e.target.value as any })}><option value="high">Nhiều (mới bắt đầu)</option><option value="medium">Vừa phải</option><option value="low">Ít, muốn tắm tiếng Anh</option></select></label></div><button className="btn btn-main btn-xl" onClick={() => go(1)}>Tiếp tục</button></>}
      {step === 4 && <><h1 className="text-3xl font-bold">Thích gì, học bao lâu?</h1><div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">{Object.entries(INTEREST_LABEL).map(([k, [e, vi]]) => <button key={k} aria-pressed={s.interests.includes(k)} className="opt !grid place-items-center gap-1 !p-2 !text-center text-sm" onClick={() => toggle(k)}><Pic e={e} size={44} />{vi}</button>)}</div>
        <fieldset><legend className="mb-2 font-bold">Thời gian học mỗi ngày</legend><div className="flex flex-wrap gap-2">{(young ? [5, 10, 15] : age === "6-8" ? [5, 10, 15, 30] : [5, 10, 15, 30, 60, 90, 120]).map((m) => <button key={m} aria-pressed={s.minutes === m} className="opt !min-h-12 !py-2" onClick={() => setS({ ...s, minutes: m })}>{m} phút</button>)}</div></fieldset>
        {age !== "18+" && <Note>Micro, ghi âm và trò chuyện AI của hồ sơ trẻ đang tắt. {me?.user?.role === "guest" ? "Hãy tạo tài khoản gia đình để bật các mục này và lưu tiến độ lâu dài." : "Bật trong Khu vực phụ huynh khi bạn đồng ý."}</Note>}
        {age !== "18+" && me?.user?.role !== "guest" && <label className="card flex items-start gap-3"><input type="checkbox" className="mt-1 size-6" checked={s.ranking} onChange={(e) => setS({ ...s, ranking: e.target.checked })} /><span><b>Cho con tham gia bảng xếp hạng tuần</b><span className="block text-sm text-muted">Gia đình khác chỉ thấy biệt hiệu tự sinh, nhân vật và số xu. Đổi được trong Khu vực phụ huynh.</span></span></label>}
        {err && <Note kind="error">{err}</Note>}<button disabled={busy} className="btn btn-main btn-xl" onClick={finish}>{level === "test" ? "Làm bài kiểm tra đầu vào" : "Bắt đầu!"}</button></>}
    </div>
  );
}
export default function Onboarding() { return <ParentGate><Form /></ParentGate>; }
