/** Tên tệp Twemoji cho một emoji (bỏ FE0F trừ khi là chuỗi ghép ZWJ). */
export function emojiFile(e: string) {
  const pts = [...e].map((c) => c.codePointAt(0)!.toString(16));
  return (pts.includes("200d") ? pts : pts.filter((p) => p !== "fe0f")).join("-");
}
