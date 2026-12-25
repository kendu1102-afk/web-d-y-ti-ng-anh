/** Spaced repetition kiểu Leitner: đúng thì giãn cách xa hơn, sai thì ôn lại ngay. */
export const INTERVALS = [0, 1, 3, 7, 16, 35];
export function nextReview(box: number, correct: boolean, today = new Date()) {
  const b = correct ? Math.min(box + 1, INTERVALS.length - 1) : 0;
  const due = new Date(today.getTime() + INTERVALS[b] * 86400000);
  return { box: b, due: due.toISOString().slice(0, 10) };
}
export const starsFor = (correct: number, total: number) =>
  total === 0 ? 1 : correct / total >= 0.9 ? 3 : correct / total >= 0.6 ? 2 : 1;
