// Quay cảnh nhân vật của website thành video WebM (cần ffmpeg).
// Dùng: chạy website (npm run dev) rồi: node scripts/render-videos.mjs [http://localhost:3000]
import { createRequire } from "node:module";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();
await Promise.all(["how-are-you", "action-time"].map(async (id) => {
  const dir = mkdtempSync(join(tmpdir(), "vta-"));
  const t0 = Date.now();
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, recordVideo: { dir, size: { width: 960, height: 540 } } });
  const page = await ctx.newPage();
  await page.goto(`${base}/render/${id}`);
  await page.waitForFunction(() => window.__started);
  const offset = (Date.now() - t0) / 1000;
  await page.waitForTimeout(16500);
  const video = page.video();
  await ctx.close();
  // Cắt phần chờ tải trang để phụ đề khớp hình, nén lại VP9
  await promisify(execFile)("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.max(0, offset - 0.15)), "-i", await video.path(), "-t", "16", "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", "-an", `public/videos/${id}.webm`]);
  console.log("xong", id, offset.toFixed(2) + "s");
}));
await browser.close();
