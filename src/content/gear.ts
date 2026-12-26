import BOX from "./gear-box.json";
import type { P, Source } from "@/lib/puppet";

/** Khớp của ảnh gốc mà bộ đồ được tách ra; nhờ đó đồ mặc được lên người khác vóc dáng. */
const FROM = {
  hero: { size: [483, 620], pit: [[180, 292], [40, 232]], pelvis: [242, 392], neck: [242, 238], top: [242, 12], arms: { l: [[185, 252], [112, 228], [50, 205]], r: [[299, 252], [372, 228], [430, 205]] }, legs: { l: [[212, 405], [180, 505], [160, 600]], r: [[272, 405], [302, 505], [322, 600]] }, body: { half: 58, arm: 21, leg: 23 } },
  shero: { size: [426, 620], pit: [[164, 286], [50, 345]], pelvis: [212, 372], neck: [212, 203], top: [212, 8], arms: { l: [[150, 246], [102, 276], [50, 302]], r: [[275, 246], [324, 276], [376, 302]] }, legs: { l: [[170, 385], [155, 480], [135, 590]], r: [[254, 385], [272, 480], [292, 590]] }, body: { half: 50, arm: 20, leg: 24 } },
  princess: { size: [346, 620], pit: [[133, 230], [60, 332]], pelvis: [172, 330], neck: [172, 160], top: [172, 30], arms: { l: [[118, 195], [85, 250], [45, 292]], r: [[226, 195], [262, 250], [302, 292]] }, legs: { l: [[148, 350], [148, 460], [147, 600]], r: [[196, 350], [196, 460], [197, 600]] }, body: { half: 40, arm: 14, leg: 14 } },
  prince: { size: [416, 620], pit: [[152, 316], [50, 360]], pelvis: [205, 395], neck: [205, 240], top: [205, 65], arms: { l: [[143, 280], [98, 305], [45, 320]], r: [[269, 280], [314, 305], [365, 320]] }, legs: { l: [[175, 415], [165, 510], [145, 595]], r: [[236, 415], [248, 510], [268, 595]] }, body: { half: 54, arm: 20, leg: 23 } },
  doll: { size: [380, 620], pit: [[126, 310], [75, 374], [40, 388]], pelvis: [188, 385], neck: [188, 240], top: [188, 12], arms: { l: [[128, 275], [92, 312], [45, 355]], r: [[250, 275], [288, 312], [335, 355]] }, legs: { l: [[155, 400], [153, 495], [152, 600]], r: [[223, 400], [224, 495], [223, 600]] }, body: { half: 60, arm: 24, leg: 23 } },
  fairy: { size: [439, 620], pit: [[177, 242], [92, 310], [60, 332]], pelvis: [218, 335], neck: [218, 170], top: [218, 15], arms: { l: [[165, 210], [122, 260], [75, 298]], r: [[273, 210], [316, 260], [363, 298]] }, legs: { l: [[195, 355], [193, 465], [190, 600]], r: [[242, 355], [244, 465], [247, 600]] }, body: { half: 40, arm: 14, leg: 17 } },
  astro: { size: [454, 620], pit: [[136, 340], [80, 392]], pelvis: [227, 415], neck: [227, 240], top: [227, 8], arms: { l: [[132, 275], [92, 318], [45, 362]], r: [[322, 275], [362, 318], [409, 362]] }, legs: { l: [[178, 440], [172, 510], [158, 595]], r: [[278, 440], [282, 510], [298, 595]] }, body: { half: 88, arm: 32, leg: 40 } },
  aodai: { size: [364, 620], pit: [[134, 288], [76, 336], [50, 352]], pelvis: [181, 335], neck: [181, 178], top: [181, 40], arms: { l: [[122, 220], [98, 272], [48, 306]], r: [[241, 220], [265, 272], [316, 306]] }, legs: { l: [[150, 355], [150, 470], [150, 600]], r: [[213, 355], [213, 470], [213, 600]] }, body: { half: 46, arm: 20, leg: 27 } },
  bunny: { size: [409, 620], pit: [[140, 380], [50, 420]], pelvis: [204, 455], neck: [204, 328], top: [204, 164], arms: { l: [[150, 345], [105, 322], [50, 298]], r: [[257, 345], [302, 322], [357, 298]] }, legs: { l: [[168, 480], [165, 530], [155, 600]], r: [[240, 480], [245, 530], [255, 600]] }, body: { half: 64, arm: 18, leg: 28 } },
} satisfies Record<string, Source>;

/** Đồ mặc theo khớp (public/art/gear). hide: đoạn chân của nhân vật được món đồ che, tính theo hông 0, gối 1, bàn chân 2. over: mặc ngoài áo. */
export type Sewn = { from: Source; kind: "top" | "legs" | "feet"; box: P; size: P; hide?: P; over?: boolean };
const box = BOX as unknown as Record<string, [number, number, number, number]>;
const sewn = (id: string, kind: Sewn["kind"], hide?: P, over?: boolean): [string, Sewn] => { const [x, y, w, h] = box[id]; return [id, { from: FROM[id.split("-")[0] as keyof typeof FROM], kind, box: [x, y], size: [w, h], hide, over }]; };
export const GEAR: Record<string, Sewn> = Object.fromEntries([
  sewn("hero-suit", "top"), sewn("shero-suit", "top"), sewn("princess-dress", "top"), sewn("prince-coat", "top"), sewn("doll-dress", "top"), sewn("fairy-dress", "top"), sewn("astro-suit", "top"), sewn("aodai-dress", "top"),
  sewn("hero-pants", "legs", [-0.5, 1.75]), sewn("shero-pants", "legs", [-0.4, 1.75]), sewn("prince-pants", "legs", [-0.4, 1.75]), sewn("fairy-tights", "legs", [-0.4, 1.75]), sewn("astro-pants", "legs", [-0.4, 1.75]), sewn("aodai-pants", "legs", [-0.4, 1.7]), sewn("bunny-overalls", "legs", [-0.4, 0.7], true),
  sewn("hero-boots", "feet", [1.1, 9]), sewn("shero-boots", "feet", [1.05, 9]), sewn("prince-boots", "feet", [1.15, 9]), sewn("astro-boots", "feet", [1.6, 9]), sewn("fairy-boots", "feet", [1.5, 9]), sewn("princess-shoes", "feet", [1.45, 9]), sewn("doll-shoes", "feet", [1, 9]), sewn("aodai-shoes", "feet", [1.6, 9]),
]);
/** Món gắn bằng ảnh phẳng: cỡ so với chiều cao đầu (mũ) hoặc bề ngang vai (sau lưng, cổ), rồi vị trí tâm so với đỉnh đầu, cổ. */
export const FIT: Record<string, P> = {
  "princess-tiara": [0.8, 0.05], "prince-crown": [0.92, -0.1], "fairy-wreath": [1.04, 0.2], "astro-helmet": [1.5, 0.52], "aodai-nonla": [1.6, 0.22],
  "hero-cape": [3.1, 0.95], "shero-cape": [3, 0.95], "fairy-wings": [3.7, 0.12],
  "fox-scarf": [1.45, 0.42], "bunny-bow": [0.62, 0.1], "bear-bow": [0.68, 0.1],
};
