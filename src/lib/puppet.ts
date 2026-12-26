/** Bộ xương 2D: bẻ cong một ảnh toàn thân theo khớp để nhân vật cử động. Tọa độ khớp tính bằng điểm ảnh của tệp trong public/art/body. */
export type P = [number, number];
export type Limb = [P, P, P];
export type Rig = {
  size: P; pelvis: P; neck: P; top: P;
  /** l, r là bên trái, bên phải của ảnh. Tay: vai, khuỷu, bàn tay. Chân: hông, gối, bàn chân. */
  arms: { l: Limb; r: Limb }; legs: { l: Limb; r: Limb };
  eyes: { at: P[]; rx: number; ry: number }; mouth?: { at: P; rx: number; ry: number };
  /** Phần đung đưa thêm: đuôi, tai, cánh. sway là góc tối đa (độ), of là xương mẹ. */
  extra?: { a: P; b: P; r: number; sway: number; speed: number; of: "head" | "torso" }[];
};
export type Move = "happy" | "surprised" | "cheer" | "thinking" | "talking" | "wave";
type M = [number, number, number, number, number, number];
type Pose = { dy: number; squash: number; torso: number; head: number; al: number; fl: number; ar: number; fr: number; ll: number; sl: number; lr: number; sr: number; blink: number; mouth: number; ex: number };

const sin = Math.sin, TAU = Math.PI * 2;
const mul = (m: M, n: M): M => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const rot = ([x, y]: P, deg: number): M => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = sin(a); return [c, s, -s, c, x - c * x + s * y, y - s * x - c * y]; };
export const apply = (m: M, [x, y]: P): P => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

/** Góc các khớp theo tâm trạng và thời gian (giây). al, ar: độ cao cánh tay so với phương ngang, dương là giơ lên. fl, fr: gập khuỷu lên. */
export function pose(move: Move, t: number): Pose {
  const w = sin((t * TAU) / 3), k = t % 3.7;
  const p: Pose = { dy: 0, squash: 1 + w * 0.008, torso: w * 1.4, head: sin((t * TAU) / 3 - 0.7) * 2.6, al: -30 + w * 6, fl: 4 + sin((t * TAU) / 3 - 0.8) * 7, ar: -30 - w * 6, fr: 4 - sin((t * TAU) / 3 - 0.8) * 7, ll: 0, sl: 0, lr: 0, sr: 0, blink: k < 0.18 ? Math.max(0.08, Math.abs(k - 0.09) / 0.09) : 1, mouth: 1, ex: t };
  if (move === "cheer") {
    const c = (t % 0.95) / 0.95, up = c < 0.2 || c > 0.86 ? 0 : sin(((c - 0.2) / 0.66) * Math.PI), low = c < 0.2 ? sin((c / 0.2) * Math.PI) : 0;
    Object.assign(p, { dy: -up * 0.13, squash: 1 - low * 0.07 + up * 0.03, torso: sin(t * 3.3) * 2, head: sin(t * 6.6) * 4, al: 8 + up * 34, ar: 8 + up * 34, fl: 12 + sin(t * 13) * 12, fr: 12 - sin(t * 13) * 12, ll: up * 13, lr: up * 13, sl: -up * 22, sr: -up * 22, ex: t * 1.8 });
  } else if (move === "talking") {
    const g = 0.5 + 0.5 * sin(t * 3.1);
    Object.assign(p, { mouth: 0.35 + 0.65 * Math.abs(sin(t * 9.5) * sin(t * 4.1 + 1)), head: sin(t * 4.2) * 3, al: -30 + g * 10, fl: 8 + sin(t * 4.6) * 12, ar: -14 + g * 22, fr: 24 + sin(t * 5) * 18 });
  } else if (move === "wave") Object.assign(p, { ar: 26, fr: 30 + sin(t * 9) * 24, head: 5 + sin(t * 4.5) * 3, torso: 1.5 });
  else if (move === "thinking") Object.assign(p, { head: 8 + w * 2.5, torso: 2 + w, ar: -34, fr: 78 + sin(t * 2.4) * 6 });
  else if (move === "surprised") Object.assign(p, { dy: -0.012 * Math.abs(sin(t * 7)), al: 4, ar: 4, fl: 40 + sin(t * 8) * 4, fr: 40 - sin(t * 8) * 4, head: sin(t * 7) * 1.5 });
  return p;
}
/** Độ cao cánh tay trong ảnh gốc, để cùng một tư thế khớp với mọi ảnh. */
const lift = ([a, b]: Limb) => (Math.atan2(a[1] - b[1], Math.abs(b[0] - a[0])) * 180) / Math.PI;

const dist = (x: number, y: number, a: P, b: P) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - u * dx, y - a[1] - u * dy); };
export const STEP = 11, USE = 4;
export type Skin = { cols: number; rows: number; rest: Float32Array; uv: Float32Array; idx: Uint16Array; bone: Uint8Array; w: Float32Array };
/** Lưới tam giác và mức bám của mỗi điểm vào từng xương; chỉ tính một lần cho mỗi nhân vật. */
export function skin(r: Rig): Skin {
  const [W, H] = r.size, cols = Math.ceil(W / STEP), rows = Math.ceil(H / STEP), n = (cols + 1) * (rows + 1), S = Math.abs(r.arms.r[0][0] - r.arms.l[0][0]), hd = r.neck[1] - r.top[1];
  const mid: P = [r.neck[0], r.neck[1] - hd * 0.42];
  const bones: [P, P, number][] = [[r.pelvis, [r.neck[0], r.neck[1] + S * 0.25], S * 0.32], [[mid[0], r.neck[1] - hd * 0.18], [mid[0], r.top[1] + hd * 0.35], hd * 0.42],
    ...([r.arms.l, r.arms.r] as Limb[]).flatMap(([a, b, c]): [P, P, number][] => [[[a[0] + (b[0] - a[0]) * 0.3, a[1] + (b[1] - a[1]) * 0.3], b, S * 0.08], [b, [c[0] + (c[0] - b[0]) * 0.4, c[1] + (c[1] - b[1]) * 0.4], S * 0.1]]),
    ...([r.legs.l, r.legs.r] as Limb[]).flatMap(([a, b, c]): [P, P, number][] => [[[a[0] + (b[0] - a[0]) * 0.45, a[1] + (b[1] - a[1]) * 0.45], b, S * 0.08], [b, c, S * 0.1]]),
    ...(r.extra ?? []).map((e): [P, P, number] => [[e.a[0] + (e.b[0] - e.a[0]) * 0.3, e.a[1] + (e.b[1] - e.a[1]) * 0.3], e.b, e.r])];
  const rest = new Float32Array(n * 2), uv = new Float32Array(n * 2), bone = new Uint8Array(n * USE), w = new Float32Array(n * USE), idx = new Uint16Array(cols * rows * 6);
  for (let j = 0, v = 0; j <= rows; j++) for (let i = 0; i <= cols; i++, v++) {
    const x = Math.min(W, i * STEP), y = Math.min(H, j * STEP); rest.set([x, y], v * 2); uv.set([x / W, y / H], v * 2);
    const near = bones.map(([a, b, rad], k) => [k, 1 / (Math.max(0, dist(x, y, a, b) - rad) + S * 0.035) ** 3.2]).sort((a, b) => b[1] - a[1]).slice(0, USE), sum = near.reduce((a, b) => a + b[1], 0);
    near.forEach(([k, q], m) => { bone[v * USE + m] = k; w[v * USE + m] = q / sum; });
  }
  for (let j = 0, q = 0; j < rows; j++) for (let i = 0; i < cols; i++, q += 6) { const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1; idx.set([a, b, c, b, c + 1, c], q); }
  return { cols, rows, rest, uv, idx, bone, w };
}

/** Ma trận của từng xương ở một tư thế: thân, đầu, tay trái (2), tay phải (2), chân trái (2), chân phải (2), rồi phần thêm. */
export function bonesAt(r: Rig, p: Pose): M[] {
  const H = r.size[1], ground = Math.max(r.legs.l[2][1], r.legs.r[2][1]);
  const root: M = [2 - p.squash, 0, 0, p.squash, r.pelvis[0] * (p.squash - 1), ground * (1 - p.squash) + p.dy * H];
  const torso = mul(root, rot(r.pelvis, p.torso)), head = mul(torso, rot(r.neck, p.head));
  const limb = (from: M, l: Limb, a: number, b: number): [M, M] => { const m = mul(from, rot(l[0], a)); return [m, mul(m, rot(l[1], b))]; };
  return [torso, head, ...limb(torso, r.arms.l, p.al - lift(r.arms.l), p.fl), ...limb(torso, r.arms.r, lift(r.arms.r) - p.ar, -p.fr), ...limb(root, r.legs.l, p.ll, p.sl), ...limb(root, r.legs.r, -p.lr, -p.sr),
    ...(r.extra ?? []).map((e) => mul(e.of === "head" ? head : torso, rot(e.a, sin(p.ex * e.speed) * e.sway)))];
}

/** Vị trí mới của mọi điểm lưới, kể cả chớp mắt và mấp máy miệng. */
export function deform(r: Rig, s: Skin, p: Pose, bones: M[], out: Float32Array) {
  const spots = [...(p.blink < 1 ? r.eyes.at.map((at) => ({ at, rx: r.eyes.rx, ry: r.eyes.ry, k: p.blink })) : []), ...(r.mouth && p.mouth < 1 ? [{ ...r.mouth, k: p.mouth }] : [])];
  for (let v = 0; v < s.rest.length / 2; v++) {
    const x = s.rest[v * 2]; let y = s.rest[v * 2 + 1];
    for (const e of spots) { const d = Math.hypot((x - e.at[0]) / e.rx, (y - e.at[1]) / e.ry); if (d < 1.4) y = e.at[1] + (y - e.at[1]) * (1 - (1 - e.k) * Math.min(1, (1.4 - d) / 0.35)); }
    let X = 0, Y = 0;
    for (let m = 0; m < USE; m++) { const b = bones[s.bone[v * USE + m]], q = s.w[v * USE + m]; X += q * (b[0] * x + b[2] * y + b[4]); Y += q * (b[1] * x + b[3] * y + b[5]); }
    out[v * 2] = X; out[v * 2 + 1] = Y;
  }
}
