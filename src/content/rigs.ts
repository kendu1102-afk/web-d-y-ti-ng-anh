import type { Cloth, Rig } from "@/lib/puppet";
import type { Companion } from "@/lib/types";

/** Vị trí khớp của từng nhân vật, tính bằng điểm ảnh của public/art/body/<tên>.webp. */
const hero: Rig = {
  size: [483, 620], pelvis: [242, 390], neck: [242, 238], top: [242, 12],
  arms: { l: [[185, 252], [112, 228], [50, 205]], r: [[299, 252], [372, 228], [430, 205]] },
  legs: { l: [[212, 405], [180, 505], [160, 600]], r: [[272, 405], [302, 505], [322, 600]] },
  eyes: { at: [[200, 162], [283, 162]], rx: 26, ry: 24 }, mouth: { at: [242, 206], rx: 26, ry: 20 }, body: { half: 62, arm: 21 },
  extra: [{ a: [170, 280], b: [70, 470], r: 45, sway: 4, speed: 2.2, of: "torso" }, { a: [314, 280], b: [414, 470], r: 45, sway: 4, speed: 2.4, of: "torso" }],
};
const fox: Rig = {
  size: [443, 620], pelvis: [210, 460], neck: [212, 268], top: [215, 68],
  arms: { l: [[148, 305], [98, 270], [55, 238]], r: [[278, 305], [328, 270], [388, 238]] },
  legs: { l: [[170, 490], [158, 545], [152, 600]], r: [[255, 490], [268, 545], [290, 600]] },
  eyes: { at: [[161, 183], [260, 183]], rx: 28, ry: 27 }, mouth: { at: [212, 232], rx: 28, ry: 20 }, body: { half: 78, arm: 24 }, jaw: [[[105, 200], [315, 200], 32]],
  walls: [[[72, 170], [77, 222], [90, 239], [137, 266]], [[356, 170], [349, 222], [334, 239], [286, 264]]],
  extra: [{ a: [300, 490], b: [400, 440], r: 45, sway: 9, speed: 3, of: "torso" }, { a: [135, 105], b: [95, 25], r: 18, sway: 3, speed: 1.7, of: "head" }, { a: [285, 105], b: [330, 25], r: 18, sway: 3, speed: 2.1, of: "head" }],
};
const princess: Rig = {
size: [346, 620], pelvis: [172, 285], neck: [172, 160], top: [172, 30],
  arms: { l: [[118, 195], [85, 250], [45, 292]], r: [[226, 195], [262, 250], [302, 292]] },
  legs: { l: [[150, 500], [148, 545], [147, 600]], r: [[195, 500], [196, 545], [197, 600]] },
  eyes: { at: [[147, 109], [196, 109]], rx: 17, ry: 14 }, mouth: { at: [171, 139], rx: 17, ry: 12 }, body: { half: 40, arm: 13 }, skirt: { half: 126, y: 508 },
  split: true,
  extra: [{ a: [172, 290], b: [110, 480], r: 55, sway: 2, speed: 2, of: "torso" }, { a: [172, 290], b: [236, 480], r: 55, sway: 2, speed: 2, of: "torso" }, { a: [95, 110], b: [82, 215], r: 14, sway: 2, speed: 1.7, of: "head" }, { a: [250, 110], b: [262, 215], r: 14, sway: 2, speed: 1.9, of: "head" }],
};
const robot: Rig = {
size: [420, 620], pelvis: [209, 385], neck: [209, 262], top: [209, 32],
  arms: { l: [[138, 283], [100, 315], [45, 385]], r: [[283, 283], [322, 315], [377, 385]] },
  legs: { l: [[165, 405], [155, 465], [138, 590]], r: [[256, 405], [265, 465], [282, 590]] },
  eyes: { at: [[166, 147], [253, 147]], rx: 20, ry: 28 }, body: { half: 72, arm: 25 },
  jaw: [[[95, 150], [325, 150], 30]],
  extra: [{ a: [250, 55], b: [270, 12], r: 8, sway: 5, speed: 3, of: "head" }],
};
const bear: Rig = {
size: [428, 620], pelvis: [212, 415], neck: [212, 230], top: [212, 24],
  arms: { l: [[143, 262], [95, 305], [42, 345]], r: [[281, 262], [330, 305], [384, 345]] },
  legs: { l: [[165, 430], [158, 500], [145, 590]], r: [[262, 430], [268, 500], [280, 590]] },
  eyes: { at: [[164, 131], [257, 131]], rx: 21, ry: 18 }, mouth: { at: [212, 192], rx: 24, ry: 13 }, body: { half: 82, arm: 33 },
  split: true,
};
const bunny: Rig = {
size: [409, 620], pelvis: [204, 455], neck: [204, 328], top: [204, 164],
  arms: { l: [[150, 345], [105, 322], [50, 298]], r: [[257, 345], [302, 322], [357, 298]] },
  legs: { l: [[168, 480], [165, 530], [155, 600]], r: [[240, 480], [245, 530], [255, 600]] },
  eyes: { at: [[154, 246], [252, 246]], rx: 25, ry: 25 }, mouth: { at: [204, 286], rx: 26, ry: 19 }, body: { half: 66, arm: 18 },
  jaw: [[[135, 250], [272, 250], 30]],
  split: true,
  extra: [{ a: [165, 160], b: [118, 25], r: 22, sway: 4, speed: 1.7, of: "head" }, { a: [243, 160], b: [288, 25], r: 22, sway: 4, speed: 2.1, of: "head" }],
};
const doll: Rig = {
size: [380, 620], pelvis: [188, 350], neck: [188, 240], top: [188, 12],
  arms: { l: [[128, 275], [92, 312], [45, 355]], r: [[250, 275], [288, 312], [335, 355]] },
  legs: { l: [[155, 465], [153, 520], [152, 600]], r: [[223, 465], [224, 520], [223, 600]] },
  eyes: { at: [[140, 162], [234, 162]], rx: 24, ry: 21 }, mouth: { at: [188, 203], rx: 21, ry: 14 }, body: { half: 60, arm: 24 }, skirt: { half: 119, y: 474 },
  jaw: [[[95, 150], [282, 150], 30]],
  split: true,
  extra: [{ a: [105, 190], b: [30, 305], r: 22, sway: 4, speed: 1.8, of: "head" }, { a: [275, 190], b: [348, 305], r: 22, sway: 4, speed: 2.1, of: "head" }],
};
const shero: Rig = {
size: [426, 620], pelvis: [212, 355], neck: [212, 203], top: [212, 8],
  arms: { l: [[150, 246], [102, 276], [50, 302]], r: [[275, 246], [324, 276], [376, 302]] },
  legs: { l: [[170, 385], [155, 480], [135, 590]], r: [[254, 385], [272, 480], [292, 590]] },
  eyes: { at: [[175, 130], [245, 130]], rx: 22, ry: 19 }, mouth: { at: [212, 172], rx: 21, ry: 14 }, body: { half: 52, arm: 20 },
  jaw: [[[130, 130], [290, 130], 25], [[125, 175], [290, 175], 18]],
  split: true,
  extra: [{ a: [150, 270], b: [85, 470], r: 40, sway: 4, speed: 2.2, of: "torso" }, { a: [275, 270], b: [380, 470], r: 40, sway: 4, speed: 2.4, of: "torso" }],
};
export const RIGS = { hero, fox, princess, robot, bear, bunny, doll, shero } as Partial<Record<Companion, Rig>> as Record<Companion, Rig>;
/** Chỉ bật nhân vật cử động khi đủ cả 12. */
export const MOVING = Object.keys(RIGS).length === 12;

/** Mốc may đo của từng bộ quần áo trong public/art/cloth. */
export const CLOTHS: Record<string, Cloth> = {};
