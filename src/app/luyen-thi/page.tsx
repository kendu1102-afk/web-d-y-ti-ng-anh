"use client";
import Link from "next/link";
import { useApp } from "@/lib/client";
import { CONVERSION } from "@/content/exams";
import { Note, Page } from "@/components/ui";
export default function Exams() {
  const { items, t } = useApp();
  return <Page title={t("Luyện thi", "Exam practice")} sub={t("Bài luyện tự biên soạn, rút gọn theo dạng câu hỏi của từng kỳ thi. Kết quả chỉ là luyện tập, không phải điểm chính thức.", "Original short practice sets. Not official scores.")}><div className="grid gap-3 md:grid-cols-2">{items("exam").map((e) => <Link key={e.id} href={`/luyen-thi/${e.id}`} className="opt !p-4"><b className="text-xl">{e.data.title}</b>{e.data.historic && <span className="chip ml-2">Đã ngừng thi</span>}<span className="block font-normal text-muted">Thang điểm: {e.data.scale}</span></Link>)}</div>
    <section className="card space-y-3"><h2 className="text-2xl font-bold">{t("Bảng tham khảo quy đổi", "Approximate comparison")}</h2><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left tabular-nums"><thead><tr>{CONVERSION.head.map((h) => <th key={h} className="border-b-2 border-line p-2">{h}</th>)}</tr></thead><tbody>{CONVERSION.rows.map((r) => <tr key={r[0]} className="border-b border-line">{r.map((c, i) => (i ? <td key={i} className="p-2">{c}</td> : <th key={i} className="p-2">{c}</th>))}</tr>)}</tbody></table></div>
      <Note><b>Chỉ mang tính gần đúng.</b> Mỗi kỳ thi đo kỹ năng khác nhau nên không có phép quy đổi chính xác. TOEIC Listening & Reading không đo nói và viết, vì vậy không dùng riêng nó để kết luận khả năng giao tiếp. Luôn kiểm tra yêu cầu của nơi nhận hồ sơ.</Note><ul className="list-disc space-y-1 pl-5 text-sm text-muted">{CONVERSION.sources.map((s) => <li key={s}>{s}</li>)}</ul></section></Page>;
}
