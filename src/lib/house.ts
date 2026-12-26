import type { Skill } from "./types";

/** Ngôi nhà mười cấp. Cấp 1 xây bằng xu (HOUSE trong rewards.ts). Từ cấp 2: trả xu để nâng cấp, rồi làm bài thi để lấy từng món đồ. */
export type Furniture = { id: string; name: string; skill: Skill; needs?: string };
export type HouseLevel = { n: number; name: string; room: string; up: number; items: Furniture[] };
const S: Record<string, Skill> = { tv: "vocabulary", ng: "listening", do: "reading", np: "grammar", vi: "writing", pa: "pronunciation" };
/** "mã kỹ-năng tên [cần: mã]" */
const lv = (n: number, name: string, room: string, up: number, list: string): HouseLevel => ({ n, name, room, up, items: list.split("|").map((x) => {
  const [head, needs] = x.trim().split(" < "), [id, k, ...w] = head.split(" ");
  return { id: `h${n}-${id}`, name: w.join(" "), skill: S[k], ...(needs ? { needs: `h${n}-${needs}` } : {}) };
}) });
export const HOUSE_LEVELS: HouseLevel[] = [
  { n: 1, name: "Nhà nhỏ xinh", room: "Sân nhà", up: 0, items: [] },
  lv(2, "Nhà vườn", "Phòng khách", 50, "rug tv Tấm thảm tròn|sofa ng Ghế sofa|table do Bàn trà|cabinet np Kệ tivi|tv vi Tivi < cabinet|plant pa Chậu cây xanh"),
  lv(3, "Nhà có bếp ấm", "Phòng bếp", 60, "stove tv Bếp lò|drawer np Tủ bếp|pot ng Nồi súp < stove|shelf do Kệ bếp|dine vi Bàn ăn|chairs pa Hai ghế ăn|tea tv Bộ ấm trà < dine"),
  lv(4, "Nhà hai tầng", "Phòng ngủ", 70, "rug do Thảm phòng ngủ|bed np Giường lớn|stand tv Tủ đầu giường|alarm ng Đồng hồ báo thức < stand|dresser vi Tủ ngăn kéo|mirror pa Gương treo tường|lamp np Đèn dầu cổ < dresser"),
  lv(5, "Nhà ba tầng", "Phòng học", 80, "desk np Bàn học|chair tv Ghế học sinh|laptop do Máy tính < desk|lamp ng Đèn bàn < desk|books do Bộ sách < desk|micro tv Kính hiển vi < desk|shelf vi Kệ nhiều ngăn|photo pa Tranh phong cảnh"),
  lv(6, "Nhà lớn có hiên", "Phòng vui chơi", 100, "mat tv Thảm cầu vồng|shelf np Kệ đồ chơi|bench ng Ghế băng|radio pa Đài cát-sét < bench|dart vi Bảng phi tiêu|ukulele do Đàn ukulele|duck np Vịt cao su|ball tv Quả bóng"),
  lv(7, "Biệt thự vườn", "Sân vườn", 120, "lamp np Cột đèn|gnome do Chú lùn giữ vườn|fire ng Bếp lửa trại|plant tv Chậu cây lớn|picnic vi Bàn dã ngoại|basket tv Giỏ mây < picnic|lantern pa Đèn lồng gỗ < picnic|patio np Bộ bàn ghế sân vườn|cat do Tượng mèo"),
  lv(8, "Biệt thự ba tầng", "Phòng khách lớn", 140, "carpet tv Thảm hồng|clock np Đồng hồ quả lắc|photo do Bức tranh lớn|sofa ng Sofa da|cabinet vi Tủ trưng bày|chandelier pa Đèn chùm|table np Bàn tròn|vase tv Bình sứ < table|chair do Ghế xoay thư giãn"),
  lv(9, "Dinh thự tháp đồng hồ", "Thư phòng", 160, "bookcase do Tủ sách|cabinet tv Tủ gỗ chạm|console np Bàn dài|ship do Mô hình thuyền buồm < console|camera ng Máy ảnh cổ < console|fan pa Quạt trần|armchair vi Ghế bành|rocking np Ghế bập bênh|side tv Bàn nhỏ|elephant ng Voi gỗ < side"),
  lv(10, "Lâu đài", "Đại sảnh", 200, "carpet tv Thảm hoàng gia|flags np Đôi cờ ngôi sao|console vi Bàn chạm khắc|horse do Tượng ngựa < console|vase tv Bình đồng < console|cabinet np Tủ gỗ cổ|throne do Ghế ngai|chandelier ng Đèn chùm pha lê|chest vi Rương kho báu|lion pa Tượng sư tử"),
];
export const TOP = HOUSE_LEVELS.length;
export const levelOf = (id: string) => Number(/^h(\d+)-/.exec(id)?.[1] ?? 1);
export const upId = (n: number) => `h${n}-up`;
export const FURNITURE = new Map(HOUSE_LEVELS.flatMap((l) => l.items).map((x) => [x.id, x]));
/** Đúng từ 6 trên 8 câu ngay lần đầu thì nhận được món đồ. */
export const QUEST_PASS = 0.75;

/** Mã mười hai phần của căn nhà cấp 1. */
export const BASE = ["base", "walls", "roof", "door", "windows", "chimney", "path", "fence", "tree", "garden", "pool", "swing"].map((x) => "h-" + x);
export const partsOf = (n: number) => (n === 1 ? BASE : HOUSE_LEVELS[n - 1].items.map((x) => x.id));
export const gotOf = (n: number, own: Set<string>) => partsOf(n).filter((x) => own.has(x)).length;
export const isFull = (n: number, own: Set<string>) => gotOf(n, own) === partsOf(n).length;
export function houseLevel(own: Set<string>) { let n = 1; while (n < TOP && own.has(upId(n + 1))) n++; return n; }

/** Lý do chưa được nâng lên cấp n, hoặc rỗng nếu được. */
export function upBlocked(n: number, own: Set<string>) {
  const now = houseLevel(own); if (n !== now + 1) return `Nhà đang ở cấp ${now}, phải nâng lần lượt từng cấp.`;
  const left = partsOf(now).length - gotOf(now, own); return left ? `Còn thiếu ${left} món của cấp ${now}. Kiếm đủ rồi mới nâng cấp được nhé.` : "";
}
/** Lý do chưa được lấy món đồ, hoặc rỗng nếu được. */
export function itemBlocked(id: string, own: Set<string>) {
  const x = FURNITURE.get(id); if (!x) return "Không tìm thấy món đồ này.";
  if (levelOf(id) > houseLevel(own)) return `Cần nâng nhà lên cấp ${levelOf(id)} trước.`;
  return x.needs && !own.has(x.needs) ? `Cần có ${FURNITURE.get(x.needs)!.name.toLowerCase()} trước để đặt món này lên.` : "";
}
/** Món nên lấy tiếp ở cấp hiện tại. */
export const nextItem = (own: Set<string>) => HOUSE_LEVELS[houseLevel(own) - 1].items.find((x) => !own.has(x.id) && !itemBlocked(x.id, own));
export const SKILL_NAME: Record<Skill, string> = { vocabulary: "Từ vựng", grammar: "Ngữ pháp", listening: "Nghe", reading: "Đọc", writing: "Viết", speaking: "Nói", pronunciation: "Phát âm" };
export const SKILL_ICON: Record<Skill, string> = { vocabulary: "🗂️", grammar: "🧩", listening: "🎧", reading: "📖", writing: "✏️", speaking: "🗣️", pronunciation: "👄" };
