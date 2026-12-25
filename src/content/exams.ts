import type { Exam } from "@/lib/types";
import { choice } from "./build";

const mc = (q: string, o: string, explain: string, extra: { audio?: string; passage?: string } = {}) => {
  const c = choice(q, o, explain) as { q: string; options: string[]; answer: number; explain: string };
  return { type: "mc" as const, q: c.q, options: c.options, answer: c.answer, explain: c.explain, ...extra };
};
const NOTICE = "NOTICE: The staff parking area will be closed for resurfacing from Monday, 4 May to Wednesday, 6 May. During this time, please use the public car park on Hill Street. Show your employee badge at the entrance and you will not be charged.";
const BRIDGES = "For centuries, people in the hills of Meghalaya, in north-eastern India, have grown bridges rather than built them. They guide the roots of rubber fig trees across streams, often along hollow trunks, until the roots reach the opposite bank and take hold in the soil. A bridge may need fifteen years or more before it can bear a person's weight, but unlike timber, which rots quickly in the wet climate, a living bridge grows stronger with age. Engineers have recently begun to study these structures, not as curiosities but as models of how construction might work with living systems.";
const LIBRARY = "Hi Dana, The library has extended its opening hours during exam week. It will stay open until midnight from Sunday to Thursday. Group rooms can be booked online, but only for two hours at a time. Do you want to study together on Tuesday? I'll book a room if you tell me by tonight. - Priya";

export const EXAMS: (Exam & { id: string })[] = [
  { id: "toeic", title: "TOEIC Listening & Reading", scale: "10-990 (Listening 5-495, Reading 5-495)", about: "Đo khả năng nghe và đọc tiếng Anh trong môi trường làm việc. Bài này KHÔNG đo nói và viết, nên điểm cao không tự động có nghĩa là giao tiếp tốt; muốn chứng minh nói và viết cần thêm TOEIC Speaking & Writing.",
    format: ["Listening: 100 câu, khoảng 45 phút (4 phần)", "Reading: 100 câu, 75 phút (3 phần)", "Bài luyện dưới đây là bản rút gọn do hệ thống tự biên soạn"],
    sections: [
      { name: "Listening - Question & Response", skill: "listening", minutes: 4, intro: "Nghe câu hỏi và chọn câu đáp phù hợp nhất. Bấm loa để nghe.", items: [
        mc("Chọn câu trả lời phù hợp", "In the meeting room. / *At nine thirty. / With Mr. Lee.", "Câu hỏi When (khi nào) cần thời gian.", { audio: "When does the conference call start?" }),
        mc("Chọn câu trả lời phù hợp", "*I'll ask the supplier. / Yes, it is large. / On the shelf last week.", "Hỏi vì sao/khi nào hàng chưa đến; đáp gián tiếp 'Tôi sẽ hỏi nhà cung cấp' là hợp lý.", { audio: "Why hasn't the shipment arrived yet?" }),
        mc("Chọn câu trả lời phù hợp", "He's an accountant. / *I can do it this afternoon. / The report was blue.", "Who can... cần người thực hiện.", { audio: "Who can review the budget report?" }),
        mc("Người nói chủ yếu đề nghị điều gì?", "Hủy cuộc họp / *Dời cuộc họp sang thứ Năm / Đổi phòng", "Could we move our meeting to Thursday = dời sang thứ Năm.", { audio: "Hi, this is Carla from accounting. I'm visiting a client on Wednesday, so could we move our meeting to Thursday at the same time? Please call me back to confirm." }) ] },
      { name: "Reading - Incomplete Sentences & Text", skill: "reading", minutes: 6, intro: "Chọn đáp án hoàn thành câu và trả lời câu hỏi về thông báo.", items: [
        mc("All visitors must sign in ___ entering the building.", "during / *before / until", "before + V-ing: trước khi vào."),
        mc("The new software has ___ reduced processing time.", "significant / *significantly / significance", "Cần trạng từ bổ nghĩa cho động từ reduced."),
        mc("Ms. Tran, ___ joined us in May, will lead the project.", "which / *who / whose", "Đại từ quan hệ chỉ người, làm chủ ngữ: who."),
        mc("What is the purpose of the notice?", "To advertise a car park / *To announce a temporary closure / To request employee badges", "Bãi xe đóng cửa tạm thời từ 4 đến 6/5.", { passage: NOTICE }),
        mc("What should employees do to park for free?", "Pay online / Arrive early / *Show their badge", "Show your employee badge ... you will not be charged.", { passage: NOTICE }) ] } ] },
  { id: "ielts", title: "IELTS Academic", scale: "0-9 (bước 0.5)", about: "Đánh giá đủ 4 kỹ năng cho du học, định cư. Bài nói là phỏng vấn trực tiếp với giám khảo.",
    format: ["Listening: khoảng 30 phút, 40 câu", "Reading: 60 phút, 40 câu", "Writing: 60 phút, 2 bài", "Speaking: 11-14 phút, 3 phần", "Bài dưới đây là bản luyện rút gọn tự biên soạn"],
    sections: [
      { name: "Listening", skill: "listening", minutes: 4, intro: "Nghe đoạn thông tin và trả lời.", items: [
        mc("The tour begins at", "9:15 / *9:50 / 10:15", "ten to ten = 9:50.", { audio: "Welcome to the botanical garden. Today's tour begins at ten to ten, from the main gate. Please bring water, as the cafe is closed until noon." }),
        mc("Visitors are advised to bring", "lunch / *water / a map", "Please bring water.", { audio: "Welcome to the botanical garden. Today's tour begins at ten to ten, from the main gate. Please bring water, as the cafe is closed until noon." }) ] },
      { name: "Reading", skill: "reading", minutes: 8, intro: "Đọc đoạn văn và chọn TRUE / FALSE / NOT GIVEN hoặc đáp án đúng.", items: [
        mc("Living bridges are usable within a few years.", "TRUE / *FALSE / NOT GIVEN", "Bài viết: may need fifteen years or more.", { passage: BRIDGES }),
        mc("Timber bridges last a long time in this region.", "TRUE / *FALSE / NOT GIVEN", "timber rots quickly in the wet climate.", { passage: BRIDGES }),
        mc("The bridges attract thousands of tourists each year.", "TRUE / FALSE / *NOT GIVEN", "Bài không nhắc đến du khách.", { passage: BRIDGES }),
        mc("Why are engineers interested in the bridges?", "They are cheap to buy. / *They show how building can work with nature. / They are the oldest bridges.", "models of how construction might work with living systems.", { passage: BRIDGES }) ] },
      { name: "Writing Task 2", skill: "writing", minutes: 20, intro: "Bài thi thật yêu cầu ít nhất 250 từ trong khoảng 40 phút. Ở đây luyện một phiên bản ngắn.", items: [
        { type: "open", kind: "writing", minWords: 120, prompt: "Some people think children should start learning a foreign language at primary school. Others believe it is better to wait until secondary school. Discuss both views and give your opinion.", criteria: ["Task Response: trả lời đủ hai quan điểm và ý kiến cá nhân", "Coherence & Cohesion: bố cục, liên kết ý", "Lexical Resource: vốn từ đa dạng, chính xác", "Grammatical Range & Accuracy: đa dạng cấu trúc, ít lỗi"] } ] },
      { name: "Speaking Part 2", skill: "speaking", minutes: 3, intro: "Chuẩn bị 1 phút, nói 1-2 phút. Ghi âm và tự nghe lại theo tiêu chí.", items: [
        { type: "open", kind: "speaking", prompt: "Describe a teacher who has influenced you. You should say: who this person is, what they taught, what they were like, and explain why they influenced you.", criteria: ["Fluency & Coherence: nói liền mạch, có nối ý", "Lexical Resource: dùng từ phong phú", "Grammatical Range & Accuracy", "Pronunciation: rõ ràng, dễ hiểu"] } ] } ] },
  { id: "toefl-ibt", title: "TOEFL iBT (định dạng từ 21/01/2026)", scale: "1-6 (bước 0.5); trong 2 năm chuyển tiếp phiếu điểm có thêm mức tương đương 0-120", about: "Từ ngày 21/01/2026, ETS dùng thang 1-6 bám theo CEFR và bài thi thích ứng (adaptive). Điểm tổng là trung bình 4 kỹ năng, làm tròn đến nửa bậc.",
    format: ["Reading: khoảng 50 câu, 30 phút (Complete the Words, Read in Daily Life, Read an Academic Passage)", "Listening: khoảng 47 câu, 29 phút", "Writing: khoảng 12 câu, 23 phút (Build a Sentence, Write an Email, Academic Discussion)", "Speaking: khoảng 11 câu, 8 phút (Listen and Repeat, Take an Interview)", "Nguồn định dạng: ets.org, tra cứu ngày 25/12/2026"],
    sections: [
      { name: "Reading", skill: "reading", minutes: 6, intro: "Hoàn thành từ và đọc thông tin đời thường.", items: [
        mc("Complete the word: Bees play an impor____ role in farming.", "*-tant / -tent / -ting", "important."),
        mc("Complete the word: Without them, many plants would not pro____ fruit.", "-tect / *-duce / -vide", "produce fruit = ra quả."),
        mc("What does Priya want Dana to do tonight?", "Book a room / *Say whether she wants to study on Tuesday / Go to the library", "if you tell me by tonight.", { passage: LIBRARY }),
        mc("How long can a group use a room?", "One hour / *Two hours / Until midnight", "only for two hours at a time.", { passage: LIBRARY }) ] },
      { name: "Listening - Choose a Response", skill: "listening", minutes: 3, intro: "Nghe và chọn câu đáp tự nhiên nhất.", items: [
        mc("Chọn câu đáp", "*Sure, what's it about? / Yes, I read quickly. / It's in the bag.", "Lời nhờ xem bài luận; đồng ý và hỏi thêm.", { audio: "Would you mind looking over my essay?" }),
        mc("Chọn câu đáp", "The lab is big. / *Oh no, did the professor say why? / I'm a biology student.", "Phản hồi phù hợp với tin buổi thí nghiệm bị hủy.", { audio: "Did you hear? Today's lab was cancelled." }) ] },
      { name: "Writing - Email", skill: "writing", minutes: 7, intro: "Viết email theo tình huống.", items: [
        mc("Build a sentence: when / tell / the results / could you / me / will be ready", "Could you me tell when the results will be ready? / *Could you tell me when the results will be ready? / Could you tell me when will be the results ready?", "Câu hỏi gián tiếp không đảo ngữ."),
        { type: "open", kind: "writing", minWords: 80, prompt: "You missed an important class because you were ill. Write an email to your professor. Explain what happened, ask what you missed, and request a short meeting.", criteria: ["Đủ 3 ý được yêu cầu", "Giọng văn phù hợp với giáo sư", "Câu rõ ràng, liên kết tốt", "Ngữ pháp và từ vựng chính xác"] } ] },
      { name: "Speaking", skill: "speaking", minutes: 4, intro: "Nghe và nhắc lại, sau đó trả lời phỏng vấn.", items: [
        { type: "repeat", audio: "The library is on the second floor." }, { type: "repeat", audio: "Please return your books before the end of the semester." },
        { type: "open", kind: "speaking", prompt: "Do you prefer studying alone or with other people? Why? (45 giây)", criteria: ["Trả lời đúng câu hỏi", "Có lý do và ví dụ", "Nói rõ, tốc độ vừa phải"] } ] } ] },
  { id: "toefl-pbt", title: "TOEFL PBT (thang lịch sử)", scale: "310-677 (thường ghi 0-677)", historic: true, about: "Phiên bản thi giấy trước đây, ETS đã ngừng. Trang này chỉ để đọc hiểu các yêu cầu điểm cũ, không còn kỳ thi để đăng ký.", format: ["Listening, Structure & Written Expression, Reading", "Một số cơ sở vẫn dùng TOEFL ITP nội bộ với thang tương tự; ITP không thay thế iBT"],
    sections: [{ name: "Structure (luyện ngữ pháp kiểu cũ)", skill: "grammar", minutes: 4, intro: "Dạng câu quen thuộc của phần Structure.", items: [
      mc("___ the heavy rain, the match continued.", "Although / *Despite / Because", "Despite + cụm danh từ."), mc("Not until 1969 ___ on the moon.", "humans walked / *did humans walk / humans did walk", "Đảo ngữ sau Not until."), mc("The committee ___ its decision tomorrow.", "announce / *will announce / announced", "tomorrow: tương lai.") ] }] },
  { id: "toefl-cbt", title: "TOEFL CBT (thang lịch sử)", scale: "0-300", historic: true, about: "Phiên bản thi trên máy trước khi có iBT, đã ngừng từ lâu. Chỉ dùng để tra cứu hồ sơ cũ.", format: ["Không còn tổ chức thi", "Xem bảng quy đổi để ước lượng"], sections: [] },
  { id: "cefr", title: "CEFR A1-C2", scale: "A1, A2, B1, B2, C1, C2", about: "CEFR là khung mô tả năng lực, không phải một kỳ thi. Bài kiểm tra dưới đây trộn câu hỏi tăng dần độ khó để bạn tự ước lượng.", format: ["Câu 1-2: A1-A2", "Câu 3-4: B1", "Câu 5-6: B2", "Câu 7-8: C1-C2"],
    sections: [{ name: "Use of English", skill: "grammar", minutes: 8, intro: "Độ khó tăng dần. Sai ở câu khó là bình thường.", items: [
      mc("She ___ coffee every morning.", "drink / *drinks / drinking", "A1: She + V-s."), mc("We ___ a great film last night.", "see / *saw / have seen", "A2: last night dùng quá khứ đơn."), mc("I've lived here ___ 2018.", "for / *since / from", "B1: since + mốc."), mc("If I ___ you, I'd apologise.", "am / *were / will be", "B1: điều kiện loại 2."), mc("He ___ have forgotten; he never does.", "mustn't / *can't / shouldn't", "B2: suy đoán phủ định."), mc("The bridge is due ___ next year.", "to repair / *to be repaired / repairing", "B2: bị động với to be due."), mc("___ had the talks begun than they broke down.", "Hardly / *No sooner / Scarcely", "C1: No sooner ... than."), mc("Her remarks, though polite, were a thinly ___ criticism.", "covered / *veiled / hidden", "C2: thinly veiled = che giấu sơ sài, kết hợp từ cố định.") ] }] },
];

/** Quy đổi GẦN ĐÚNG theo mốc tối thiểu/khoảng thường được các đơn vị tổ chức thi công bố. */
export const CONVERSION = {
  rows: [
    ["A1", "120+", "-", "1-1.5", "0-23", "-", "-"],
    ["A2", "225+", "-", "2-2.5", "24-43", "~337+", "-"],
    ["B1", "550+", "4.0-5.0", "3-3.5", "44-71", "~460+", "~140+"],
    ["B2", "785+", "5.5-6.5", "4-4.5", "72-94", "~543+", "~207+"],
    ["C1", "945+", "7.0-8.0", "5-5.5", "95-113", "~627+", "~263+"],
    ["C2", "không phân biệt", "8.5-9.0", "6", "114-120", "-", "-"],
  ],
  head: ["CEFR", "TOEIC L&R", "IELTS", "TOEFL iBT (1-6)", "TOEFL iBT (0-120)", "TOEFL PBT/ITP", "TOEFL CBT"],
  sources: ["TOEFL iBT 1-6 và 0-120: ets.org, bảng so sánh thang điểm áp dụng từ 21/01/2026 (tra cứu 25/12/2026)", "TOEIC, IELTS: các mốc CEFR phổ biến do ETS và đối tác IELTS công bố; TOEIC còn yêu cầu điểm tối thiểu riêng từng phần nghe và đọc", "PBT, CBT: thang đã ngừng, số liệu ước lượng để tra hồ sơ cũ, cần đối chiếu với nơi nhận hồ sơ"],
};
