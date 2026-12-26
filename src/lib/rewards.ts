/** Danh mục phần thưởng và phép tính thuần, dùng chung cho máy chủ và trình duyệt. */
import { HOUSE_LEVELS, upId } from "./house";
import type { Companion } from "./types";

export const SLOTS = ["body", "legs", "feet", "hat", "neck", "face", "back", "hand"] as const;
export type Slot = (typeof SLOTS)[number];
export type Wear = Partial<Record<Exclude<Slot, "hat">, string>>;
/** draw = hình vẽ riêng trong Buddy; không có thì dùng hình emoji e. of = món tách từ bộ đồ gốc của nhân vật đó. gift = chỉ nhận khi hoàn thành bộ sưu tập hoặc ngôi nhà. */
export type Outfit = { id: string; name: string; slot: Slot; e: string; price: number; draw?: "cape" | "gown" | "suit" | "jetpack" | "tail"; color?: string; gift?: string; of?: Companion };

export const PAY = { lesson: 10, perfect: 10, item: 30, chest: 5, play: 2, quest: 10 } as const;
export const PLAYS_PER_DAY = 10;
export type Earned = { kind: keyof typeof PAY; ref: string; amount: number };

export const SLOT_NAME: Record<Slot, string> = { body: "Áo, váy", legs: "Quần", feet: "Giày", hat: "Mũ", neck: "Cổ", face: "Kính", back: "Sau lưng", hand: "Cầm tay" };
const o = (id: string, name: string, slot: Slot, e: string, price: number, more: Partial<Outfit> = {}): Outfit => ({ id: "o-" + id, name, slot, e, price, ...more });
const G = { body: "👗", legs: "👖", feet: "👢", hat: "👑", neck: "🎀", back: "🦋" } as Record<Slot, string>;
const kit = (of: Companion, list: string) => list.split("|").map((x) => { const [id, slot, price, ...n] = x.split(" "); return o(`${of}-${id}`, n.join(" "), slot as Slot, G[slot as Slot], Number(price), { of }); });
/** Bộ đồ gốc của từng nhân vật, bán rời từng món. */
export const KITS: Outfit[] = [
  ...kit("hero", "suit body 30 Áo ngôi sao đỏ|pants legs 25 Quần siêu nhân đỏ|boots feet 20 Ủng đỏ|cape back 30 Áo choàng đỏ của Max"),
  ...kit("shero", "suit body 30 Áo giáp mặt trời|pants legs 25 Quần tím sọc vàng|boots feet 20 Ủng vàng|cape back 30 Áo choàng xanh của Nova"),
  ...kit("princess", "dress body 35 Váy công chúa xanh|shoes feet 20 Giày và tất trắng|tiara hat 25 Vương miện pha lê"),
  ...kit("prince", "coat body 30 Áo lễ phục hoàng tử|pants legs 20 Quần trắng hoàng tử|boots feet 20 Ủng đen|crown hat 25 Vương miện vàng"),
  ...kit("doll", "dress body 25 Váy vàng hoa nhí|shoes feet 15 Giày nâu tất trắng"),
  ...kit("fairy", "dress body 30 Váy lá xanh|tights legs 20 Quần tất xanh lá|boots feet 20 Ủng nâu|wreath hat 20 Vòng hoa cài đầu|wings back 35 Cánh tiên"),
  ...kit("astro", "suit body 35 Áo phi hành gia|pants legs 25 Quần phi hành gia|boots feet 20 Giày phi hành gia|helmet hat 30 Mũ phi hành gia"),
  ...kit("aodai", "dress body 30 Áo dài hồng|pants legs 20 Quần lụa trắng|shoes feet 15 Giày trắng của Mai|nonla hat 20 Nón lá"),
  ...kit("fox", "scarf neck 20 Khăn quàng xanh"), ...kit("bunny", "overalls legs 25 Quần yếm xanh|bow neck 15 Nơ cổ hồng"), ...kit("bear", "bow neck 15 Nơ cổ đỏ"),
];
/** Mũ cũ lưu bằng emoji, mũ trong bộ đồ gốc lưu bằng mã món. */
export const hatOf = (x: Pick<Outfit, "id" | "e" | "of">) => (x.of ? x.id : x.e);
export const OUTFITS: Outfit[] = [
  o("shirt", "Áo thun", "body", "👕", 15), o("dress", "Váy xanh", "body", "👗", 20), o("jersey", "Áo thể thao", "body", "🎽", 15), o("kimono", "Áo choàng hoa", "body", "👘", 25),
  o("karate", "Võ phục", "body", "🥋", 25), o("coat", "Áo khoác ấm", "body", "🧥", 25), o("tie", "Áo sơ mi cà vạt", "body", "👔", 20),
  o("glasses", "Kính gọng đen", "face", "👓", 15), o("shades", "Kính râm", "face", "🕶️", 20), o("goggles", "Kính bơi", "face", "🥽", 20),
  o("helmet", "Mũ bảo hộ", "hat", "🪖", 25), o("ribbon", "Nơ hồng", "hat", "🎀", 15), o("flower", "Hoa cài", "hat", "🌺", 15),
  o("wings", "Cánh bướm", "back", "🦋", 35), o("cape-blue", "Áo choàng xanh", "back", "🟦", 30, { draw: "cape", color: "#3d78d8" }), o("cape-purple", "Áo choàng tím", "back", "🟪", 30, { draw: "cape", color: "#8a5cc7" }),
  o("wand", "Đũa phép", "hand", "🪄", 25), o("balloon", "Bóng bay", "hand", "🎈", 15), o("guitar", "Đàn ghi-ta", "hand", "🎸", 25), o("kite", "Con diều", "hand", "🪁", 20),
  o("ball", "Quả bóng", "hand", "⚽", 15), o("shield", "Khiên", "hand", "🛡️", 25), o("bouquet", "Bó hoa", "hand", "💐", 20), o("icecream", "Cây kem", "hand", "🍦", 15),
  o("cape-red", "Áo choàng siêu nhân", "back", "🟥", 0, { draw: "cape", color: "#d83a34", gift: "heroes" }), o("suit", "Áo siêu nhân", "body", "⭐", 0, { draw: "suit", gift: "heroes" }),
  o("teddy", "Gấu bông ôm tay", "hand", "🧸", 0, { gift: "dolls" }), o("tail", "Đuôi khủng long", "back", "🦖", 0, { draw: "tail", gift: "dinos" }),
  o("jetpack", "Ba lô phản lực", "back", "🚀", 0, { draw: "jetpack", gift: "space" }), o("gown", "Váy dạ hội", "body", "👑", 0, { draw: "gown", gift: "princess" }),
  o("racer", "Mũ cứu hộ", "hat", "⛑️", 0, { gift: "vehicles" }), o("bone", "Khúc xương cho cún", "hand", "🦴", 0, { gift: "pets" }), o("vest", "Áo kỹ sư xây dựng", "body", "🦺", 0, { gift: "house" }),
  ...KITS,
];

export type Piece = { id: string; name: string; e: string; price: number; needs?: string };
const set = (id: string, name: string, e: string, list: string) => ({ id, name, e, pieces: list.split("|").map((x, i): Piece => { const [em, ...n] = x.split(" "); return { id: `s-${id}-${i + 1}`, e: em, name: n.join(" "), price: 20 }; }) });
export const SETS = [
  set("heroes", "Biệt đội siêu nhân", "🦸‍♂️", "🦸‍♂️ Siêu nhân Đỏ|🦸‍♀️ Siêu nhân Gió|🥷 Ninja Bóng Đêm|⚡ Tia chớp|🦅 Đại bàng đưa tin|🏙️ Căn cứ bí mật"),
  set("dolls", "Phòng búp bê", "🪆", "🪆 Búp bê gỗ|👧 Búp bê tóc nâu|👶 Em bé búp bê|🛏️ Giường nhỏ|🫖 Bộ ấm trà|🍰 Bánh sinh nhật"),
  set("dinos", "Công viên khủng long", "🦕", "🥚 Trứng khủng long|🦕 Cổ dài|🦖 Bạo chúa|🌴 Rừng dừa|🌋 Núi lửa|🐊 Cá sấu cổ đại"),
  set("space", "Chuyến bay vũ trụ", "🪐", "🧑‍🚀 Phi hành gia|🛰️ Vệ tinh|🪐 Sao Thổ|👽 Bạn ngoài hành tinh|🛸 Đĩa bay|☄️ Sao chổi"),
  set("princess", "Vương quốc công chúa", "👸", "👸 Công chúa|🤴 Hoàng tử|🦄 Kỳ lân|💎 Viên ngọc|🪞 Gương thần|🏰 Lâu đài hồng"),
  set("vehicles", "Ga-ra xe", "🏎️", "🏎️ Xe đua|🚒 Xe cứu hỏa|🚓 Xe cảnh sát|🚂 Tàu hỏa|🚁 Trực thăng|🏍️ Mô tô"),
  set("pets", "Ngôi nhà thú cưng", "🐶", "🐶 Cún con|🐱 Mèo con|🐹 Chuột hamster|🐰 Thỏ con|🦜 Vẹt biết nói|🐢 Rùa nhỏ"),
];
/** Ngôi nhà mơ ước: phần sau cần phần trước (needs). */
export const HOUSE: Piece[] = [
  { id: "h-base", name: "Nền móng", e: "🧱", price: 20 }, { id: "h-walls", name: "Bức tường", e: "🏗️", price: 30, needs: "h-base" }, { id: "h-roof", name: "Mái nhà", e: "🏠", price: 30, needs: "h-walls" },
  { id: "h-door", name: "Cửa ra vào", e: "🚪", price: 20, needs: "h-walls" }, { id: "h-windows", name: "Cửa sổ", e: "🪟", price: 20, needs: "h-walls" }, { id: "h-chimney", name: "Ống khói", e: "💨", price: 20, needs: "h-roof" },
  { id: "h-path", name: "Lối đi", e: "👣", price: 15 }, { id: "h-fence", name: "Hàng rào", e: "🚧", price: 20 }, { id: "h-tree", name: "Cây táo", e: "🌳", price: 25 },
  { id: "h-garden", name: "Vườn hoa", e: "🌷", price: 25 }, { id: "h-pool", name: "Hồ bơi", e: "🏊", price: 40 }, { id: "h-swing", name: "Xích đu", e: "🎠", price: 35, needs: "h-tree" },
];

/** Món đồ ghép ở từng khu vực bản đồ. Mỗi bài học mới hoàn thành trong khu vực = 1 mốc = 1 mảnh ghép. */
export type Blueprint = { name: string; e: string; parts: { e: string; name: string }[] };
const bp = (name: string, e: string, list: string): Blueprint => ({ name, e, parts: list.split("|").map((x) => { const [em, ...n] = x.split(" "); return { e: em, name: n.join(" ") }; }) });
export const BLUEPRINTS: Record<string, Blueprint[]> = {
  letters: [bp("Nhà gỗ trong rừng", "🛖", "🪵 Khúc gỗ|🔨 Cái búa|🍃 Mái lá")],
  colors: [bp("Bức tranh cầu vồng", "🖼️", "🖌️ Cây cọ|🎨 Bảng màu")],
  farm: [bp("Máy cày", "🚜", "🛞 Bánh xe|⚙️ Động cơ"), bp("Chú ngựa nhỏ", "🐴", "🌾 Rơm vàng|🥕 Cà rốt|🧲 Móng sắt")],
  garden: [bp("Giỏ trái cây", "🧺", "🍎 Táo đỏ|🍌 Chuối chín"), bp("Ly kem khổng lồ", "🍨", "🍓 Dâu tây|🍒 Anh đào|🧊 Đá lạnh|🥄 Cái thìa")],
  village: [bp("Đài phun nước", "⛲", "🪨 Tảng đá|🚰 Vòi nước|💡 Bóng đèn"), bp("Lễ hội làng", "🎪", "🥁 Cái trống|🎺 Kèn đồng|🎤 Micro|🏮 Đèn lồng")],
  ocean: [bp("Thuyền buồm", "⛵", "⚓ Mỏ neo|🪢 Dây thừng"), bp("Tàu thám hiểm", "🚢", "🧭 La bàn|🔦 Đèn pin|🤿 Kính lặn|🗺️ Hải đồ")],
  castle: [bp("Lâu đài đá", "🏰", "🧱 Gạch đá|🗝️ Chìa khóa|🚩 Lá cờ|🕯️ Ngọn nến"), bp("Quả cầu phép thuật", "🔮", "📜 Cuộn giấy cổ|🧪 Lọ thuốc|💎 Pha lê|✨ Bụi sao")],
  airport: [bp("Máy bay", "✈️", "🛞 Bánh xe|💺 Ghế ngồi|📡 Ra-đa|⛽ Nhiên liệu")],
  city: [bp("Robot trợ lý", "🤖", "🔩 Ốc vít|🔋 Pin|💾 Bộ nhớ|📡 Ăng-ten"), bp("Tên lửa", "🚀", "🖥️ Máy tính|🪂 Cái dù|🧯 Bình chữa cháy|🧑‍🚀 Phi hành gia")],
};
/** n = số bài đã hoàn thành trong khu vực. extra = số bài vượt quá các món đồ, mỗi bài thành một rương xu. */
export function assemble(region: string, n: number) {
  let left = n;
  const items = (BLUEPRINTS[region] ?? []).map((b) => { const got = Math.min(left, b.parts.length); left -= got; return { ...b, got, done: got === b.parts.length }; });
  return { items, extra: left };
}

/** Mua bằng xu để lên cấp nhà. Đồ đạc của từng cấp không bán, phải làm bài thi mới có. */
export const UPGRADES: Piece[] = HOUSE_LEVELS.slice(1).map((l) => ({ id: upId(l.n), name: `Nâng cấp lên ${l.name}`, e: "🏡", price: l.up }));
export const PIECES = new Map<string, Piece>([...SETS.flatMap((s) => s.pieces), ...HOUSE, ...UPGRADES].map((p) => [p.id, p]));
export const OUTFIT = new Map(OUTFITS.map((x) => [x.id, x]));
/** Quà nhận được khi đã đủ bộ. */
export function giftsFor(owned: Set<string>) {
  const full = new Set([...SETS.filter((s) => s.pieces.every((p) => owned.has(p.id))).map((s) => s.id), ...(HOUSE.every((p) => owned.has(p.id)) ? ["house"] : [])]);
  return OUTFITS.filter((x) => x.gift && full.has(x.gift) && !owned.has(x.id));
}
