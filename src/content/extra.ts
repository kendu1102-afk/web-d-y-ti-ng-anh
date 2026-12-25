import type { Exercise, Video } from "@/lib/types";
import { choice } from "./build";

export const VIDEOS: (Video & { id: string })[] = [
  { id: "how-are-you", title: "How are you?", titleVi: "Foxy gặp Thỏ", src: "/videos/how-are-you.webm", cues: [
    { t: 0.5, end: 3, en: "Hello! How are you?", vi: "Xin chào! Bạn khỏe không?" }, { t: 3.5, end: 6.5, en: "I'm fine, thank you. And you?", vi: "Mình khỏe, cảm ơn. Còn bạn?" },
    { t: 7, end: 9.5, en: "I'm happy today!", vi: "Hôm nay mình vui!" }, { t: 10, end: 12.5, en: "Great! Let's play!", vi: "Tuyệt! Cùng chơi nào!" }, { t: 13, end: 15.5, en: "Goodbye! See you!", vi: "Tạm biệt! Hẹn gặp lại!" } ] },
  { id: "action-time", title: "Action Time!", titleVi: "Giờ vận động", src: "/videos/action-time.webm", cues: [
    { t: 0.5, end: 3, en: "Run! I can run.", vi: "Chạy! Mình biết chạy." }, { t: 3.5, end: 6, en: "Jump! I can jump.", vi: "Nhảy! Mình biết nhảy lên." }, { t: 6.5, end: 9, en: "Dance! I can dance.", vi: "Múa! Mình biết nhảy múa." },
    { t: 9.5, end: 12, en: "Eat! I eat rice.", vi: "Ăn! Mình ăn cơm." }, { t: 12.5, end: 15.5, en: "Sleep. Good night!", vi: "Ngủ. Chúc ngủ ngon!" } ] },
];

export type Phoneme = { ipa: string; type: "vowel" | "diphthong" | "consonant"; words: string; tip: string; lips: "spread" | "neutral" | "round" | "closed" | "teeth"; jaw: number; tongue: [number, number]; voiced?: boolean; hard?: boolean };
/** jaw 0-1: độ mở hàm. tongue [x,y] 0-1: x=trước→sau, y=cao→thấp. */
export const PHONEMES: Phoneme[] = [
  { ipa: "iː", type: "vowel", words: "see, green, tea", tip: "Kéo dài, môi cười rộng.", lips: "spread", jaw: 0.15, tongue: [0.25, 0.1], hard: true },
  { ipa: "ɪ", type: "vowel", words: "sit, big, fish", tip: "Ngắn, thả lỏng, giữa i và ê.", lips: "neutral", jaw: 0.25, tongue: [0.35, 0.25], hard: true },
  { ipa: "e", type: "vowel", words: "bed, red, ten", tip: "Gần âm e tiếng Việt, ngắn gọn.", lips: "spread", jaw: 0.4, tongue: [0.3, 0.45] },
  { ipa: "æ", type: "vowel", words: "cat, hat, black", tip: "Hạ hàm rộng, kéo khóe môi, giữa a và e.", lips: "spread", jaw: 0.75, tongue: [0.3, 0.75], hard: true },
  { ipa: "ʌ", type: "vowel", words: "cup, duck, sun", tip: "Gần âm ă, ngắn, miệng thả lỏng.", lips: "neutral", jaw: 0.5, tongue: [0.55, 0.6] },
  { ipa: "ɑː", type: "vowel", words: "car, father, star", tip: "Mở rộng, lưỡi lùi sau, kéo dài.", lips: "neutral", jaw: 0.9, tongue: [0.75, 0.85] },
  { ipa: "ɒ", type: "vowel", words: "dog, box, hot", tip: "Tròn môi nhẹ, ngắn (giọng Anh). Giọng Mỹ gần /ɑː/.", lips: "round", jaw: 0.7, tongue: [0.8, 0.8] },
  { ipa: "ɔː", type: "vowel", words: "ball, door, four", tip: "Tròn môi, kéo dài.", lips: "round", jaw: 0.5, tongue: [0.8, 0.55] },
  { ipa: "ʊ", type: "vowel", words: "book, foot, good", tip: "Ngắn, môi hơi tròn, giữa u và ư.", lips: "round", jaw: 0.25, tongue: [0.7, 0.3], hard: true },
  { ipa: "uː", type: "vowel", words: "moon, blue, shoe", tip: "Chu môi, kéo dài.", lips: "round", jaw: 0.15, tongue: [0.8, 0.12] },
  { ipa: "ɜː", type: "vowel", words: "bird, girl, work", tip: "Như ơ kéo dài. Giọng Mỹ cong lưỡi.", lips: "neutral", jaw: 0.35, tongue: [0.5, 0.45] },
  { ipa: "ə", type: "vowel", words: "banana, teacher, about", tip: "Ơ rất nhẹ và ngắn, chỉ ở âm tiết không nhấn.", lips: "neutral", jaw: 0.3, tongue: [0.5, 0.5], hard: true },
  { ipa: "eɪ", type: "diphthong", words: "cake, name, rain", tip: "Trượt từ e sang i.", lips: "spread", jaw: 0.4, tongue: [0.3, 0.35] },
  { ipa: "aɪ", type: "diphthong", words: "five, my, bike", tip: "Trượt từ a sang i.", lips: "neutral", jaw: 0.75, tongue: [0.5, 0.7] },
  { ipa: "ɔɪ", type: "diphthong", words: "boy, toy, coin", tip: "Từ ô tròn môi sang i.", lips: "round", jaw: 0.5, tongue: [0.7, 0.5] },
  { ipa: "aʊ", type: "diphthong", words: "cow, house, brown", tip: "Từ a sang u, môi tròn dần.", lips: "neutral", jaw: 0.8, tongue: [0.6, 0.7] },
  { ipa: "əʊ", type: "diphthong", words: "go, nose, boat", tip: "Từ ơ (hoặc ô, giọng Mỹ) sang u.", lips: "round", jaw: 0.4, tongue: [0.6, 0.45] },
  { ipa: "ɪə", type: "diphthong", words: "ear, near, here", tip: "Từ i sang ơ.", lips: "neutral", jaw: 0.3, tongue: [0.4, 0.3] },
  { ipa: "eə", type: "diphthong", words: "bear, chair, hair", tip: "Từ e sang ơ.", lips: "neutral", jaw: 0.45, tongue: [0.4, 0.45] },
  { ipa: "ʊə", type: "diphthong", words: "tour, pure, cure", tip: "Từ u sang ơ. Nhiều người Anh nay đọc /ɔː/.", lips: "round", jaw: 0.3, tongue: [0.65, 0.35] },
  { ipa: "p", type: "consonant", words: "pig, apple, cup", tip: "Mím môi rồi bật hơi mạnh. Đặt tờ giấy trước miệng, giấy phải bay.", lips: "closed", jaw: 0, tongue: [0.5, 0.6], hard: true },
  { ipa: "b", type: "consonant", words: "ball, baby, box", tip: "Mím môi, bật ra và rung cổ.", lips: "closed", jaw: 0, tongue: [0.5, 0.6], voiced: true },
  { ipa: "t", type: "consonant", words: "ten, tree, cat", tip: "Đầu lưỡi chạm lợi trên, bật hơi. Nhớ giữ ở cuối từ.", lips: "neutral", jaw: 0.15, tongue: [0.15, 0.05], hard: true },
  { ipa: "d", type: "consonant", words: "dog, door, red", tip: "Như /t/ nhưng rung cổ.", lips: "neutral", jaw: 0.15, tongue: [0.15, 0.05], voiced: true },
  { ipa: "k", type: "consonant", words: "cat, key, book", tip: "Cuống lưỡi chạm vòm mềm, bật hơi.", lips: "neutral", jaw: 0.3, tongue: [0.9, 0.05] },
  { ipa: "ɡ", type: "consonant", words: "goat, egg, big", tip: "Như /k/ nhưng rung cổ.", lips: "neutral", jaw: 0.3, tongue: [0.9, 0.05], voiced: true },
  { ipa: "f", type: "consonant", words: "fish, five, leaf", tip: "Răng trên chạm môi dưới, thổi hơi.", lips: "teeth", jaw: 0.1, tongue: [0.5, 0.6] },
  { ipa: "v", type: "consonant", words: "van, seven, five", tip: "Như /f/ nhưng rung cổ.", lips: "teeth", jaw: 0.1, tongue: [0.5, 0.6], voiced: true, hard: true },
  { ipa: "θ", type: "consonant", words: "three, thank, mouth", tip: "Đầu lưỡi giữa hai hàm răng, thổi hơi. Không đọc thành 'th' tiếng Việt.", lips: "neutral", jaw: 0.15, tongue: [0.02, 0.2], hard: true },
  { ipa: "ð", type: "consonant", words: "this, mother, they", tip: "Như /θ/ nhưng rung cổ. Không đọc thành d hay z.", lips: "neutral", jaw: 0.15, tongue: [0.02, 0.2], voiced: true, hard: true },
  { ipa: "s", type: "consonant", words: "sun, six, bus", tip: "Răng khép hờ, xì hơi như rắn.", lips: "spread", jaw: 0.05, tongue: [0.2, 0.12] },
  { ipa: "z", type: "consonant", words: "zebra, nose, is", tip: "Như /s/ nhưng rung như tiếng ong.", lips: "spread", jaw: 0.05, tongue: [0.2, 0.12], voiced: true, hard: true },
  { ipa: "ʃ", type: "consonant", words: "shoe, fish, she", tip: "Chu môi, 'suỵt' giữ im lặng.", lips: "round", jaw: 0.1, tongue: [0.35, 0.12], hard: true },
  { ipa: "ʒ", type: "consonant", words: "vision, measure, usually", tip: "Như /ʃ/ nhưng rung cổ.", lips: "round", jaw: 0.1, tongue: [0.35, 0.12], voiced: true, hard: true },
  { ipa: "tʃ", type: "consonant", words: "chair, chicken, watch", tip: "Bắt đầu như /t/ rồi bật sang /ʃ/.", lips: "round", jaw: 0.1, tongue: [0.25, 0.06], hard: true },
  { ipa: "dʒ", type: "consonant", words: "juice, jump, orange", tip: "Như /tʃ/ nhưng rung cổ.", lips: "round", jaw: 0.1, tongue: [0.25, 0.06], voiced: true, hard: true },
  { ipa: "h", type: "consonant", words: "hat, house, happy", tip: "Thở nhẹ ra.", lips: "neutral", jaw: 0.4, tongue: [0.5, 0.6] },
  { ipa: "m", type: "consonant", words: "moon, milk, mom", tip: "Mím môi, hơi ra mũi.", lips: "closed", jaw: 0, tongue: [0.5, 0.6], voiced: true },
  { ipa: "n", type: "consonant", words: "nose, nine, sun", tip: "Lưỡi chạm lợi trên, hơi ra mũi.", lips: "neutral", jaw: 0.15, tongue: [0.15, 0.05], voiced: true },
  { ipa: "ŋ", type: "consonant", words: "sing, pink, long", tip: "Như ng cuối từ trong 'mang'.", lips: "neutral", jaw: 0.3, tongue: [0.9, 0.05], voiced: true },
  { ipa: "l", type: "consonant", words: "lion, ball, blue", tip: "Đầu lưỡi chạm lợi trên, hơi qua hai bên.", lips: "neutral", jaw: 0.25, tongue: [0.12, 0.05], voiced: true, hard: true },
  { ipa: "r", type: "consonant", words: "red, rabbit, tree", tip: "Cong lưỡi về sau, không chạm vòm, môi hơi tròn.", lips: "round", jaw: 0.2, tongue: [0.45, 0.2], voiced: true, hard: true },
  { ipa: "w", type: "consonant", words: "water, one, queen", tip: "Chu môi như u rồi mở nhanh.", lips: "round", jaw: 0.15, tongue: [0.85, 0.15], voiced: true },
  { ipa: "j", type: "consonant", words: "yellow, yes, you", tip: "Lưỡi cao như i rồi trượt nhanh.", lips: "spread", jaw: 0.15, tongue: [0.3, 0.1], voiced: true },
];
export const MINIMAL_PAIRS: [string, string, string][] = [
  ["ship", "sheep", "/ɪ/ và /iː/"], ["sit", "seat", "/ɪ/ và /iː/"], ["bed", "bad", "/e/ và /æ/"], ["cap", "cup", "/æ/ và /ʌ/"], ["full", "fool", "/ʊ/ và /uː/"],
  ["three", "tree", "/θ/ và /t/"], ["think", "sink", "/θ/ và /s/"], ["they", "day", "/ð/ và /d/"], ["light", "right", "/l/ và /r/"], ["sheep", "cheap", "/ʃ/ và /tʃ/"],
  ["sue", "zoo", "/s/ và /z/"], ["fan", "van", "/f/ và /v/"], ["pin", "bin", "/p/ và /b/"], ["cat", "cap", "âm cuối /t/ và /p/"], ["rice", "rise", "âm cuối /s/ và /z/"],
];
export const STRESS: { word: string; parts: string[]; stress: number; vi: string }[] = [
  { word: "banana", parts: ["ba", "na", "na"], stress: 1, vi: "quả chuối" }, { word: "elephant", parts: ["el", "e", "phant"], stress: 0, vi: "con voi" }, { word: "computer", parts: ["com", "pu", "ter"], stress: 1, vi: "máy tính" },
  { word: "engineer", parts: ["en", "gi", "neer"], stress: 2, vi: "kỹ sư" }, { word: "hospital", parts: ["hos", "pi", "tal"], stress: 0, vi: "bệnh viện" }, { word: "tomorrow", parts: ["to", "mor", "row"], stress: 1, vi: "ngày mai" }, { word: "Vietnamese", parts: ["Viet", "na", "mese"], stress: 2, vi: "người/tiếng Việt" },
];
export const SPEECH_FLOW = {
  sentence: [["I WANT to GO to the BEACH.", "Nhấn từ mang nghĩa: want, go, beach. Các từ to, the lướt nhẹ."], ["She's NOT my SISTER, she's my FRIEND.", "Nhấn tương phản để sửa thông tin."], ["WHAT are you DOING?", "Từ để hỏi và động từ chính được nhấn."]],
  linking: [["an apple → a-napple", "Phụ âm cuối nối sang nguyên âm đầu."], ["turn off → tur-noff", "Nói liền như một từ."], ["next day → nex day", "/t/ giữa hai phụ âm thường bị lược."], ["did you → di-djoo", "/d/ + /j/ hòa thành /dʒ/."]],
  intonation: [["Are you ready? ↗", "Câu hỏi Yes/No: lên giọng."], ["Where do you live? ↘", "Câu hỏi Wh-: xuống giọng."], ["I like tea, ↗ coffee, ↗ and juice. ↘", "Liệt kê: lên, lên, rồi xuống."], ["Really? ↗  Really. ↘", "Cùng một từ, lên giọng là ngạc nhiên, xuống giọng là xác nhận."]],
  shadow: ["Good morning! How are you today?", "I usually have breakfast at seven.", "Could you tell me where the station is?", "I've been learning English for a few months, and I really enjoy it.", "If you practise a little every day, you'll be surprised by your progress."],
};
export const RIDDLES: { clue: string; vi: string; options: string[]; answer: number }[] = [
  { clue: "I am big and gray. I have a long nose.", vi: "Tôi to và xám. Tôi có cái mũi dài.", options: ["elephant", "frog", "cat"], answer: 0 }, { clue: "I am yellow. Monkeys love me.", vi: "Tôi màu vàng. Khỉ rất mê tôi.", options: ["apple", "banana", "grapes"], answer: 1 },
  { clue: "I have two hands but no fingers. I tell the time.", vi: "Tôi có hai 'tay' nhưng không có ngón. Tôi báo giờ.", options: ["door", "book", "clock"], answer: 2 }, { clue: "I am green. I can jump and swim.", vi: "Tôi màu xanh, biết nhảy và bơi.", options: ["frog", "dog", "horse"], answer: 0 },
  { clue: "You can see me at night. I am round and bright.", vi: "Bạn thấy tôi ban đêm. Tôi tròn và sáng.", options: ["sun", "moon", "ball"], answer: 1 }, { clue: "Use me in the rain. Then you stay dry.", vi: "Dùng tôi khi trời mưa để không bị ướt.", options: ["umbrella", "hat", "box"], answer: 0 },
  { clue: "I have pages but I am not a tree.", vi: "Tôi có nhiều trang nhưng không phải cái cây.", options: ["cup", "book", "bed"], answer: 1 }, { clue: "I am white. You drink me. Cows make me.", vi: "Tôi màu trắng, để uống. Bò tạo ra tôi.", options: ["water", "juice", "milk"], answer: 2 },
];
/** Kiểm tra đầu vào: 2 câu mỗi bậc; dừng khi sai cả hai câu của một bậc. */
export const PLACEMENT: { level: string; items: Exercise[] }[] = [
  { level: "pre-a1", items: [choice("Nghe và chọn hình đúng", "dog / *cat / fish", "cat - con mèo", "cat"), choice("Nghe và chọn hình đúng", "*apple / banana / egg", "apple - quả táo", "apple")] },
  { level: "a1", items: [choice("She ___ a teacher.", "am / *is / are", "She is."), choice("Nghe câu hỏi và chọn câu trả lời", "I'm fine. / *I'm from Vietnam. / It's blue.", "Where are you from?", "Where are you from?")] },
  { level: "a2", items: [choice("We ___ to the zoo yesterday.", "go / *went / goes", "Quá khứ đơn."), choice("This bag is ___ than that one.", "cheap / *cheaper / cheapest", "So sánh hơn.")] },
  { level: "b1", items: [choice("I ___ here since 2019.", "work / worked / *have worked", "Hiện tại hoàn thành."), choice("If it rains, we ___ at home.", "*will stay / stayed / would stay", "Điều kiện loại 1.")] },
  { level: "b2", items: [choice("He ___ have left already; his car is still here.", "mustn't / *can't / shouldn't", "Suy đoán phủ định."), choice("I'd rather you ___ smoke here.", "don't / *didn't / won't", "would rather + S + quá khứ đơn.")] },
  { level: "c1", items: [choice("Seldom ___ such a clear explanation.", "I have heard / *have I heard / I heard", "Đảo ngữ."), choice("The evidence, while limited, ___ a causal link.", "proves / *lends weight to / makes", "lends weight to = củng cố thêm.")] },
];
