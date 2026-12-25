import type { Level } from "@/lib/types";

export type LevelInfo = {
  code: Level; name: string; title: string; status: "full" | "sample"; outcomes: string[];
  grammar: string[]; pronunciation: string[]; listening: string; speaking: string; reading: string; writing: string;
  topics: string[]; planned: string[]; pass: string; hours: string;
};
/** status = "full": đủ bài để học hết cấp theo lộ trình cốt lõi; "sample": mới có bài mẫu, phần còn lại đang biên soạn (planned). */
export const LEVEL_INFO: LevelInfo[] = [
  { code: "pre-a1", name: "Pre-A1", title: "Hoàn toàn mất gốc", status: "full",
    outcomes: ["Nhận biết chữ cái và âm đầu", "Nghe hiểu và nói được khoảng 100 từ quen thuộc", "Chào hỏi, nói tên, tuổi bằng câu ngắn"],
    grammar: ["This is... / It's...", "I am...", "I like...", "Số ít và số nhiều"], pronunciation: ["Âm đầu của từ", "Âm cuối /t/ /k/ /s/", "/æ/ và /e/"],
    listening: "Nghe từ và câu 2-5 từ, chọn hình", speaking: "Nhắc lại, trả lời một từ hoặc câu ngắn", reading: "Nhận mặt chữ, đọc từ đơn", writing: "Ghép chữ cái thành từ",
    topics: ["Chữ cái", "Màu sắc", "Số đếm", "Động vật", "Trái cây", "Chào hỏi", "Gia đình", "Đồ vật", "Hành động"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "30-60 giờ tham khảo" },
  { code: "a1", name: "A1", title: "Beginner - Cơ bản", status: "full",
    outcomes: ["Giới thiệu bản thân và hỏi người khác", "Nói về thói quen, nhà cửa, ăn uống, thời gian", "Mua sắm, gọi món, hỏi đường đơn giản"],
    grammar: ["Động từ to be", "Hiện tại đơn", "There is / There are", "Can / Can't", "Hiện tại tiếp diễn", "Giới từ nơi chốn"], pronunciation: ["-teen và -ty", "Âm cuối -s", "/θ/ và /ð/", "Trọng âm từ"],
    listening: "Hội thoại ngắn, nói chậm và rõ", speaking: "Hỏi đáp về nhu cầu hằng ngày", reading: "Đoạn văn 40-80 từ, bảng hiệu, thực đơn", writing: "Viết 3-5 câu về bản thân",
    topics: ["Bản thân", "Số và tuổi", "Thời gian", "Ngày thường", "Nhà cửa", "Đồ ăn", "Khả năng", "Mua sắm", "Đường đi"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "90-100 giờ tham khảo" },
  { code: "a2", name: "A2", title: "Elementary - Sơ cấp", status: "full",
    outcomes: ["Kể chuyện đã xảy ra và thói quen ngày xưa", "Nói kế hoạch, dự đoán, lời khuyên, nội quy", "Xử lý tình huống du lịch, khám bệnh, gọi điện hẹn gặp"],
    grammar: ["Quá khứ đơn", "Quá khứ tiếp diễn", "Used to", "Be going to và will", "So sánh hơn và nhất", "Much / many / a few / a little", "Should, have to, must", "Tính từ -ed và -ing"], pronunciation: ["Đuôi -ed /t/ /d/ /ɪd/", "Nối âm cơ bản", "Dạng yếu: than, of, was", "used to, have to, going to"],
    listening: "Thông báo, bản tin thời tiết, hội thoại đời thường", speaking: "Kể lại sự việc 1 phút", reading: "Email, nội quy, bài ngắn 60-90 từ", writing: "Email, tin nhắn, đoạn kể 50-90 từ",
    topics: ["Du lịch", "Kế hoạch", "Thời tiết", "Thành phố", "Nấu ăn", "Sức khỏe", "Phim ảnh", "Tuổi thơ", "Nội quy", "Gọi điện", "Kể chuyện", "Tết"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "180-200 giờ tích lũy tham khảo" },
  { code: "b1", name: "B1", title: "Intermediate - Trung cấp", status: "full",
    outcomes: ["Nêu ý kiến, lý do và giải pháp", "Kể trải nghiệm, ước mơ, câu chuyện có trình tự", "Phỏng vấn, viết email công việc, khiếu nại, thuyết trình 2 phút"],
    grammar: ["Hiện tại hoàn thành (đơn và tiếp diễn)", "Quá khứ hoàn thành", "Câu điều kiện 1 và 2", "Câu bị động", "Mệnh đề quan hệ", "Câu tường thuật, câu hỏi gián tiếp", "V-ing và to V", "Too, enough", "Từ nối"], pronunciation: ["Trọng âm từ có đuôi -tion", "Dạng rút gọn 'd, 've", "Ngắt nhóm ý, trọng âm câu", "Ngữ điệu lịch sự"],
    listening: "Lời khuyên, thông báo, bài nói ngắn", speaking: "Trình bày 2 phút", reading: "Bài đọc, email khoảng 90-150 từ", writing: "Email, đoạn ý kiến, câu chuyện 100-150 từ",
    topics: ["Phỏng vấn", "Ước mơ", "Môi trường", "Email", "Quy trình", "Tin giả", "Con người", "Công nghệ", "Học tập", "Khiếu nại", "Kể chuyện", "Thuyết trình"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "350-400 giờ tích lũy tham khảo" },
  { code: "b2", name: "B2", title: "Upper Intermediate - Trung cao cấp", status: "full",
    outcomes: ["Thảo luận, phản biện, đàm phán lịch sự", "Trình bày số liệu, viết biên bản họp, báo cáo sự cố", "Hiểu ý chính bài dài và viết bài luận có cấu trúc"],
    grammar: ["Động từ khuyết thiếu suy đoán và should have", "Điều kiện loại 3, hỗn hợp, provided that", "Động từ tường thuật", "Bị động tường thuật (is said to)", "Have something done", "Tương lai tiếp diễn, hoàn thành", "Cụm động từ", "Từ nối tương phản", "Mệnh đề phân từ"], pronunciation: ["Dạng yếu: would have, should have", "Nhấn mạnh tương phản", "Trọng âm danh từ và động từ (increase)", "Nối âm trong cụm động từ"],
    listening: "Thông tin trong họp, thuyết trình, tranh luận", speaking: "Họp nhóm, thương lượng", reading: "Báo cáo, bài phân tích khoảng 150-190 từ", writing: "Email, biên bản, bài luận 150-250 từ",
    topics: ["Họp hành", "Đàm phán", "Số liệu", "Biên bản", "Giáo dục", "Tiếc nuối", "Sự cố", "Sửa nhà", "Thành ngữ", "Tương lai", "Di sản", "Bài luận"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "500-600 giờ tích lũy tham khảo" },
  { code: "c1", name: "C1", title: "Advanced - Cao cấp", status: "full",
    outcomes: ["Diễn đạt linh hoạt, điều chỉnh độ chắc chắn", "Hiểu hàm ý, giọng điệu", "Trả lời chất vấn, đọc hợp đồng, viết đề xuất rõ ràng"],
    grammar: ["Hedging", "Đảo ngữ", "Câu chẻ", "Danh hóa", "Giữ khoảng cách lịch sự", "Thức giả định", "Điều kiện nâng cao", "Tỉnh lược, thay thế", "Văn phong hợp đồng", "Tương lai trong quá khứ", "Kết hợp từ", "Liên kết văn bản"], pronunciation: ["Ngữ điệu xuống-lên và hàm ý", "Ngắt nhóm ý khi kể chuyện, diễn thuyết", "Trọng âm đổi khi danh hóa", "Trọng âm trong cụm từ"],
    listening: "Hàm ý, thông tin trong câu phức", speaking: "Phát biểu, trả lời chất vấn, góp ý", reading: "Bài học thuật, hợp đồng, truyện khoảng 170-230 từ", writing: "Đề xuất, giải trình, bài luận 200-280 từ",
    topics: ["Học thuật", "Diễn thuyết", "Chất vấn", "Nghiên cứu", "Ẩn ý", "Lãnh đạo", "Đạo đức", "Văn hóa", "Hợp đồng", "Kể chuyện", "Kết hợp từ", "Đề xuất"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "700-800 giờ tích lũy tham khảo" },
  { code: "c2", name: "C2", title: "Proficiency - Thành thạo", status: "full",
    outcomes: ["Hiểu hàm ý, mỉa mai, chơi chữ", "Diễn đạt chính xác sắc thái tinh tế", "Tổng hợp, tranh luận và phê bình chủ đề phức tạp"],
    grammar: ["Nói giảm bằng phủ định", "Cấu trúc tu từ", "Súc tích", "Nhượng bộ nâng cao", "Giả định trong thành ngữ", "Lời gián tiếp tự do", "Cấu tạo từ", "Sắc thái tình thái", "Mơ hồ cấu trúc", "Điểm nhấn cuối câu", "Động từ dẫn và lập trường", "Chuyển văn phong"], pronunciation: ["Khoảng ngắt có chủ đích", "Nhịp bộ ba", "Trọng âm khi thêm phụ tố", "Trọng âm phân biệt nghĩa"],
    listening: "Mỉa mai, nói tránh, nghĩa kép", speaking: "Tranh luận, đàm phán, kể chuyện cười", reading: "Tiểu luận, truyện, phê bình khoảng 200-250 từ", writing: "Bài phân tích, tổng hợp, phê bình 250-400 từ",
    topics: ["Ngữ dụng", "Diễn văn", "Biên tập", "Chính sách", "Triết học", "Văn học", "Ngôn ngữ", "Đàm phán", "Hài hước", "Dịch thuật", "Tổng hợp nguồn", "Phê bình"], planned: [],
    pass: "Hoàn thành ít nhất 80% bài học và đạt từ 70% bài kiểm tra cuối cấp", hours: "1000+ giờ tích lũy tham khảo" },
];

export const REGIONS = [
  { id: "letters", name: "Khu rừng chữ cái", en: "Letter Forest", emoji: "🌳", x: 13, y: 78, color: "#4caf7a" },
  { id: "colors", name: "Thành phố màu sắc", en: "Color City", emoji: "🌈", x: 34, y: 84, color: "#f28cb1" },
  { id: "farm", name: "Trang trại động vật", en: "Animal Farm", emoji: "🚜", x: 57, y: 78, color: "#e8a33d" },
  { id: "garden", name: "Vườn trái cây", en: "Fruit Garden", emoji: "🍎", x: 82, y: 72, color: "#e4604e" },
  { id: "village", name: "Ngôi làng hội thoại", en: "Talking Village", emoji: "🏡", x: 70, y: 50, color: "#8e7cc3" },
  { id: "ocean", name: "Đại dương từ vựng", en: "Word Ocean", emoji: "🐳", x: 42, y: 54, color: "#3d9bd1" },
  { id: "castle", name: "Lâu đài ngữ pháp", en: "Grammar Castle", emoji: "🏰", x: 16, y: 44, color: "#a3785a" },
  { id: "airport", name: "Sân bay du lịch", en: "Travel Airport", emoji: "🛫", x: 36, y: 22, color: "#2fa8a0" },
  { id: "city", name: "Thành phố giao tiếp nâng cao", en: "Expert City", emoji: "🌆", x: 74, y: 20, color: "#5468c4" },
];
