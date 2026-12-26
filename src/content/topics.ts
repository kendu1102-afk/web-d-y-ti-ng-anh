/** Nhóm chủ đề của bộ sưu tập hình ảnh. Từ ở bài chữ cái và bài lẫn chủ đề được ghi riêng ở words; còn lại theo bài học. */
export type Topic = { id: string; name: string; e: string; words: string; lessons: string };
export const TOPICS: Topic[] = [
  { id: "con-vat", name: "Con vật", e: "🐶", words: "cat,dog,fish,goat,lion,octopus,pig,rabbit,fox,zebra,wildlife", lessons: "animals" },
  { id: "do-an", name: "Trái cây, đồ ăn", e: "🍎", words: "apple,egg,ice cream,juice,water,delicious", lessons: "fruit food-drink a1-restaurant a2-cooking" },
  { id: "mau-so", name: "Màu sắc, con số", e: "🎨", words: "", lessons: "colors numbers a1-numbers" },
  { id: "gia-dinh", name: "Gia đình, mọi người", e: "👨‍👩‍👧", words: "queen,hero,neighbour,stranger,actor", lessons: "my-name family b1-people" },
  { id: "co-the", name: "Cơ thể, sức khỏe", e: "🦷", words: "nose", lessons: "body-toys a2-doctor" },
  { id: "do-vat", name: "Đồ vật, ngôi nhà", e: "🏠", words: "ball,hat,key,umbrella,violin,yo-yo,kite,marbles,radio,candle,light,wallet,letter", lessons: "home-things a1-house a1-shopping b2-renovation" },
  { id: "hanh-dong", name: "Hành động, sinh hoạt", e: "🏃", words: "", lessons: "actions a1-routine a1-abilities a1-now a2-lights-out" },
  { id: "chao-hoi", name: "Chào hỏi, giao tiếp", e: "👋", words: "", lessons: "greetings a2-phone b2-idioms c1-subtext c1-collocations" },
  { id: "thien-nhien", name: "Thiên nhiên, thời tiết", e: "🌳", words: "moon,sun,tree,mountain,countryside,beach,field", lessons: "a2-weather b1-environment" },
  { id: "thoi-gian", name: "Thời gian, tuổi thơ", e: "📅", words: "", lessons: "a1-days a2-childhood b1-wrong-day" },
  { id: "di-lai", name: "Du lịch, thành phố", e: "✈️", words: "", lessons: "a1-directions a2-last-trip a2-two-cities a2-rules b1-complaint" },
  { id: "vui-choi", name: "Lễ hội, vui chơi", e: "🎉", words: "", lessons: "a2-weekend-plans a2-film a2-tet b1-more-time" },
  { id: "cong-viec", name: "Công việc", e: "💼", words: "", lessons: "a1-about-me b1-interview b1-work-email b1-process b1-presentation b2-disagree b2-negotiation b2-data b2-minutes b2-incident b2-future-work c1-tough-questions c1-leadership c1-ethics c1-contracts c1-proposal c2-negotiation" },
  { id: "tri-thuc", name: "Kiến thức, công nghệ", e: "💡", words: "", lessons: "b1-fake-news b1-technology b1-how-long b2-online-learning b2-regrets b2-mystery b2-essay c1-hedging c1-inversion c1-research c1-culture c1-storytelling c2-understatement c2-speech c2-editing c2-policy c2-philosophy c2-literature c2-language c2-humour c2-translation c2-synthesis c2-critique" },
];
const WORD = new Map(TOPICS.flatMap((t) => t.words.split(",").map((w) => [w, t.id] as const)));
export const LESSON_TOPIC = new Map(TOPICS.flatMap((t) => t.lessons.split(" ").map((l) => [l, t.id] as const)));
/** Chia danh sách từ (đã kèm mã bài học đầu tiên chứa từ đó) thành từng nhóm, bỏ nhóm trống. */
export function byTopic<W extends { en: string }>(ws: W[], lessonOf: Map<string, string>) {
  const m = new Map<string, W[]>(); for (const w of ws) { const k = WORD.get(w.en) ?? LESSON_TOPIC.get(lessonOf.get(w.en) ?? "") ?? "khac"; m.set(k, [...(m.get(k) ?? []), w]); }
  return [...TOPICS, { id: "khac", name: "Từ khác", e: "📚" }].flatMap((t) => (m.has(t.id) ? [{ id: t.id, name: t.name, e: t.e, words: m.get(t.id)! }] : []));
}
