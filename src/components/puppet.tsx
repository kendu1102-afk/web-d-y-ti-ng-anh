"use client";
import { useEffect, useRef, useState } from "react";
import { FIT, GEAR, type Sewn } from "@/content/gear";
import { CLOTHS, RIGS } from "@/content/rigs";
import { apply, armSkin, bonesAt, deform, hideLegs, pose, refit, skin, tailor, type Move, type P, type Rig, type Skin } from "@/lib/puppet";
import type { Slot } from "@/lib/rewards";
import type { Companion } from "@/lib/types";

/** Khung vẽ: rộng 4, cao 5. Nhân vật cao 74% khung để còn chỗ giơ tay, nhảy và đội mũ. */
const TALL = 0.74, FLOOR = 0.975;
type Gl = { gl: WebGLRenderingContext; canvas: HTMLCanvasElement; pos: WebGLBuffer; uv: WebGLBuffer; idx: WebGLBuffer; box: WebGLUniformLocation; off: WebGLUniformLocation; tex: Map<string, WebGLTexture> };
let shared: Gl | null | undefined;
/** Một bộ vẽ WebGL dùng chung cho mọi nhân vật trên trang (trình duyệt giới hạn số bộ vẽ). */
function engine(): Gl | null {
  if (shared !== undefined && !shared?.gl.isContextLost()) return shared;
  const canvas = document.createElement("canvas"), gl = canvas.getContext("webgl", { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return (shared = null);
  const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, make(gl.VERTEX_SHADER, "attribute vec2 p,u;uniform vec2 box,off;varying vec2 v;void main(){v=u;vec2 q=(p+off)/box*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);}"));
  gl.attachShader(pr, make(gl.FRAGMENT_SHADER, "precision mediump float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}"));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return (shared = null);
  gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const buf = (name: string) => { const b = gl.createBuffer()!, a = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); return b; };
  return (shared = { gl, canvas, pos: buf("p"), uv: buf("u"), idx: gl.createBuffer()!, box: gl.getUniformLocation(pr, "box")!, off: gl.getUniformLocation(pr, "off")!, tex: new Map() });
}
const images = new Map<string, Promise<HTMLImageElement>>();
const load = (src: string) => { let p = images.get(src); if (!p) { p = new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }); p.catch(() => images.delete(src)); images.set(src, p); } return p; };
type Layer = Skin & { out: Float32Array; src: string };
const made = new Map<string, Layer>();
const layer = (key: string, src: string, build: () => Skin): Layer => { let l = made.get(key); if (!l) { const k = build(); l = { ...k, out: new Float32Array(k.rest.length), src }; made.set(key, l); } return l; };
/** Các lớp vẽ theo thứ tự: thân, tay, quần, giày, áo, rồi đầu đè lên cổ áo. on: món đang mặc ở từng chỗ. */
function layersOf(who: Companion, on: Partial<Record<Slot, string>>): Layer[] {
  const r = RIGS[who], cloth = on.body, made = cloth ? CLOTHS[cloth] : undefined, top = cloth ? GEAR[cloth] : undefined, legs = GEAR[on.legs ?? ""], feet = GEAR[on.feet ?? ""];
  const tuck = !!(made?.flare && r.skirt), bare = (made || top) && r.bare ? "-bare" : "", spans = [legs, feet].flatMap((x) => (x?.hide ? [x.hide] : []));
  const worn = (id: string, g: Sewn) => layer(`${who}|${id}`, `/art/gear/${id}.webp`, () => refit(r, g.from, g.kind, g.box, g.size));
  const list = [layer([who, tuck, bare, spans.join("/")].join("|"), `/art/body/${who}${bare}.webp`, () => hideLegs(r, skin(r, tuck), spans))];
  if (r.split) list.push(layer(who + "-arms" + bare, `/art/body/${who}-arms${bare}.webp`, () => armSkin(r)));
  // Quần yếm mặc ngoài áo thun, nhưng nằm trong váy.
  const over = !!legs?.over && !made?.flare && !/dress/.test(cloth ?? "");
  const pants = () => { const g = worn(on.legs!, legs!); if (!feet?.hide || feet.hide[0] > 1.55) return g; const cut: P = [feet.hide[0] + 0.08, 9]; return layer(`${who}|${on.legs}|${cut[0]}`, g.src, () => hideLegs(r, g, [cut])); };
  if (legs && !over) list.push(pants()); if (feet) list.push(worn(on.feet!, feet));
  if (made) list.push(layer(`${who}|${cloth}`, `/art/cloth/${cloth}.webp`, () => tailor(r, made))); else if (top) list.push(worn(cloth!, top));
  if (legs && over) list.push(pants());
  if (list.length > 1) list.splice(r.front ? 1 : list.length, 0, layer(who + "-head", `/art/body/${who}-head.webp`, () => skin(r)));
  return list;
}

// Một vòng lặp chung, khoảng 30 hình mỗi giây, chỉ chạy khi có nhân vật trong màn hình.
const live = new Set<(t: number) => void>(); let raf = 0, last = 0;
const loop = (ms: number) => { raf = live.size ? requestAnimationFrame(loop) : 0; if (ms - last < 30) return; last = ms; live.forEach((f) => f(ms / 1000)); };
const start = (f: (t: number) => void) => { live.add(f); if (!raf) raf = requestAnimationFrame(loop); return () => { live.delete(f); }; };

export type Worn = { slot: Slot; src: string }[];
const between = (a: P, b: P, u: number): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
/** Chỗ gắn của món đồ: xương, tâm, cỡ (tính bằng điểm ảnh của nhân vật). */
function anchor(slot: Slot, src: string, r: Rig): { bone: number; at: P; size: number; turn?: number } {
  const S = r.arms.r[0][0] - r.arms.l[0][0], head = r.neck[1] - r.top[1], hatW = head * 0.94, fit = FIT[src.match(/item\/[a-z]+-(.+?)(-back)?\.webp/)?.[1] ?? ""];
  if (fit && slot === "hat") return { bone: 1, at: [r.top[0], r.top[1] + head * fit[1]], size: head * fit[0] };
  if (fit && slot === "back") return { bone: 0, at: between(r.neck, r.pelvis, fit[1]), size: S * fit[0] };
  if (fit && slot === "neck") return { bone: 0, at: [r.neck[0], r.neck[1] + S * fit[1]], size: S * fit[0] };
  if (slot === "hat") return /ribbon|flower/.test(src) ? { bone: 1, at: [r.top[0] + head * 0.3, r.top[1] + head * 0.17], size: head * 0.42 } : { bone: 1, at: [r.top[0], r.top[1] + head * (/crown|tophat/.test(src) ? -0.06 : 0.08)], size: hatW };
  if (slot === "face") { const [a, b] = r.eyes.at; return { bone: 1, at: between(a, b, 0.5), size: Math.abs(b[0] - a[0]) * 2.05 }; }
  if (slot === "back") return { bone: 0, at: between(r.neck, r.pelvis, /wings/.test(src) ? 0.2 : 0.75), size: S * (/wings/.test(src) ? 3.6 : /cape/.test(src) ? 2.5 : 2.1) };
  const [, e, h] = r.arms.l; return { bone: 3, at: /balloon|kite/.test(src) ? [h[0] - head * 0.42, h[1] - head * 0.62] : /wand|bouquet|icecream/.test(src) ? [h[0], h[1] - head * 0.2] : between(e, h, 1.15), size: head * (/balloon|kite/.test(src) ? 1.1 : 0.62), turn: 1 };
}

/** Nhân vật toàn thân cử động liên tục. Máy không có WebGL thì hiện ảnh đứng yên. */
export function Puppet({ who, move, worn }: { who: Companion; move: Move; worn: Worn }) {
  const ref = useRef<HTMLCanvasElement>(null), state = useRef({ move, since: 0, t: 0 }); const [still, setStill] = useState(false);
  const key = worn.map((x) => x.src).join("|");
  useEffect(() => { state.current.move = move; state.current.since = -1; }, [move]);
  useEffect(() => {
    const el = ref.current!, c2 = el.getContext("2d"), r = RIGS[who]; let gone = false, stop = () => {}, io: IntersectionObserver | null = null;
    const sewn = (x: Worn[number]) => ["body", "legs", "feet"].includes(x.slot), layers = layersOf(who, Object.fromEntries(worn.filter(sewn).map((x) => [x.slot, x.src.match(/item\/[a-z]+-(.+)\.webp/)?.[1]]))), items = worn.filter((x) => !sewn(x)).flatMap((x) => (x.src.includes("nonla") ? [{ slot: "hat" as Slot, src: x.src.replace(".webp", "-back.webp"), under: true }, x] : [x])) as (Worn[number] & { under?: boolean })[];
    const seed = who.length * 1.7 + who.charCodeAt(1) * 0.37;
    Promise.all([Promise.all(layers.map((l) => load(l.src))), Promise.all(items.map((x) => load(x.src)))]).then(([imgs, gear]) => {
      const e = engine(); if (gone) return; if (!e || !c2) return setStill(true);
      const k = r.size[1] / TALL, box: P = [k * 0.8, k], foot = Math.max(r.legs.l[2][1], r.legs.r[2][1]), off: P = [box[0] / 2 - (r.legs.l[2][0] + r.legs.r[2][0]) / 2, k * FLOOR - foot];
      const draw = (t: number) => {
        const w = Math.round(el.clientWidth * Math.min(2, devicePixelRatio || 1)), h = Math.round(w * 1.25); if (!w) return;
        if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
        const g = engine(); if (!g) return; const { gl } = g;
        const p = pose(state.current.move, t + seed), bones = bonesAt(r, p);
        if (g.canvas.width < w || g.canvas.height < h) { g.canvas.width = Math.max(g.canvas.width, w); g.canvas.height = Math.max(g.canvas.height, h); }
        gl.viewport(0, g.canvas.height - h, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(g.box, box[0], box[1]); gl.uniform2f(g.off, off[0], off[1]);
        layers.forEach((s, i) => {
          deform(r, s, p, bones, s.out, s.src.includes("/body/"));
          let tex = g.tex.get(s.src);
          if (!tex) { tex = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[i]); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); g.tex.set(s.src, tex); }
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.bindBuffer(gl.ARRAY_BUFFER, g.uv); gl.bufferData(gl.ARRAY_BUFFER, s.uv, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, g.pos); gl.bufferData(gl.ARRAY_BUFFER, s.out, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.idx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, s.idx, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, s.idx.length, gl.UNSIGNED_SHORT, 0);
        });
        const z = w / box[0]; c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, w, h);
        const [fx] = apply([1, 0, 0, 1, off[0], off[1]], [(r.legs.l[2][0] + r.legs.r[2][0]) / 2, 0]), sw = r.size[1] * 0.2 * (1 + p.dy * 2);
        c2.fillStyle = "rgba(20,40,50,.2)"; c2.beginPath(); c2.ellipse(fx * z, k * FLOOR * z, sw * z, sw * 0.16 * z, 0, 0, 7); c2.fill();
        const put = (slot: Slot, i: number) => { const a = anchor(slot, items[i].src, r), b = bones[a.bone], [x, y] = apply(b, a.at), im = gear[i], q = a.size * z; c2.setTransform(1, 0, 0, 1, (x + off[0]) * z, (y + off[1]) * z); if (!a.turn) c2.rotate(Math.atan2(b[1], b[0])); if (/wings/.test(items[i].src)) c2.scale(0.8 + 0.2 * Math.sin(t * 5), 1); c2.drawImage(im, -q / 2, -q / 2, q, q); c2.setTransform(1, 0, 0, 1, 0, 0); };
        items.forEach((x, i) => (x.slot === "back" || x.under) && put(x.slot, i));
        c2.drawImage(g.canvas, 0, 0, w, h, 0, 0, w, h);
        for (const slot of ["neck", "face", "hat", "hand"] as Slot[]) items.forEach((x, i) => x.slot === slot && !x.under && put(slot, i));
      };
      draw(0.9);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      io = new IntersectionObserver(([x]) => { stop(); stop = x.isIntersecting ? start(draw) : () => {}; }); io.observe(el);
    }).catch(() => !gone && setStill(true));
    return () => { gone = true; stop(); io?.disconnect(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [who, key]);
  return still ? <img src={`/art/body/${who}.webp`} alt="" draggable={false} className="mx-auto block aspect-[4/5] w-full object-contain object-bottom" /> : <canvas ref={ref} className="block aspect-[4/5] w-full" />;
}
