/** Thẻ hình cho bé 2-3 tuổi. Mỗi thẻ là một hình lớn và đúng một từ tiếng Anh được đọc lên. */
export type Card = { say: string; vi: string; photo?: string; pic?: string; color?: string; text?: string };
const photos = (list: string): Card[] => list.split(", ").map((x) => { const [say, vi, file] = x.split("/"); return { say, vi, photo: file ?? say.replace(/ /g, "-") }; });
const pics = (list: string): Card[] => list.split(", ").map((x) => { const [say, vi, pic] = x.split("/"); return { say, vi, pic }; });
const NUM = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"], VI = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];

export const DECKS: { id: string; vi: string; e: string; cards: Card[] }[] = [
  { id: "con-vat", vi: "Con vật", e: "🐶", cards: [...photos("cat/con mèo, dog/con chó, cow/con bò, duck/con vịt, chicken/con gà, horse/con ngựa, bird/con chim, elephant/con voi, monkey/con khỉ, frog/con ếch, fish/con cá, goat/con dê, lion/sư tử, pig/con lợn, rabbit/con thỏ, fox/con cáo, zebra/ngựa vằn, hamster/chuột hamster/x-hamster, parrot/con vẹt/x-parrot, turtle/con rùa/x-turtle, eagle/đại bàng/x-eagle"), ...pics("tiger/con hổ/🐅, panda/gấu trúc/🐼, butterfly/con bướm/🦋, bee/con ong/🐝, penguin/chim cánh cụt/🐧, dolphin/cá heo/🐬, giraffe/hươu cao cổ/🦒, snail/con ốc sên/🐌")] },
  { id: "mau-sac", vi: "Màu sắc", e: "🎨", cards: [["red", "màu đỏ", "#e53935"], ["blue", "màu xanh dương", "#1e6fe0"], ["yellow", "màu vàng", "#fdd017"], ["green", "màu xanh lá", "#2e9e3f"], ["orange", "màu cam", "#fb8c00"], ["pink", "màu hồng", "#f77fb0"], ["purple", "màu tím", "#8236b8"], ["black", "màu đen", "#1a1a1a"], ["white", "màu trắng", "#ffffff"], ["brown", "màu nâu", "#7a4a26"]].map(([say, vi, color]) => ({ say, vi, color })) },
  { id: "do-vat", vi: "Đồ vật", e: "🧸", cards: [...photos("ball/quả bóng, chair/cái ghế, bed/cái giường, clock/đồng hồ, book/quyển sách, cup/cái cốc, spoon/cái thìa, box/cái hộp, teddy bear/gấu bông, lamp/cái đèn, shirt/áo sơ mi, bag/cái túi, kite/con diều, candle/cây nến, helmet/mũ bảo hiểm, drum/cái trống/x-drum, trumpet/kèn/x-trumpet"), ...pics("umbrella/cái ô/☂️, key/chìa khóa/🔑, door/cái cửa/🚪, shoe/chiếc giày/👟, hat/cái mũ/👒, glasses/cái kính/👓, toothbrush/bàn chải đánh răng/🪥, balloon/bóng bay/🎈")] },
  { id: "xe-co", vi: "Xe cộ", e: "🚗", cards: [...photos("car/ô tô/x-racecar, truck/xe tải, fire truck/xe cứu hỏa/x-firetruck, police car/xe cảnh sát/x-police, helicopter/trực thăng/x-helicopter, tractor/máy cày/x-tractor, ship/tàu thủy/x-ship, plane/máy bay/x-plane, rocket/tên lửa/x-rocket, motorbike/xe máy/x-motorbike"), ...pics("bus/xe buýt/🚌, bicycle/xe đạp/🚲, train/tàu hỏa/🚂, ambulance/xe cứu thương/🚑, taxi/xe taxi/🚕, boat/thuyền/⛵")] },
  { id: "do-an", vi: "Trái cây, đồ ăn", e: "🍎", cards: [...photos("apple/quả táo, banana/quả chuối, orange/quả cam, grapes/chùm nho, watermelon/dưa hấu, strawberry/dâu tây, pineapple/quả dứa, lemon/quả chanh vàng, mango/quả xoài, carrot/cà rốt, tomato/cà chua, potato/khoai tây, bread/bánh mì, cake/bánh ngọt, milk/sữa, ice cream/kem, cherry/quả anh đào/x-cherry"), ...pics("egg/quả trứng/🥚")] },
  { id: "so", vi: "Số 1 đến 10", e: "🔢", cards: NUM.map((say, i) => ({ say, vi: `số ${VI[i]}`, text: String(i + 1) })) },
  { id: "chu-cai", vi: "Bảng chữ cái", e: "🔤", cards: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((c) => ({ say: c, vi: `chữ ${c}`, text: c })) },
];
export const ALL_CARDS = DECKS.flatMap((d) => d.cards);

/** Xáo cả bộ rồi phát lần lượt: ngẫu nhiên, hết bộ mới lặp lại và không bao giờ ra một hình hai lần liền nhau. */
export function shuffled(cards: Card[], last?: Card, rnd = Math.random): Card[] {
  const a = [...cards]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (last && a.length > 1 && a[0] === last) a.push(a.shift()!);
  return a;
}
