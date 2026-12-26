"use client";
import { QuestHere } from "@/components/house";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/client";
import { Runner } from "@/components/runner";
import { Guide, Note, Page, Speak } from "@/components/ui";
export default function GrammarPage() {
  const { items, t, record, learner } = useApp(); const list = items("grammar"); const [id, setId] = useState(list.find((g) => g.level === learner!.level)?.id ?? list[0].id); const [quiz, setQuiz] = useState(0); const [res, setRes] = useState<string>("");
  useEffect(() => { const x = new URLSearchParams(location.search).get("id"); if (x && list.some((g) => g.id === x)) setId(x); }, []); // eslint-disable-line
  const g = list.find((x) => x.id === id)!;
  return <Page title={t("Ngữ pháp", "Grammar")} sub={t("Giải thích bằng tiếng Việt, ví dụ ngắn, tập trung vào lỗi người Việt hay gặp.", "Explained in Vietnamese with typical mistakes.")}><QuestHere skills={["grammar"]} /><div className="grid gap-5 md:grid-cols-[260px_1fr]"><nav aria-label="Danh sách ngữ pháp" className="flex gap-2 overflow-x-auto pb-2 md:block md:space-y-1">{list.map((x) => <button key={x.id} aria-pressed={x.id === id} className="opt w-auto shrink-0 !min-h-11 !py-2 text-sm md:w-full" onClick={() => { setId(x.id); setQuiz(0); setRes(""); }}><span className="text-muted">{x.level.toUpperCase()}</span> {x.data.title}</button>)}</nav>
    <article className="min-w-0 space-y-4"><h2 className="text-2xl font-bold">{g.data.title}</h2><p className="text-lg">{g.data.explainVi}</p><pre className="card whitespace-pre-wrap font-sans text-lg font-semibold !bg-sunken">{g.data.form}</pre><ul className="space-y-2">{g.data.examples.map((e) => <li key={e.en} className="flex items-center gap-3"><Speak text={e.en} /><span><b>{e.en}</b><span className="block text-muted">{e.vi}</span></span></li>)}</ul><Note><b>{t("Lỗi hay gặp", "Common mistakes")}: </b>{g.data.mistakes}</Note>
      {res ? <><Guide mood="cheer">{res}</Guide><button className="btn btn-soft" onClick={() => { setRes(""); setQuiz(quiz + 1); }}>{t("Làm lại", "Again")}</button></> : quiz ? <Runner key={id + quiz} items={g.data.quiz} onDone={(r) => { setRes(`Bạn đúng ${r.correct}/${r.total} câu ngay lần đầu.`); record({ result: { kind: "test", ref: "grammar-" + id, skill: "grammar", correct: r.correct, total: r.total } }); }} /> : <button className="btn btn-main" onClick={() => setQuiz(1)}>{t("Luyện nhanh 3 câu", "Quick practice")}</button>}</article></div></Page>;
}
