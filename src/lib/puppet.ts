/** Bộ xương 2D: bẻ cong một ảnh toàn thân theo khớp để nhân vật cử động. Tọa độ khớp tính bằng điểm ảnh của tệp trong public/art/body. */
export type P = [number, number];
export type Limb = [P, P, P];
export type Rig = {
  size: P; pelvis: P; neck: P; top: P;
  /** l, r là bên trái, bên phải của ảnh. Tay: vai, khuỷu, bàn tay. Chân: hông, gối, bàn chân. */
  arms: { l: Limb; r: Limb }; legs: { l: Limb; r: Limb };
  eyes: { at: P[]; rx: number; ry: number }; mouth?: { at: P; rx: number; ry: number };
  /** Nửa bề ngang thân ở ngực và nửa bề dày cánh tay, ống chân, để may quần áo vừa người. */
  body: { half: number; arm: number; leg?: number };
  /** Váy liền của nhân vật: nửa bề ngang và độ cao gấu váy; váy mới phải trùm kín váy này. */
  skirt?: { half: number; y: number };
  /** Bề ngang má, tai hay tóc: đoạn thẳng và nửa bề dày, giữ cho mặt không bị tay kéo theo. */
  jaw?: [P, P, number][];
  /** Tay là lớp ảnh riêng <tên>-arms.webp nằm trên thân (dùng cho nhân vật tóc dài). */
  split?: boolean;
  /** Có bản <tên>-bare.webp bỏ tay áo và cổ áo, dùng khi mặc áo khác để áo thun bên trong không lộ ra. */
  bare?: boolean;
  /** Tay và áo nằm trước đầu, cho nhân vật đội nón rộng. */
  front?: boolean;
  /** Vách ngăn: đường gấp khúc đi giữa hai phần nằm sát nhau (má và tay, tay và váy) để chúng không kéo nhau. */
  walls?: P[][];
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

const foot = (x: number, y: number, a: P, b: P): P => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return [a[0] + u * dx, a[1] + u * dy]; };
const dist = (x: number, y: number, a: P, b: P) => { const f = foot(x, y, a, b); return Math.hypot(x - f[0], y - f[1]); };
const turn = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const cross = (a: P, b: P, c: P, d: P) => turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;
export const STEP = 8, USE = 4;
export type Skin = { cols: number; rows: number; rest: Float32Array; uv: Float32Array; idx: Uint16Array; bone: Uint8Array; w: Float32Array };
/** Hàm tính mức bám của một điểm (tọa độ ảnh nhân vật) vào từng xương, giữ 4 xương gần nhất. */
function grip(r: Rig) {
  const S = Math.abs(r.arms.r[0][0] - r.arms.l[0][0]), hd = r.neck[1] - r.top[1], mid: P = [r.neck[0], r.neck[1] - hd * 0.42];
  const bones: [P, P, number][] = [[r.pelvis, [r.neck[0], r.neck[1] + S * 0.25], S * 0.32], [[mid[0], r.neck[1] - hd * 0.18], [mid[0], r.top[1] + hd * 0.35], hd * 0.42],
    ...([r.arms.l, r.arms.r] as Limb[]).flatMap(([a, b, c]): [P, P, number][] => [[[a[0] + (b[0] - a[0]) * 0.3, a[1] + (b[1] - a[1]) * 0.3], b, S * 0.08], [b, [c[0] + (c[0] - b[0]) * 0.4, c[1] + (c[1] - b[1]) * 0.4], S * 0.1]]),
    ...([r.legs.l, r.legs.r] as Limb[]).flatMap(([a, b, c]): [P, P, number][] => [[[a[0] + (b[0] - a[0]) * 0.45, a[1] + (b[1] - a[1]) * 0.45], b, S * 0.08], [b, c, S * 0.1]]),
    ...(r.extra ?? []).map((e): [P, P, number] => [[e.a[0] + (e.b[0] - e.a[0]) * 0.3, e.a[1] + (e.b[1] - e.a[1]) * 0.3], e.b, e.r])];
  const cut = (r.walls ?? []).flatMap((w) => w.slice(1).map((b, i): [P, P] => [w[i], b]));
  const far = (x: number, y: number, k: number) => Math.min(...[bones[k], ...(k === 1 ? (r.jaw ?? []) : [])].map(([a, b, rad]) => Math.max(0, dist(x, y, a, b) - rad) + (cut.some(([p, q]) => cross([x, y], foot(x, y, a, b), p, q)) ? S * 0.6 : 0)));
  return (x: number, y: number, skip: number[] = []) => { const near = bones.map((_, k): [number, number] => [k, skip.includes(k) ? 0 : 1 / (far(x, y, k) + S * 0.035) ** 3.2]).sort((a, b) => b[1] - a[1]).slice(0, USE), sum = near.reduce((a, b) => a + b[1], 0); return near.map(([k, q]): [number, number] => [k, q / sum]); };
}
const mix = (a: number, b: number, u: number) => a + (b - a) * u, clamp = (u: number) => Math.max(0, Math.min(1, u));
const ARMS = [2, 3, 4, 5];
type Grip = [number, number][];
/** Lưới tam giác phủ một ảnh; place đặt mỗi điểm ảnh lên người nhân vật và cho biết nó bám xương nào. */
function mesh([W, H]: P, place: (x: number, y: number) => { at: P; hold: Grip }): Skin {
  const cols = Math.ceil(W / STEP), rows = Math.ceil(H / STEP), n = (cols + 1) * (rows + 1);
  const rest = new Float32Array(n * 2), uv = new Float32Array(n * 2), bone = new Uint8Array(n * USE), w = new Float32Array(n * USE), idx = new Uint16Array(cols * rows * 6);
  for (let j = 0, v = 0; j <= rows; j++) for (let i = 0; i <= cols; i++, v++) {
    const x = Math.min(W, i * STEP), y = Math.min(H, j * STEP), { at, hold } = place(x, y);
    rest.set(at, v * 2); uv.set([x / W, y / H], v * 2); hold.forEach(([k, q], m) => { bone[v * USE + m] = k; w[v * USE + m] = q; });
  }
  for (let j = 0, q = 0; j < rows; j++) for (let i = 0; i < cols; i++, q += 6) { const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1; idx.set([a, b, c, b, c + 1, c], q); }
  return { cols, rows, rest, uv, idx, bone, w };
}
/** Lưới của nhân vật; chỉ tính một lần cho mỗi nhân vật. */
export function skin(r: Rig, tuck = false): Skin {
  const hold = grip(r), k = tuck ? r.skirt : undefined;
  return mesh(r.size, (x, y) => {
    const h = hold(x, y, r.split ? ARMS : []), arm = h.reduce((q, [b, w]) => q + (ARMS.includes(b) ? w : 0), 0);
    // tuck: đang mặc váy khác thì váy liền của nhân vật thu gọn vào trong để không lộ ra hai bên.
    const u = k && arm < 0.4 && y < k.y + 6 ? clamp((y - r.pelvis[1] + 20) / 50) : 0;
    return { at: [r.pelvis[0] + (x - r.pelvis[0]) * (1 - 0.45 * u), y], hold: h };
  });
}
/** Lưới của lớp tay: mỗi bên chỉ bám xương của tay bên đó. */
export function armSkin(r: Rig): Skin { const hold = grip(r), rest = [0, 1, 6, 7, 8, 9, ...(r.extra ?? []).map((_, k) => 10 + k)]; return mesh(r.size, (x, y) => ({ at: [x, y], hold: hold(x, y, [...rest, ...(x < r.neck[0] ? [4, 5] : [2, 3])]) })); }
/** Mốc may đo của một bộ quần áo, tính bằng điểm ảnh của public/art/cloth. Ảnh chụp thẳng, hai tay áo dang ngang. */
export type Cloth = {
  size: P; neck: P;
  /** Nách áo và miệng tay áo bên trái ảnh; bên phải lấy đối xứng. */
  arm: P; cuff: P;
  /** Nửa bề dày tay áo, nửa bề ngang thân áo ở ngực, chỗ thắt lưng, gấu áo. */
  thick: number; half: number; waist: number; hem: number;
  /** Tay áo dài tới đâu (1 là cổ tay); gấu áo tới đâu (0 là hông, 1 là bàn chân). */
  reach: number; drop: number;
  /** Nửa bề ngang gấu, chỉ khai cho váy và áo dài quá đùi. */
  flare?: number;
};
/** Nối các mảnh vải thành một lưới, mảnh sau đè lên mảnh trước; bỏ các điểm không dùng. */
function sew(parts: { s: Skin; keep: (x: number, y: number) => boolean }[], [W, H]: P): Skin {
  const rest: number[] = [], uv: number[] = [], bone: number[] = [], w: number[] = [], idx: number[] = [];
  for (const { s, keep } of parts) {
    const to = new Map<number, number>();
    for (let t = 0; t < s.idx.length; t += 3) {
      const tri = [s.idx[t], s.idx[t + 1], s.idx[t + 2]]; if (!tri.every((v) => keep(s.uv[v * 2] * W, s.uv[v * 2 + 1] * H))) continue;
      for (const v of tri) { let n = to.get(v); if (n === undefined) { n = rest.length / 2; to.set(v, n); rest.push(s.rest[v * 2], s.rest[v * 2 + 1]); uv.push(s.uv[v * 2], s.uv[v * 2 + 1]); for (let m = 0; m < USE; m++) { bone.push(s.bone[v * USE + m]); w.push(s.w[v * USE + m]); } } idx.push(n); }
    }
  }
  return { ...parts[0].s, rest: new Float32Array(rest), uv: new Float32Array(uv), bone: new Uint8Array(bone), w: new Float32Array(w), idx: new Uint16Array(idx) };
}
/** May áo vào người: thân áo bám thân; tay áo là mảnh riêng luồn dưới thân áo, bám cánh tay và gập cùng khuỷu. */
export function tailor(r: Rig, c: Cloth): Skin {
  const hold = grip(r), wide = (r.body.half * 1.12) / c.half, feet = Math.max(r.legs.l[2][1], r.legs.r[2][1]), own = c.flare ? r.skirt : undefined, end = Math.max(r.pelvis[1] + (feet - r.pelvis[1]) * c.drop, own ? own.y + 6 : 0), top = r.neck[1] - 2, belt = mix(r.neck[1], r.pelvis[1], 0.78), hemHalf = (c.flare ?? c.half) * wide,
    // Gấu váy không hẹp hơn váy sẵn có, cũng không xòe quá chiều dài của váy ở nhân vật lùn mập.
    loose = c.flare ? Math.max(Math.min(hemHalf, Math.max((end - belt) * 1.12, r.body.half * 1.3)), own ? own.half * 1.08 : 0) / hemHalf : 1;
  const extra = (r.extra ?? []).map((_, k) => 10 + k), legs = [6, 7, 8, 9], arm0 = Math.abs(c.arm[0] - c.neck[0]), arm1 = Math.abs(c.cuff[0] - c.neck[0]), out = (x: number) => Math.abs(x - c.neck[0]);
  const onBody = (x: number, y: number): P => { const ty = y < c.waist ? mix(top, belt, (y - c.neck[1]) / (c.waist - c.neck[1])) : mix(belt, end, (y - c.waist) / Math.max(1, c.hem - c.waist)); return [mix(r.neck[0], r.pelvis[0], clamp((ty - top) / (r.pelvis[1] - top))) + (x - c.neck[0]) * wide * mix(1, loose, Math.sqrt(clamp((y - c.waist) / Math.max(1, c.hem - c.waist)))), ty]; };
  const onArm = (x: number, y: number): P => {
    const [a, b, h] = r.arms[x < c.neck[0] ? "l" : "r"], sg = x < c.neck[0] ? -1 : 1, u = (out(x) - arm0) / Math.max(1, arm1 - arm0), L1 = Math.hypot(b[0] - a[0], b[1] - a[1]), L2 = Math.hypot(h[0] - b[0], h[1] - b[1]), far = c.reach * (L1 + L2) * 0.92, d = u >= 0 ? u * far : -Math.max(-u * far, ((arm0 - out(x)) / (arm0 * 0.28)) * (Math.abs(a[0] - onBody(c.neck[0] + sg * arm0 * 0.72, c.arm[1])[0]) + 4)), [p, q, len, from]: [P, P, number, number] = d < L1 ? [a, b, L1, 0] : [b, h, L2, L1];
    const dx = (q[0] - p[0]) / len, dy = (q[1] - p[1]) / len, off = ((y - mix(c.arm[1], c.cuff[1], clamp(u))) / c.thick) * r.body.arm * 1.25;
    return [p[0] + dx * (d - from) - dy * off * sg, p[1] + dy * (d - from) + dx * off * sg];
  };
  const sleeve = mesh(c.size, (x, y) => { const at = onArm(x, y); return { at, hold: hold(at[0], at[1], [0, 1, ...legs, ...extra, ...(x < c.neck[0] ? [4, 5] : [2, 3])]) }; });
  // Vai áo xuôi theo cánh tay ở nửa trên, còn nách áo và sườn áo giữ nguyên theo thân.
  const trunk = mesh(c.size, (x, y) => {
    const e = clamp((out(x) - arm0 * 0.62) / (arm0 * 0.5)), k = e * e * (3 - 2 * e) * clamp((c.arm[1] + c.thick * 0.25 - y) / (c.thick * 0.9)) * 0.85, b = onBody(x, y), a = onArm(x, y), at: P = [mix(b[0], a[0], k), mix(b[1], a[1], k)];
    const h = hold(at[0], at[1], [1, ...ARMS, ...extra]); if (k < 0.02) return { at, hold: h };
    const g = hold(at[0], at[1], [0, 1, ...legs, ...extra]).slice(0, 1).map(([m]): [number, number] => [m, k]); return { at, hold: [...h.slice(0, USE - 1).map(([m, q]): [number, number] => [m, q * (1 - k)]), ...g] };
  });
  return sew([{ s: sleeve, keep: (x, y) => out(x) >= arm0 * 0.72 && y < mix(c.arm[1], c.cuff[1], clamp((out(x) - arm0) / Math.max(1, arm1 - arm0))) + c.thick * (1.1 + 1.1 * clamp((out(x) - arm0) / Math.max(1, arm1 - arm0))) && (out(x) > arm0 * 1.05 || y < c.arm[1] + c.thick * (0.98 - ((arm0 * 1.05 - out(x)) / arm0) * 0.8)) }, { s: trunk, keep: (x, y) => out(x) <= arm0 * 1.04 || (out(x) < 1.25 * Math.max(c.half, c.flare ?? 0) && y > c.waist - (c.waist - c.arm[1] - c.thick) * 0.6) }], c.size);
}

/** Khớp của ảnh gốc mà một món đồ được tách ra. */
export type Source = Pick<Rig, "size" | "neck" | "pelvis" | "top" | "arms" | "legs" | "body"> & { /** Đường từ nách trái đi ra ngoài: phía trên là tay áo, phía dưới là thân áo hay váy. */ pit: P[] };
const LEGS = [6, 7, 8, 9], NO_HEAD = [1], thin = (r: Pick<Rig, "body">) => r.body.leg ?? r.body.half * 0.36;
/** Đưa một điểm từ khúc xương a-b sang khúc xương p-q, giữ khoảng cách ngang nhân với wide. */
const carry = ([x, y]: P, a: P, b: P, p: P, q: P, wide: number, tail = 1): P => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), M = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, vx = (q[0] - p[0]) / M, vy = (q[1] - p[1]) / M;
  const d = (x - a[0]) * ux + (y - a[1]) * uy, o = (y - a[1]) * ux - (x - a[0]) * uy, e = d > L ? M + (d - L) * tail : (d * M) / L; return [p[0] + vx * e - vy * o * wide, p[1] + vy * e + vx * o * wide];
};
/** Vị trí dọc theo chân: hông 0, gối 1, bàn chân 2. */
const along = ([a, b, c]: Limb, y: number) => (y < b[1] ? (y - a[1]) / (b[1] - a[1]) : 1 + (y - b[1]) / (c[1] - b[1]));
/** Mặc món đồ tách từ ảnh gốc của nhân vật khác: mỗi điểm vải đi theo đúng xương của nó sang người mới. */
export function refit(r: Rig, s: Source, kind: "top" | "legs" | "feet", from: P, size: P): Skin {
  const near = grip(s as unknown as Rig), hold = grip(r), feet = (q: Pick<Rig, "legs">) => Math.max(q.legs.l[2][1], q.legs.r[2][1]), sx = (r.body.half / s.body.half) * (kind === "legs" ? 1.04 : 1.08), low = sx > 1.15 ? 1.15 + (sx - 1.15) * 0.4 : sx, sa = (r.body.arm / s.body.arm) * 1.14, sl = (thin(r) / thin(s)) * 1.12, more = (r.extra ?? []).map((_, k) => 10 + k);
  const trunk = ([x, y]: P): P => {
    const u = (y - s.neck[1]) / (s.pelvis[1] - s.neck[1]), c = mix(s.neck[0], s.pelvis[0], clamp(u)), wide = kind === "top" ? mix(sx, low, clamp((u - 0.7) / 0.6)) : sx;
    return [mix(r.neck[0], r.pelvis[0], clamp(u)) + (x - c) * wide, u <= 1 ? mix(r.neck[1], r.pelvis[1], u) : r.pelvis[1] + ((y - s.pelvis[1]) * (feet(r) - r.pelvis[1])) / (feet(s) - s.pelvis[1])];
  };
  /** Điểm nằm phía tay áo của đường nách (bên phải lấy đối xứng). */
  const sleeve = ([x, y]: P) => { const o = Math.abs(x - s.pelvis[0]), d = s.pit.map((e): P => [Math.abs(e[0] - s.pelvis[0]), e[1]]), i = Math.max(1, d.findIndex((e) => e[0] >= o)) , j = d[d.length - 1][0] < o ? d.length - 1 : i, [m, n] = [d[j - 1], d[j]]; return y < m[1] + ((o - m[0]) * (n[1] - m[1])) / Math.max(1, n[0] - m[0]); };
  const cut = (half?: boolean) => mesh(size, (x0, y0) => {
    const at: P = [x0 + from[0], y0 + from[1]], base = trunk(at), left = half ?? at[0] < s.pelvis[0], side = left ? "l" : "r";
    if (kind === "top") {
      const h = near(at[0], at[1], [...NO_HEAD, ...LEGS]), [a, b, c] = s.arms[side], [p, q, t] = r.arms[side], of = (k: number) => h.reduce((n, [m, w]) => n + (m === k ? w : 0), 0), a1 = of(left ? 2 : 4), a2 = of(left ? 3 : 5);
      const o = Math.abs(at[0] - s.pelvis[0]) - Math.abs(s.pit[0][0] - s.pelvis[0]), out = clamp(o / s.body.arm), arms = o > 0 ? (sleeve(at) ? mix(a1 + a2, 1, out) : 0) : (a1 + a2) * clamp((s.pit[0][1] + s.body.arm * 0.6 - at[1]) / s.body.arm), k = arms / Math.max(1e-6, a1 + a2), w1 = a1 * k, w2 = a2 * k, w0 = Math.max(0, 1 - w1 - w2);
      const up = carry(at, a, b, p, q, sa), dn = carry(at, b, c, q, t, sa), to: P = [base[0] * w0 + up[0] * w1 + dn[0] * w2, base[1] * w0 + up[1] * w1 + dn[1] * w2];
      return { at: to, hold: w1 + w2 < 0.03 && at[1] > s.pelvis[1] ? hold(to[0], to[1], [...NO_HEAD, ...ARMS, ...more]) : [[0, w0], [left ? 2 : 4, w1], [left ? 3 : 5, w2]] };
    }
    const S = s.legs[side], R = r.legs[side], m = along(S, at[1]), k = clamp((m - 0.9) / 0.2), up = carry(at, S[0], S[1], R[0], R[1], sl), dn = carry(at, S[1], S[2], R[1], R[2], sl, sl), leg: P = [mix(up[0], dn[0], k), mix(up[1], dn[1], k)], u = kind === "feet" ? 1 : clamp((m + 0.1) / 0.6), e = u * u * (3 - 2 * u);
    const to: P = [mix(base[0], leg[0], e), mix(base[1], leg[1], e)]; return { at: to, hold: hold(to[0], to[1], [...NO_HEAD, ...ARMS, ...more, ...(kind === "feet" ? [0, ...(left ? [8, 9] : [6, 7])] : [])]) };
  });
  if (kind === "top") {
    // Dưới nách, tay áo và sườn áo là hai mảnh rời, không thì vải bị kéo sợi khi giơ tay.
    const m = cut(), wide = Math.abs(s.pit[0][0] - s.pelvis[0]), idx: number[] = [], kind = (v: number) => { const e: P = [m.uv[v * 2] * size[0] + from[0], m.uv[v * 2 + 1] * size[1] + from[1]]; return Math.abs(e[0] - s.pelvis[0]) <= wide ? 0 : sleeve(e) ? 1 : 2; };
    for (let t = 0; t < m.idx.length; t += 3) { const v = [m.idx[t], m.idx[t + 1], m.idx[t + 2]], n = v.map(kind); if (!(n.includes(1) && n.includes(2))) idx.push(...v); }
    return { ...m, idx: new Uint16Array(idx) };
  }
  // Hai ống là hai mảnh riêng để không dính vào nhau khi dang chân.
  const mid = s.pelvis[0] - from[0]; return sew([{ s: cut(true), keep: (x) => x <= mid + STEP / 2 }, { s: cut(false), keep: (x) => x >= mid - STEP / 2 }], size);
}
/** Bỏ đoạn chân đã có quần hoặc giày che, để quần soóc và giày sẵn có không lộ ra ngoài. */
export function hideLegs(r: Rig, s: Skin, spans: P[]): Skin {
  const off = (v: number) => { const x = s.rest[v * 2], y = s.rest[v * 2 + 1], m = along(r.legs[x < r.pelvis[0] ? "l" : "r"], y); let other = 0; for (let i = 0; i < USE; i++) { const b = s.bone[v * USE + i]; if (b > 9 || (b > 0 && b < 6)) other += s.w[v * USE + i]; } return other < 0.35 && spans.some(([a, b]) => m >= a && m <= b); };
  const idx: number[] = []; for (let t = 0; t < s.idx.length; t += 3) if (!(off(s.idx[t]) && off(s.idx[t + 1]) && off(s.idx[t + 2]))) idx.push(s.idx[t], s.idx[t + 1], s.idx[t + 2]);
  return { ...s, idx: new Uint16Array(idx) };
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
export function deform(r: Rig, s: Skin, p: Pose, bones: M[], out: Float32Array, face = true) {
  const spots = !face ? [] : [...(p.blink < 1 ? r.eyes.at.map((at) => ({ at, rx: r.eyes.rx, ry: r.eyes.ry, k: p.blink })) : []), ...(r.mouth && p.mouth < 1 ? [{ ...r.mouth, k: p.mouth }] : [])];
  for (let v = 0; v < s.rest.length / 2; v++) {
    const x = s.rest[v * 2]; let y = s.rest[v * 2 + 1];
    for (const e of spots) { const d = Math.hypot((x - e.at[0]) / e.rx, (y - e.at[1]) / e.ry); if (d < 1.4) y = e.at[1] + (y - e.at[1]) * (1 - (1 - e.k) * Math.min(1, (1.4 - d) / 0.35)); }
    let X = 0, Y = 0;
    for (let m = 0; m < USE; m++) { const b = bones[s.bone[v * USE + m]], q = s.w[v * USE + m]; X += q * (b[0] * x + b[2] * y + b[4]); Y += q * (b[1] * x + b[3] * y + b[5]); }
    out[v * 2] = X; out[v * 2 + 1] = Y;
  }
}
