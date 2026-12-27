import { ITEM_PHOTOS, PHOTOS } from "@/content/photos";
import { TODDLER_PHOTOS } from "@/content/photos-be";

export const metadata = { title: "Nguồn ảnh và giấy phép" };
const LICENSE: Record<string, string> = { "Unsplash": "https://unsplash.com/license", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" };
const A = "underline";
export default function Credits() {
  const list = [...Object.entries(PHOTOS), ...Object.entries(TODDLER_PHOTOS), ...Object.entries(ITEM_PHOTOS).filter(([, p]) => p[0].startsWith("x-")).map(([, p]) => [p[0].slice(2), p] as const)].sort(([a], [b]) => a.localeCompare(b));
  return <main className="mx-auto max-w-4xl space-y-5 px-4 py-8">
    <h1 className="text-3xl font-bold">Nguồn ảnh và giấy phép</h1>
    <p>Nhân vật đồng hành được vẽ bằng AI, không phải người thật. Trang phục, ngôi nhà mơ ước và khung cảnh do Bé Học Tốt tự dựng 3D, dùng mô hình đồ vật và chất liệu của <a className={A} href="https://polyhaven.com">Poly Haven</a> (CC0). Biểu tượng 3D: <a className={A} href="https://github.com/microsoft/fluentui-emoji">Fluent Emoji</a> © Microsoft (MIT). Một số biểu tượng dự phòng: <a className={A} href="https://github.com/jdecked/twemoji">Twemoji</a> (CC BY 4.0).</p>
    <p>Giọng đọc tiếng Việt thu sẵn ở phần Bé 2–3 tuổi do máy tạo bằng <a className={A} href="https://huggingface.co/rhasspy/piper-voices/tree/main/vi/vi_VN/vais1000">Piper, giọng vais1000</a>, từ bộ dữ liệu <a className={A} href="https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus">VAIS-1000</a> (<a className={A} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</p>
    <p>{list.length} ảnh minh họa từ vựng và đồ sưu tập có nguồn dưới đây: phần lớn là ảnh chụp thật, một số do AI tạo và được ghi rõ. Ảnh đã được cắt vuông và thu nhỏ. Người trong ảnh không liên quan tới website.</p>
    <ul className="grid gap-2 sm:grid-cols-2">{list.map(([word, [file, by, url, license]]) => <li key={file} className="card flex items-center gap-3 !p-2"><img src={`/photo/${file}.webp`} alt="" loading="lazy" width={52} height={52} className="rounded-lg" />
      <span className="min-w-0 text-sm"><b>{word}</b><br />{license === "AI" ? (by === "Gemini" ? "Ảnh do AI (Gemini) tạo" : "Hình vẽ do AI tạo") : <><a className={`${A} break-words`} href={url}>{by || "Tác giả trên trang gốc"}</a> · <a className={A} href={LICENSE[license]}>{license}</a></>}</span></li>)}</ul>
  </main>;
}
