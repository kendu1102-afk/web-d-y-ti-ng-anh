"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useApp } from "@/lib/client";
import type { Level } from "@/lib/types";
import { PLACEMENT } from "@/content/extra";
import { LEVEL_INFO } from "@/content/levels";
import { Runner } from "@/components/runner";
import { Guide, Page, VoiceNotice } from "@/components/ui";
export default function Placement() {
  const { save, record, t, young, kid } = useApp(); const router = useRouter(); const [b, setB] = useState(-1); const [out, setOut] = useState<Level | null>(null); const tot = useRef({ c: 0, n: 0 }); const bands = young ? PLACEMENT.slice(0, 1) : PLACEMENT;
  const finish = async (lv: Level) => { setOut(lv); await save({}, { level: lv }); record({ result: { kind: "placement", ref: lv, skill: "grammar", correct: tot.current.c, total: tot.current.n } }); };
  const info = LEVEL_INFO.find((l) => l.code === out);
  return <Page title={t("Tìm điểm bắt đầu", "Find your starting point")}><VoiceNotice />{info ? <div className="space-y-4"><Guide mood="cheer">{kid ? t("Mình biết con sẽ bắt đầu ở đâu rồi!", "I know where you'll start!") : <>Bạn nên bắt đầu từ <b>{info.name} - {info.title}</b>.</>}</Guide>{!young && <p className="text-muted">Đây là ước lượng nhanh từ {tot.current.n} câu, chưa đo nói và viết. Bạn có thể đổi cấp độ trong Cài đặt bất cứ lúc nào.</p>}<button className="btn btn-main btn-xl" onClick={() => router.push("/hoc")}>{t("Vào học", "Start learning")}</button></div>
    : b < 0 ? <div className="space-y-4"><Guide>{t("Chúng mình chơi vài câu nhé. Không biết thì đoán cũng được, và dừng lúc nào cũng được!", "Let's try a few questions. Guessing is fine!")}</Guide><div className="flex flex-wrap gap-3"><button className="btn btn-main btn-xl" onClick={() => setB(0)}>{t("Bắt đầu", "Start")}</button><button className="btn btn-soft btn-xl" onClick={() => finish("pre-a1")}>{t("Bỏ qua, học từ số 0", "Skip, start from zero")}</button></div></div>
    : <><Runner key={b} retry={false} items={bands[b].items} onDone={(r) => { tot.current.c += r.correct; tot.current.n += r.total; if (r.correct === 0) finish(bands[b].level as Level); else if (b + 1 < bands.length) { if (r.correct < r.total && b > 0) finish(bands[b].level as Level); else setB(b + 1); } else finish(young ? "pre-a1" : r.correct === r.total ? "c2" : (bands[b].level as Level)); }} /><button className="font-semibold text-teal" onClick={() => finish(bands[Math.max(0, b)].level as Level)}>{t("Dừng ở đây", "Stop here")}</button></>}</Page>;
}
