import { q } from "@/lib/db";
import { HttpError, route } from "@/lib/server";

export const GET = route<{ params: Promise<{ id: string }> }>(async (req, ctx) => {
  const [m] = await q<{ mime: string; bytes: Uint8Array }>("select mime,bytes from media where id=$1", [(await ctx.params).id]);
  if (!m) throw new HttpError(404, "Không có tệp.");
  const bytes = new Uint8Array(m.bytes);
  const headers: Record<string, string> = { "Content-Type": m.mime, "Cache-Control": "public, max-age=3600", "Accept-Ranges": "bytes", "Content-Security-Policy": "sandbox" };
  const range = req.headers.get("range")?.match(/bytes=(\d+)-(\d*)/);
  if (range) {
    const start = Number(range[1]);
    const end = Math.min(range[2] ? Number(range[2]) : bytes.length - 1, bytes.length - 1);
    if (start > end) return new Response(null, { status: 416 });
    return new Response(bytes.slice(start, end + 1), { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${bytes.length}` } });
  }
  return new Response(bytes, { headers });
});
