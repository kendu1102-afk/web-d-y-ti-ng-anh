import type { Rig } from "@/lib/puppet";
import type { Companion } from "@/lib/types";

/** Vị trí khớp của từng nhân vật, tính bằng điểm ảnh của public/art/body/<tên>.webp. */
const hero: Rig = {
  size: [483, 620], pelvis: [242, 390], neck: [242, 238], top: [242, 12],
  arms: { l: [[185, 252], [112, 228], [50, 205]], r: [[299, 252], [372, 228], [430, 205]] },
  legs: { l: [[212, 405], [180, 505], [160, 600]], r: [[272, 405], [302, 505], [322, 600]] },
  eyes: { at: [[200, 162], [283, 162]], rx: 26, ry: 24 }, mouth: { at: [242, 206], rx: 26, ry: 20 },
  extra: [{ a: [170, 280], b: [70, 470], r: 45, sway: 4, speed: 2.2, of: "torso" }, { a: [314, 280], b: [414, 470], r: 45, sway: 4, speed: 2.4, of: "torso" }],
};
export const RIGS = { hero } as Partial<Record<Companion, Rig>> as Record<Companion, Rig>;
/** Chỉ bật nhân vật cử động khi đủ cả 12. */
export const MOVING = Object.keys(RIGS).length === 12;
