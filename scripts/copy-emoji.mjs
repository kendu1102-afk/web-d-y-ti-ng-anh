// Sao chép bộ hình Twemoji (CC-BY 4.0) vào public/emoji để web tự phục vụ, không gọi CDN ngoài.
import { cpSync, existsSync, mkdirSync } from "node:fs";
const src = "node_modules/@twemoji/svg";
if (existsSync(src)) {
  mkdirSync("public/emoji", { recursive: true });
  cpSync(src, "public/emoji", { recursive: true, filter: (p) => !p.endsWith(".json") && !p.endsWith(".md") });
}
