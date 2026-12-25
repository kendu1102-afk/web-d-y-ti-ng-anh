import type { Lesson } from "@/lib/types";
import { choice, dialog, fill, order, pairs, typed, words } from "./build";

/** Bài a2, b1, b2 mở đầu cấp A2, B1, B2 (các bài sau ở lessons-a2.ts, lessons-b1.ts, lessons-b2.ts); C1-C2 mỗi cấp một bài mẫu. Danh sách bài đang biên soạn nằm ở levels.ts (planned). */
export const UPPER: Record<"a2" | "b1" | "b2" | "c1" | "c2", Lesson & { id: string }> = {
  a2: {
    id: "a2-last-trip", title: "My Last Trip", titleVi: "Chuyến đi vừa rồi", topic: "Du lịch, quá khứ đơn", region: "airport", minutes: 18, grammar: "past-simple",
    goals: ["Kể chuyện bằng quá khứ đơn", "Đọc đúng đuôi -ed", "Đặt câu hỏi với did"],
    explainVi: ["Quá khứ đơn: động từ có quy tắc thêm -ed (visited), bất quy tắc phải nhớ (go → went, see → saw).", "Câu hỏi và phủ định dùng did / didn't + nguyên mẫu: Did you go? I didn't see it."],
    examples: pairs(`We went to Hoi An last summer.|Hè trước chúng tôi đến Hội An.\nI didn't take many photos.|Tôi không chụp nhiều ảnh.`),
    words: words(`suitcase|va li|/ˈsuːt.keɪs/|🧳|I packed my suitcase.|Tôi xếp va li.
passport|hộ chiếu|/ˈpɑːs.pɔːt/|🛂|He lost his passport.|Anh ấy mất hộ chiếu.
flight|chuyến bay|/flaɪt/|✈️|Our flight was late.|Chuyến bay của chúng tôi trễ.
beach|bãi biển|/biːtʃ/|🏖️|We walked on the beach.|Chúng tôi đi dạo bãi biển.
ticket|vé|/ˈtɪk.ɪt/|🎫|I bought two tickets.|Tôi mua hai vé.
camera|máy ảnh|/ˈkæm.rə/|📷|She forgot her camera.|Cô ấy quên máy ảnh.`),
    pronunciation: "-ed đọc /t/ sau âm vô thanh (walked), /d/ sau âm hữu thanh (stayed), /ɪd/ chỉ sau t và d (visited, needed).",
    dialog: dialog(`A|How was your holiday?|Kỳ nghỉ thế nào?\nB|Amazing! We went to Phu Quoc.|Tuyệt! Chúng tôi đến Phú Quốc.\nA|Did you stay in a hotel?|Bạn ở khách sạn à?\nB|No, we didn't. We rented a small house by the sea.|Không. Chúng tôi thuê nhà nhỏ sát biển.\nA|Sounds great! What did you like most?|Nghe tuyệt! Bạn thích gì nhất?\nB|The food. I ate seafood every day!|Đồ ăn. Ngày nào tôi cũng ăn hải sản!`),
    exercises: [fill("We ___ to the beach yesterday.", "go / *went / gone", "Quá khứ của go là went."), fill("Did you ___ the museum?", "visited / *visit", "Sau did dùng nguyên mẫu."), choice("Đuôi -ed nào đọc /ɪd/?", "walked / stayed / *visited", "visit kết thúc bằng /t/ nên -ed đọc /ɪd/."), order("Tôi không mua vé.", "I did not buy a ticket", "did not + nguyên mẫu."), typed("Viết tiếng Anh: Chuyến bay của chúng tôi bị trễ. (dùng was)", "Our flight was late / Our flight was delayed", "was + tính từ mô tả tình trạng trong quá khứ.")],
    speaking: ["We went to the beach.", "Did you stay in a hotel?", "I visited my grandparents."], interests: ["travel"],
    reading: { text: "Last July, Mai travelled alone for the first time. She took a night train to Hue. At first she was nervous, but a kind woman next to her shared some fruit and told funny stories. In the morning, they said goodbye at the station. Mai didn't see the woman again, but she still remembers her smile.", vi: "Tháng Bảy năm ngoái, Mai đi du lịch một mình lần đầu. Cô đi tàu đêm đến Huế. Ban đầu cô lo lắng, nhưng một phụ nữ tốt bụng ngồi cạnh chia trái cây và kể chuyện vui. Buổi sáng, họ chào nhau ở nhà ga. Mai không gặp lại người ấy nữa, nhưng vẫn nhớ nụ cười của bà." },
    writing: "Viết 60-80 từ kể về một chuyến đi. Dùng ít nhất 5 động từ quá khứ.",
  },
  b1: {
    id: "b1-interview", title: "Tell me about yourself", titleVi: "Phỏng vấn xin việc", topic: "Công việc, hiện tại hoàn thành", region: "city", minutes: 25, grammar: "present-perfect",
    goals: ["Nói về kinh nghiệm bằng hiện tại hoàn thành", "Trả lời câu hỏi phỏng vấn có cấu trúc", "Nêu điểm mạnh kèm bằng chứng"],
    explainVi: ["have/has + V3 cho kinh nghiệm tính đến nay: I've managed three projects. Có mốc quá khứ rõ thì dùng quá khứ đơn: I managed it in 2022.", "Công thức STAR: Situation (bối cảnh), Task (nhiệm vụ), Action (hành động), Result (kết quả)."],
    examples: pairs(`I've worked in construction for eight years.|Tôi đã làm trong ngành xây dựng tám năm.\nI've never missed a deadline.|Tôi chưa từng trễ hạn.`),
    words: words(`experience|kinh nghiệm|/ɪkˈspɪə.ri.əns/|📈|I have five years of experience.|Tôi có năm năm kinh nghiệm.
strength|điểm mạnh|/streŋθ/|💪|My main strength is planning.|Điểm mạnh chính của tôi là lập kế hoạch.
deadline|hạn chót|/ˈded.laɪn/|⏳|We met the deadline.|Chúng tôi kịp hạn.
team|đội, nhóm|/tiːm/|👥|I led a team of ten.|Tôi dẫn dắt nhóm mười người.
achieve|đạt được|/əˈtʃiːv/|🏆|What have you achieved?|Bạn đã đạt được gì?
salary|lương|/ˈsæl.ər.i/|💰|Could we discuss the salary?|Ta có thể trao đổi về lương không?`),
    dialog: dialog(`A|Tell me about yourself.|Hãy giới thiệu về bạn.\nB|I'm a site engineer. I've worked on road projects for six years.|Tôi là kỹ sư hiện trường. Tôi đã làm các dự án đường sáu năm.\nA|What's your biggest strength?|Điểm mạnh nhất của bạn?\nB|I solve problems calmly. Last year, heavy rain stopped our work, so I changed the schedule and we still finished on time.|Tôi bình tĩnh giải quyết vấn đề. Năm ngoái mưa lớn làm dừng thi công, tôi điều chỉnh tiến độ và vẫn xong đúng hạn.\nA|Impressive. Do you have any questions for us?|Ấn tượng. Bạn có câu hỏi nào không?\nB|Yes. How do you support new team members?|Có. Công ty hỗ trợ người mới thế nào?`),
    exercises: [fill("I ___ here since 2020.", "work / worked / *have worked", "since + mốc và còn tiếp diễn: hiện tại hoàn thành."), fill("I ___ my degree in 2015.", "have finished / *finished", "Có mốc quá khứ rõ (in 2015): quá khứ đơn."), choice("Câu trả lời nào thuyết phục hơn?", "I'm very good at everything. / *I led a team of ten and we finished two weeks early.", "Bằng chứng cụ thể thuyết phục hơn lời khen chung."), order("Tôi chưa bao giờ trễ hạn.", "I have never missed a deadline", "have + never + V3."), typed("Viết tiếng Anh: Tôi có năm năm kinh nghiệm.", "I have five years of experience / I have 5 years of experience / I've got five years of experience", "five years of experience; experience ở đây không đếm được.")],
    speaking: ["I've worked on road projects for six years.", "My main strength is planning.", "How do you support new team members?"], interests: ["work"],
    writing: "Viết 100-120 từ trả lời: Describe a problem you solved at work or school. Theo cấu trúc STAR.",
  },
  b2: {
    id: "b2-disagree", title: "I see your point, but...", titleVi: "Phản biện lịch sự trong cuộc họp", topic: "Thảo luận, đàm phán", region: "city", minutes: 30, grammar: "modals-speculation",
    goals: ["Không đồng ý mà vẫn giữ hòa khí", "Đưa phương án thay thế", "Dùng might, could để giảm nhẹ"],
    explainVi: ["Công thức 3 bước: ghi nhận (I see your point) → lo ngại (My concern is...) → đề xuất (What if we...?).", "You are wrong rất nặng. Người bản ngữ thường nói I'm not sure that would work hoặc I see it slightly differently."],
    examples: pairs(`I take your point, but the budget is limited.|Tôi hiểu ý anh, nhưng ngân sách có hạn.\nWhat if we split it into two phases?|Hay ta chia thành hai giai đoạn?`),
    words: words(`concern|mối lo ngại|/kənˈsɜːn/|🤔|My main concern is safety.|Lo ngại chính của tôi là an toàn.
compromise|thỏa hiệp|/ˈkɒm.prə.maɪz/|🤝|We reached a compromise.|Chúng tôi đạt được thỏa hiệp.
budget|ngân sách|/ˈbʌdʒ.ɪt/|💰|We're over budget.|Chúng ta vượt ngân sách.
feasible|khả thi|/ˈfiː.zə.bəl/|✅|Is that feasible by June?|Đến tháng Sáu có khả thi không?
postpone|hoãn lại|/pəʊstˈpəʊn/|📆|Could we postpone the launch?|Ta hoãn ra mắt được không?
drawback|nhược điểm|/ˈdrɔː.bæk/|⚠️|The drawback is the cost.|Nhược điểm là chi phí.`),
    dialog: dialog(`A|I think we should launch next month.|Tôi nghĩ nên ra mắt tháng sau.\nB|I see your point, but my concern is testing. We might not have enough time.|Tôi hiểu, nhưng tôi lo khâu kiểm thử. Có thể không đủ thời gian.\nA|If we wait, our competitors could get there first.|Nếu chờ, đối thủ có thể đi trước.\nB|That's a fair point. What if we released a limited version first?|Ý đó hợp lý. Hay ta phát hành bản giới hạn trước?\nA|That could work. Which features would you keep?|Có thể được. Anh giữ tính năng nào?`),
    exercises: [choice("Cách phản đối nào giữ hòa khí nhất?", "You're wrong. / *I see your point, but I'm not sure that's feasible. / No way.", "Ghi nhận trước rồi nêu lo ngại."), fill("We ___ not have enough time. (giảm nhẹ)", "must / *might / will", "might thể hiện khả năng, làm câu mềm hơn."), choice("That's a fair point nghĩa là:", "*Ý đó hợp lý / Điểm số công bằng / Hội chợ đẹp", "Dùng khi thừa nhận người khác nói đúng."), order("Hay ta chia thành hai giai đoạn?", "What if we split it into two phases", "What if + S + V: đề xuất phương án."), typed("Viết lại lịch sự hơn: 'That's a bad idea.' (bắt đầu bằng I'm not sure)", "I'm not sure that would work / I'm not sure that's a good idea / I'm not sure that will work", "I'm not sure + mệnh đề là cách giảm nhẹ rất phổ biến.")],
    speaking: ["I see your point, but my concern is the cost.", "What if we split it into two phases?", "That's a fair point."], interests: ["work"],
    writing: "Viết email 150 từ phản hồi đề xuất của đồng nghiệp: ghi nhận, nêu 2 lo ngại, đề xuất phương án khác.",
  },
  c1: {
    id: "c1-hedging", title: "The Art of Hedging", titleVi: "Nghệ thuật nói giảm và thận trọng", topic: "Học thuật, hedging", region: "city", minutes: 35, grammar: "inversion",
    goals: ["Điều chỉnh độ chắc chắn của lập luận", "Phân biệt sắc thái suggest, indicate, prove", "Trả lời câu hỏi khó mà không né tránh"],
    explainVi: ["Trong văn phong học thuật, khẳng định quá mạnh làm mất uy tín. So sánh: This proves X và The findings suggest X.", "Hedging gồm động từ (appear, tend to), trạng từ (arguably, largely), và cụm giới hạn (to some extent, in this sample)."],
    examples: pairs(`The data appear to support this view.|Dữ liệu dường như ủng hộ quan điểm này.\nThis is arguably the most cost-effective option.|Đây có thể xem là lựa chọn hiệu quả chi phí nhất.`),
    words: words(`suggest|gợi ý rằng (thận trọng)|/səˈdʒest/|💡|The results suggest a link.|Kết quả gợi ý có mối liên hệ.
arguably|có thể cho rằng|/ˈɑːɡ.ju.ə.bli/|⚖️|It's arguably his best work.|Có thể coi đó là tác phẩm hay nhất của ông.
tentative|chưa chắc chắn, tạm thời|/ˈten.tə.tɪv/|🌫️|Our conclusions are tentative.|Kết luận của chúng tôi còn tạm thời.
compelling|thuyết phục mạnh|/kəmˈpel.ɪŋ/|🧲|She made a compelling case.|Cô ấy lập luận rất thuyết phục.
nuance|sắc thái|/ˈnjuː.ɑːns/|🎨|The report misses this nuance.|Báo cáo bỏ sót sắc thái này.
caveat|điều lưu ý|/ˈkæv.i.æt/|📌|One caveat: the sample is small.|Một lưu ý: mẫu nhỏ.`),
    dialog: dialog(`A|So your study proves that screens harm children?|Vậy nghiên cứu chứng minh màn hình gây hại cho trẻ?\nB|I'd be cautious about putting it that strongly. Our findings suggest an association, not a cause.|Tôi sẽ thận trọng khi nói mạnh như vậy. Kết quả gợi ý mối liên hệ, không phải nguyên nhân.\nA|Isn't that just a way of avoiding the question?|Đó chẳng phải là né câu hỏi sao?\nB|Not at all. Sleep, for instance, may largely explain the effect, and we couldn't rule that out.|Không hề. Chẳng hạn giấc ngủ có thể giải thích phần lớn tác động, và chúng tôi chưa loại trừ được.`),
    exercises: [choice("Câu nào phù hợp nhất với mẫu nhỏ, chưa có đối chứng?", "This proves the method works. / *These results suggest the method may be effective.", "Bằng chứng hạn chế cần động từ thận trọng: suggest, may."), fill("___ have I seen such a compelling argument.", "*Rarely / Rare / Although", "Trạng từ phủ định đứng đầu câu gây đảo ngữ: Rarely have I seen."), choice("'I'd be cautious about putting it that strongly' thực chất là:", "Đồng ý hoàn toàn / *Không đồng ý với mức độ khẳng định / Không hiểu câu hỏi", "Đây là cách phản bác lịch sự về độ mạnh của nhận định."), typed("Thay 'proves' bằng động từ thận trọng: The data ___ a link.", "suggest / indicate", "Data trong văn học thuật thường dùng số nhiều: suggest, indicate."), order("Một lưu ý là mẫu nhỏ.", "One caveat is that the sample is small", "One caveat is that + mệnh đề.")],
    speaking: ["I'd be cautious about putting it that strongly.", "The findings suggest an association, not a cause.", "Arguably, this is the best option."], interests: ["science", "work"],
    writing: "Viết 200 từ bình luận: Remote work increases productivity. Dùng ít nhất 5 cách hedging và một đảo ngữ.",
  },
  c2: {
    id: "c2-understatement", title: "Reading Between the Lines", titleVi: "Hàm ý, châm biếm và nói giảm", topic: "Ngữ dụng, sắc thái", region: "city", minutes: 40, grammar: "inversion",
    goals: ["Nhận ra hàm ý trái nghĩa đen", "Kiểm soát giọng điệu", "Diễn đạt lại cùng một ý ở ba mức trang trọng"],
    explainVi: ["Tiếng Anh, nhất là Anh-Anh, hay dùng nói giảm: It's not ideal thường nghĩa là khá tệ; With all due respect báo trước một lời phản bác mạnh.", "Để hiểu hàm ý, xét ba thứ: bối cảnh, ngữ điệu, và điều người nói KHÔNG nói ra."],
    examples: pairs(`Well, that went well. (sau một thất bại)|Ừ, suôn sẻ ghê. (châm biếm)\nIt's not without its problems.|Nó không phải không có vấn đề (thực tế khá nhiều).`),
    words: words(`understatement|cách nói giảm|/ˌʌn.dəˈsteɪt.mənt/|🤏|'Chilly' was an understatement.|Nói 'se lạnh' là còn nhẹ.
wry|hài hước chua chát|/raɪ/|😏|He gave a wry smile.|Anh nở nụ cười chua chát.
scathing|gay gắt|/ˈskeɪ.ðɪŋ/|🔥|The review was scathing.|Bài phê bình rất gay gắt.
tacit|ngầm hiểu|/ˈtæs.ɪt/|🤫|There was tacit agreement.|Có sự đồng thuận ngầm.
backhanded|khen mà hóa chê|/ˌbækˈhæn.dɪd/|🎭|What a backhanded compliment!|Đúng là khen đểu!
candid|thẳng thắn|/ˈkæn.dɪd/|🗣️|Let me be candid.|Để tôi nói thẳng.`),
    dialog: dialog(`A|What did the board make of my proposal?|Hội đồng nghĩ gì về đề xuất của tôi?\nB|They found it... ambitious.|Họ thấy nó... tham vọng.\nA|Ah. That bad?|À. Tệ đến thế sao?\nB|Let's say there was a tacit understanding that it needs another draft.|Cứ cho là mọi người ngầm hiểu nó cần thêm một bản nữa.\nA|I appreciate your being candid, in your own way.|Cảm ơn anh đã thẳng thắn, theo cách của anh.`),
    exercises: [choice("Trong hội thoại, 'ambitious' ngụ ý gì?", "Đáng ngưỡng mộ / *Thiếu thực tế / Rất chi tiết", "Khoảng dừng và phản ứng That bad? cho thấy đây là lời chê khéo."), choice("Câu nào là backhanded compliment?", "Great work! / *You're surprisingly articulate. / I disagree.", "surprisingly ngụ ý không mong đợi bạn nói giỏi."), choice("'With the greatest respect...' thường mở đầu:", "Lời khen / *Lời phản bác mạnh / Lời cảm ơn", "Đây là tín hiệu ngữ dụng quen thuộc trong tranh luận Anh-Anh."), fill("The critics were ___; not one had a kind word.", "candid / *scathing / tacit", "scathing = phê bình rất gay gắt."), typed("Một từ: 'cách nói giảm' trong tiếng Anh là gì?", "understatement", "understatement, trái nghĩa: overstatement.")],
    speaking: ["Let's just say it's not without its problems.", "I appreciate your being candid.", "That's something of an understatement."],
    writing: "Viết cùng một lời từ chối đề xuất ở 3 mức: thân mật, chuyên nghiệp, và ngoại giao (tổng 250 từ).",
  },
};
