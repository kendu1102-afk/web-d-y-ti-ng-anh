"use client";
/** Biểu đồ cột phút học theo ngày, một màu, có bảng ẩn cho trình đọc màn hình. */
export function WeekChart({ days, today, n, goal }: { days: { day: string; seconds: number }[]; today: string; n: number; goal?: number }) {
  const list = Array.from({ length: n }, (_, i) => { const d = new Date(new Date(today).getTime() - (n - 1 - i) * 864e5).toISOString().slice(0, 10); return { d, m: Math.round((days.find((x) => x.day === d)?.seconds ?? 0) / 60) }; });
  const max = Math.max(goal ?? 0, 5, ...list.map((x) => x.m)), W = 560, H = 150, bw = W / n;
  return (
    <figure><svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full" aria-hidden>
      {goal ? <><line x1="0" x2={W} y1={H - (goal / max) * (H - 18)} y2={H - (goal / max) * (H - 18)} stroke="var(--muted)" strokeDasharray="4 5" opacity=".6" /><text x={W} y={H - (goal / max) * (H - 18) - 5} textAnchor="end" fontSize="12" fill="var(--muted)">mục tiêu {goal} phút</text></> : null}
      {list.map((x, i) => { const h = (x.m / max) * (H - 18); return <g key={x.d}><title>{`${x.d}: ${x.m} phút`}</title><rect x={i * bw} y="0" width={bw} height={H} fill="transparent" />{x.m > 0 && <rect x={i * bw + bw * 0.18} y={H - h} width={bw * 0.64} height={h} rx="4" fill="var(--teal)" />}{(n <= 7 || i % 2 === n % 2 - 1 || i === n - 1) && <text x={i * bw + bw / 2} y={H + 17} fontSize="12" textAnchor="middle" fill="var(--muted)">{x.d.slice(8)}/{x.d.slice(5, 7)}</text>}</g>; })}
      <line x1="0" x2={W} y1={H} y2={H} stroke="var(--line)" /></svg>
      <figcaption className="sr-only">{list.map((x) => `${x.d}: ${x.m} phút`).join("; ")}</figcaption></figure>
  );
}
