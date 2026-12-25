// Chép hình vào public/emoji để web tự phục vụ, không gọi CDN ngoài.
// .webp: Fluent Emoji 3D của Microsoft (MIT). .svg: Twemoji (CC-BY 4.0), dự phòng khi thiếu hình 3D.
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
const flat = "node_modules/@twemoji/svg", d3 = "node_modules/@lobehub/fluent-emoji-3d/assets";
mkdirSync("public/emoji", { recursive: true });
if (existsSync(flat)) cpSync(flat, "public/emoji", { recursive: true, filter: (p) => !p.endsWith(".json") && !p.endsWith(".md") });
if (existsSync(d3) && existsSync(flat)) {
  const bare = (f) => f.replace(/\.\w+$/, "").split("-").filter((x) => x !== "fe0f").join("-");
  const names = new Map(readdirSync(flat).filter((f) => f.endsWith(".svg")).map((f) => [bare(f), f.slice(0, -4)]));
  for (const f of readdirSync(d3)) copyFileSync(`${d3}/${f}`, `public/emoji/${names.get(bare(f)) ?? bare(f)}.webp`);
}
