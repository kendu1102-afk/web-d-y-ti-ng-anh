import type { Age, Level, Scenario } from "@/lib/types";

type O = [en: string, vi: string, ok: 0 | 1, feedback: string];
type T = [ai: string, vi: string, ...O[]];
const s = (id: string, level: Level, ages: Age[], emoji: string, title: string, titleVi: string, goal: string, turns: T[]): Scenario & { id: string; level: Level; ages: Age[] } => ({
  id, level, ages, emoji, title, titleVi, goal,
  turns: turns.map(([ai, vi, ...o]) => ({ ai, vi, options: o.map(([en, v, ok, feedback]) => ({ en, vi: v, ok: !!ok, feedback })) })),
});
const KID: Age[] = ["3-5", "6-8", "9-12", "13-17", "18+"], MID: Age[] = ["6-8", "9-12", "13-17", "18+"], TEEN: Age[] = ["13-17", "18+"], ADULT: Age[] = ["18+"], TRIP: Age[] = ["9-12", "13-17", "18+"];

export const SCENARIOS = [
  s("meet", "pre-a1", KID, "👋", "Meeting a new friend", "Làm quen", "Chào và nói tên", [
    ["Hello! How are you?", "Xin chào! Bạn khỏe không?", ["I'm fine, thank you!", "Mình khỏe, cảm ơn!", 1, "Tuyệt! Đó là câu trả lời quen thuộc nhất."], ["I'm a banana!", "Mình là quả chuối!", 0, "Vui quá! Nhưng bạn ấy hỏi con có khỏe không."]],
    ["I'm Foxy. What's your name?", "Mình là Foxy. Bạn tên gì?", ["My name is Mimi.", "Mình tên là Mimi.", 1, "Đúng rồi! Trên mạng con nhớ chỉ dùng biệt danh nhé."], ["I'm seven.", "Mình bảy tuổi.", 0, "Câu này nói tuổi. Foxy đang hỏi tên."]],
    ["Nice to meet you!", "Rất vui được gặp bạn!", ["Nice to meet you, too!", "Mình cũng rất vui!", 1, "Hoàn hảo! too nghĩa là 'cũng'."], ["Good night!", "Chúc ngủ ngon!", 0, "Good night dùng trước khi đi ngủ."]],
  ]),
  s("introduce", "a1", MID, "🙋", "Introducing yourself", "Giới thiệu bản thân", "Nói về sở thích, quê quán", [
    ["Hi! Where are you from?", "Chào! Bạn từ đâu đến?", ["I'm from Vietnam.", "Mình đến từ Việt Nam.", 1, "Đúng! be from + nơi."], ["I from Vietnam.", "(thiếu am)", 0, "Thiếu động từ to be: I'm from Vietnam."]],
    ["Cool! What do you like doing?", "Hay quá! Bạn thích làm gì?", ["I like playing football.", "Mình thích đá bóng.", 1, "like + V-ing để nói sở thích."], ["I like play football.", "(sai dạng động từ)", 0, "Sau like dùng playing hoặc to play."]],
    ["Me too! Do you play every day?", "Mình cũng thế! Bạn chơi mỗi ngày à?", ["No, only at the weekend.", "Không, chỉ cuối tuần.", 1, "Trả lời ngắn và thêm chi tiết, rất tự nhiên!"], ["Yes, I am.", "(sai trợ động từ)", 0, "Câu hỏi với Do trả lời bằng do: Yes, I do."]],
  ]),
  s("shopping", "a1", MID, "🛍️", "At the shop", "Mua sắm", "Hỏi giá, chọn cỡ", [
    ["Hello! Can I help you?", "Xin chào! Tôi giúp gì được?", ["Yes, I'm looking for a T-shirt.", "Vâng, tôi tìm áo phông.", 1, "I'm looking for... là mẫu câu rất hữu ích."], ["No help.", "(cộc lốc)", 0, "Nếu chỉ xem, nói: No, thanks. I'm just looking."]],
    ["What size are you?", "Bạn mặc cỡ nào?", ["Medium, please.", "Cỡ vừa ạ.", 1, "Ngắn gọn và lịch sự."], ["I'm hungry.", "Tôi đói.", 0, "size là cỡ quần áo."]],
    ["Here you are. It's fifteen dollars.", "Của bạn đây. Mười lăm đô.", ["Great, I'll take it.", "Tốt, tôi lấy cái này.", 1, "Đúng mẫu câu khi quyết định mua."], ["I will eat it.", "Tôi sẽ ăn nó.", 0, "Áo thì không ăn được! Dùng: I'll take it."]],
  ]),
  s("restaurant", "a1", MID, "🍽️", "Ordering food", "Gọi món", "Gọi món lịch sự", [
    ["Good evening! Are you ready to order?", "Chào buổi tối! Bạn gọi món chưa?", ["Yes, I'd like the noodles, please.", "Rồi, cho tôi mì.", 1, "I'd like ... please rất lịch sự."], ["Give me noodles.", "Đưa mì đây.", 0, "Nghe như ra lệnh. Dùng I'd like..., please."]],
    ["Anything to drink?", "Bạn uống gì?", ["Just water, thanks.", "Nước lọc thôi, cảm ơn.", 1, "Tự nhiên như người bản ngữ!"], ["Yes, I drink.", "Vâng, tôi uống.", 0, "Hãy nói tên đồ uống bạn muốn."]],
    ["How was everything?", "Món ăn thế nào ạ?", ["Delicious! Can we have the bill, please?", "Ngon lắm! Cho xin hóa đơn.", 1, "Khen rồi xin hóa đơn, rất tốt."], ["It was hungry.", "(sai nghĩa)", 0, "hungry là đói. Khen món: It was delicious."]],
  ]),
  s("school", "a1", ["6-8", "9-12", "13-17"], "🏫", "At school", "Ở trường học", "Hỏi xin, nhờ giúp trong lớp", [
    ["Good morning, class! Open your books, please.", "Chào cả lớp! Mở sách ra nào.", ["Excuse me, which page?", "Cô ơi, trang mấy ạ?", 1, "Hỏi lại lịch sự khi chưa rõ!"], ["I don't book.", "(sai)", 0, "Nếu quên sách: I don't have my book."]],
    ["Page ten. Do you understand?", "Trang mười. Em hiểu chưa?", ["Can you say that again, please?", "Cô nói lại được không ạ?", 1, "Câu này cứu bạn trong mọi lớp học."], ["I not understand.", "(thiếu trợ động từ)", 0, "Đúng là: I don't understand."]],
  ]),
  s("airport", "a2", TRIP, "🛫", "At the airport", "Ở sân bay", "Làm thủ tục bay", [
    ["Good morning. May I see your passport, please?", "Chào buổi sáng. Cho tôi xem hộ chiếu?", ["Sure, here you are.", "Vâng, đây ạ.", 1, "here you are khi đưa đồ."], ["Yes, you may see.", "(không tự nhiên)", 0, "Đúng ngữ pháp nhưng không tự nhiên. Nói: Here you are."]],
    ["How many bags are you checking in?", "Bạn gửi mấy kiện?", ["Just one. This is my carry-on.", "Một thôi. Đây là hành lý xách tay.", 1, "carry-on = hành lý xách tay."], ["I check my bag yesterday.", "(sai thì, sai nghĩa)", 0, "check in a bag là gửi hành lý, hãy nói số kiện."]],
    ["Would you like a window or an aisle seat?", "Ghế cửa sổ hay lối đi?", ["A window seat, please.", "Ghế cửa sổ ạ.", 1, "aisle đọc /aɪl/, chữ s câm."], ["Yes, please.", "Vâng.", 0, "Câu hỏi lựa chọn phải chọn một."]],
  ]),
  s("hotel", "a2", TEEN, "🏨", "Checking in at a hotel", "Nhận phòng khách sạn", "Nhận phòng, hỏi tiện ích", [
    ["Welcome! Do you have a reservation?", "Chào mừng! Bạn đã đặt phòng chưa?", ["Yes, it's under the name Nam.", "Rồi, tên Nam.", 1, "under the name... là cách nói chuẩn."], ["Yes, I reserve you.", "(sai nghĩa)", 0, "Nói: I have a reservation under the name..."]],
    ["You're in room 305. Anything else?", "Phòng 305. Bạn cần gì thêm?", ["What time is breakfast?", "Ăn sáng lúc mấy giờ?", 1, "Câu hỏi thực tế và đúng."], ["When breakfast time?", "(thiếu động từ)", 0, "Thiếu is: What time is breakfast?"]],
    ["From six thirty to ten.", "Từ 6:30 đến 10 giờ.", ["Perfect. Could I have the Wi-Fi password, please?", "Tuyệt. Cho xin mật khẩu Wi-Fi?", 1, "Could I have... lịch sự hơn Can I have."], ["Give Wi-Fi.", "Đưa Wi-Fi.", 0, "Hơi cộc. Dùng Could I have..., please?"]],
  ]),
  s("hospital", "a2", TRIP, "🏥", "Seeing a doctor", "Khám bệnh", "Mô tả triệu chứng", [
    ["What seems to be the problem?", "Bạn thấy thế nào?", ["I have a headache and a fever.", "Tôi đau đầu và sốt.", 1, "have a + triệu chứng."], ["My head is hurt very much pain.", "(rối cấu trúc)", 0, "Đơn giản: I have a bad headache."]],
    ["How long have you had it?", "Bạn bị bao lâu rồi?", ["Since yesterday morning.", "Từ sáng hôm qua.", 1, "since + mốc thời gian."], ["Since two days.", "(sai giới từ)", 0, "Khoảng thời gian dùng for: For two days."]],
    ["Are you allergic to any medicine?", "Bạn dị ứng thuốc nào không?", ["Not that I know of.", "Theo tôi biết thì không.", 1, "Cách nói rất tự nhiên."], ["I like medicine.", "Tôi thích thuốc.", 0, "allergic = dị ứng. Thông tin này rất quan trọng khi khám thật."]],
  ]),
  s("travel", "a2", TRIP, "🧭", "Asking for travel advice", "Du lịch", "Xin lời khuyên khi du lịch", [
    ["Hi! Is this your first time in the city?", "Đây là lần đầu bạn đến à?", ["Yes, it is. What should I see first?", "Vâng. Tôi nên xem gì trước?", 1, "should để xin lời khuyên."], ["Yes, I first.", "(sai)", 0, "Trả lời: Yes, it is."]],
    ["You should visit the old market. It's amazing.", "Bạn nên đến chợ cổ. Tuyệt lắm.", ["Sounds great! How do I get there?", "Nghe hay! Đến đó thế nào?", 1, "Sounds great! là phản hồi tự nhiên."], ["Where market?", "(thiếu)", 0, "Câu đủ: Where is the market?"]],
  ]),
  s("smalltalk", "b1", TEEN, "☕", "Small talk", "Giao tiếp đời thường", "Bắt chuyện và giữ hội thoại", [
    ["Hey! Got any plans for the weekend?", "Cuối tuần có kế hoạch gì không?", ["I'm thinking of going hiking. How about you?", "Tôi định đi leo núi. Còn bạn?", 1, "Trả lời rồi hỏi lại giúp hội thoại tiếp diễn."], ["No.", "Không.", 0, "Đúng nhưng làm tắt hội thoại. Thêm chi tiết hoặc hỏi lại."]],
    ["Nice! I'll probably just catch up on some sleep.", "Hay đấy! Tôi chắc chỉ ngủ bù.", ["Sounds like you've had a long week.", "Có vẻ bạn vừa qua một tuần dài.", 1, "Phản hồi đồng cảm, rất tự nhiên!"], ["Sleep is catching?", "(hiểu nhầm)", 0, "catch up on sleep = ngủ bù."]],
  ]),
  s("interview", "b1", ADULT, "💼", "Job interview", "Phỏng vấn xin việc", "Trả lời có bằng chứng", [
    ["Thanks for coming in. Could you tell me about yourself?", "Hãy giới thiệu về bạn.", ["I'm a project coordinator with six years of experience in construction.", "Tôi là điều phối dự án với sáu năm kinh nghiệm xây dựng.", 1, "Ngắn, liên quan công việc, có con số."], ["I was born in 1990 and I have two sisters.", "Tôi sinh năm 1990 và có hai chị em.", 0, "Đúng ngữ pháp nhưng không liên quan. Hãy tập trung vào kinh nghiệm."]],
    ["What would you say is your greatest weakness?", "Điểm yếu lớn nhất?", ["I used to take on too much myself, so now I delegate and check in weekly.", "Tôi từng ôm việc, nên giờ tôi giao việc và kiểm tra hằng tuần.", 1, "Thành thật và cho thấy đã cải thiện."], ["I have no weakness.", "Tôi không có điểm yếu.", 0, "Nghe thiếu thực tế. Nêu một điểm và cách bạn khắc phục."]],
    ["Do you have any questions for us?", "Bạn có câu hỏi nào không?", ["Yes. What does success look like in this role?", "Có. Thế nào là thành công ở vị trí này?", 1, "Câu hỏi xuất sắc."], ["No, I know everything.", "Không, tôi biết hết.", 0, "Luôn chuẩn bị 1-2 câu hỏi."]],
  ]),
  s("meeting", "b1", ADULT, "📊", "Team meeting", "Họp công ty", "Báo cáo tiến độ, xin làm rõ", [
    ["Could you give us a quick update on the project?", "Cập nhật nhanh về dự án?", ["Sure. We're on track, but the material delivery is two days late.", "Vâng. Đúng tiến độ, nhưng vật tư giao trễ hai ngày.", 1, "on track = đúng tiến độ. Báo cả rủi ro là tốt."], ["Project is go good.", "(sai ngữ pháp)", 0, "Nói: The project is going well."]],
    ["Will that affect the deadline?", "Có ảnh hưởng hạn chót không?", ["It shouldn't. We've rescheduled two tasks to make up the time.", "Không đâu. Chúng tôi đã dời hai việc để bù thời gian.", 1, "Nêu biện pháp xử lý, rất chuyên nghiệp."], ["I don't know.", "Tôi không biết.", 0, "Thêm cam kết: I'll check and get back to you by noon."]],
  ]),
  s("presentation", "b2", ADULT, "🎤", "Giving a presentation", "Thuyết trình", "Mở đầu, chuyển ý, trả lời", [
    ["We're ready when you are.", "Chúng tôi sẵn sàng.", ["Good morning. Today I'd like to walk you through our results.", "Hôm nay tôi xin trình bày kết quả.", 1, "walk you through = trình bày từng bước."], ["Hello, I present now.", "(cụt)", 0, "Thử: Today I'd like to talk about..."]],
    ["Sorry, could you go back to the previous chart?", "Quay lại biểu đồ trước được không?", ["Of course. As you can see, costs fell by eight percent.", "Tất nhiên. Như quý vị thấy, chi phí giảm 8%.", 1, "fell BY 8% = giảm đi 8%; TO 8% = xuống còn 8%."], ["Costs fell to eight percent, I mean down eight.", "(nhầm by/to)", 0, "Giảm một lượng dùng by: fell by eight percent."]],
  ]),
  s("negotiation", "b2", ADULT, "🤝", "Negotiating a contract", "Đàm phán", "Nêu điều kiện, nhượng bộ có đổi lại", [
    ["Our best price is fifty thousand.", "Giá tốt nhất là 50 nghìn.", ["I appreciate that. If we paid upfront, could you bring it down?", "Tôi ghi nhận. Nếu chúng tôi trả trước, anh giảm được không?", 1, "Đề nghị có điều kiện đổi lại: If we..., could you...?"], ["Too expensive. Reduce.", "Đắt quá. Giảm đi.", 0, "Dễ gây căng thẳng. Đưa ra điều kiện đổi lại."]],
    ["We could do forty-six, with payment within ten days.", "46 nghìn, trả trong 10 ngày.", ["That sounds reasonable. Could you put it in writing?", "Hợp lý. Anh gửi văn bản được không?", 1, "Luôn xác nhận bằng văn bản."], ["OK bye.", "OK chào.", 0, "Hãy chốt lại điều khoản trước khi kết thúc."]],
  ]),
  s("debate", "c1", TEEN, "⚖️", "A friendly debate", "Tranh luận", "Phản biện và nhượng bộ một phần", [
    ["I'd argue that homework does more harm than good.", "Tôi cho rằng bài tập về nhà hại nhiều hơn lợi.", ["That may be true for young children, but the picture is less clear for teenagers.", "Có thể đúng với trẻ nhỏ, nhưng với thiếu niên thì chưa rõ.", 1, "Nhượng bộ một phần rồi giới hạn phạm vi: rất thuyết phục."], ["You are wrong, homework is good.", "Bạn sai rồi.", 0, "Tấn công người nói. Hãy phản biện lập luận."]],
    ["But surely stress outweighs any benefit?", "Nhưng căng thẳng chắc chắn lớn hơn lợi ích?", ["Granted, but isn't that an argument for better homework rather than none?", "Đồng ý, nhưng đó chẳng phải lý do để có bài tập tốt hơn thay vì bỏ hẳn?", 1, "Granted + câu hỏi tu từ xoay hướng lập luận."], ["Stress is not real.", "Căng thẳng không có thật.", 0, "Khẳng định cực đoan làm yếu lập luận."]],
  ]),
];
