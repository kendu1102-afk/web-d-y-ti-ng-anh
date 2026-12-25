import type { Lesson } from "@/lib/types";
import { choice, dialog, fill, order, pairs, typed, words } from "./build";

export const A1: (Lesson & { id: string })[] = [
  {
    id: "a1-about-me", title: "Where are you from?", titleVi: "Bạn đến từ đâu?", topic: "Giới thiệu bản thân", region: "village", minutes: 12, grammar: "to-be",
    goals: ["Dùng am / is / are", "Hỏi quê quán và nghề nghiệp", "Giới thiệu người khác"],
    explainVi: ["Động từ to be đổi theo chủ ngữ: I am, you/we/they are, he/she/it is.", "Nghề nghiệp cần mạo từ: I'm a student, She's an engineer. Đừng nói I'm student."],
    examples: pairs(`I'm a student.|Tôi là học sinh.\nShe's from Japan.|Cô ấy đến từ Nhật.\nAre they teachers? No, they aren't.|Họ là giáo viên à? Không.`),
    words: words(`student|học sinh, sinh viên|/ˈstjuː.dənt/|🧑‍🎓|I'm a student.|Tôi là sinh viên.
engineer|kỹ sư|/ˌen.dʒɪˈnɪər/|👷|She's an engineer.|Cô ấy là kỹ sư.
doctor|bác sĩ|/ˈdɒk.tər/|🧑‍⚕️|He's a doctor.|Anh ấy là bác sĩ.
farmer|nông dân|/ˈfɑː.mər/|🧑‍🌾|They are farmers.|Họ là nông dân.
cook|đầu bếp|/kʊk/|🧑‍🍳|My uncle is a cook.|Chú tôi là đầu bếp.
country|đất nước|/ˈkʌn.tri/|🗺️|Vietnam is my country.|Việt Nam là đất nước tôi.
city|thành phố|/ˈsɪt.i/|🏙️|Hanoi is a big city.|Hà Nội là thành phố lớn.
job|công việc|/dʒɒb/|💼|What's your job?|Bạn làm nghề gì?`),
    dialog: dialog(`A|Hi, I'm Anna. Are you new here?|Chào, tôi là Anna. Bạn mới đến à?\nB|Yes, I am. My name is Nam.|Vâng. Tôi tên là Nam.\nA|Where are you from, Nam?|Bạn từ đâu đến, Nam?\nB|I'm from Da Nang. And you?|Tôi đến từ Đà Nẵng. Còn bạn?\nA|I'm from Canada. What's your job?|Tôi đến từ Canada. Bạn làm nghề gì?\nB|I'm an engineer.|Tôi là kỹ sư.`),
    exercises: [fill("She ___ a doctor.", "am / *is / are", "She đi với is."), fill("They ___ from Hue.", "is / am / *are", "They đi với are."), choice("Câu nào đúng?", "I'm engineer. / *I'm an engineer. / I'm a engineer.", "Nghề nghiệp cần a/an; engineer bắt đầu bằng nguyên âm nên dùng an."), order("Bạn từ đâu đến?", "Where are you from", "Where + are + you + from."), typed("Viết tiếng Anh: Tôi là sinh viên.", "I'm a student / I am a student", "Nhớ có a trước student.")],
    speaking: ["I'm from Vietnam.", "What's your job?", "She's an engineer."], interests: ["work", "travel"],
    reading: { text: "Hello! My name is Linh. I am from Hue. Hue is a beautiful city in Vietnam. I am a cook. My husband is a teacher. We are happy.", vi: "Xin chào! Tôi tên là Linh. Tôi đến từ Huế. Huế là thành phố đẹp ở Việt Nam. Tôi là đầu bếp. Chồng tôi là giáo viên. Chúng tôi hạnh phúc." },
    writing: "Viết 3-4 câu giới thiệu bản thân bằng biệt danh: quê, nghề hoặc lớp, một điều bạn thích.",
  },
  {
    id: "a1-numbers", title: "Numbers, Age and Phone Numbers", titleVi: "Số từ 11 đến 100", topic: "Số và tuổi", region: "castle", minutes: 10,
    goals: ["Đọc số 11-100", "Phân biệt thirteen và thirty", "Hỏi tuổi"],
    explainVi: ["-teen nhấn ở cuối và kéo dài: thirTEEN. -ty nhấn ở đầu: THIRty.", "Số ghép có dấu nối: twenty-one, forty-five."],
    examples: pairs(`I'm thirty-five.|Tôi 35 tuổi.\nIt's fifteen, not fifty.|Là 15, không phải 50.`),
    words: words(`eleven|11|/ɪˈlev.ən/|🔢|Eleven players.|Mười một cầu thủ.
twelve|12|/twelv/|🕛|Twelve months.|Mười hai tháng.
thirteen|13|/ˌθɜːˈtiːn/|🎈|She's thirteen.|Cô bé 13 tuổi.
fifteen|15|/ˌfɪfˈtiːn/|⏱️|Fifteen minutes.|Mười lăm phút.
twenty|20|/ˈtwen.ti/|🎯|Twenty students.|Hai mươi học sinh.
thirty|30|/ˈθɜː.ti/|📅|Thirty days.|Ba mươi ngày.
fifty|50|/ˈfɪf.ti/|🏷️|Fifty dollars.|Năm mươi đô la.
hundred|100|/ˈhʌn.drəd/|💯|One hundred percent.|Một trăm phần trăm.`),
    pronunciation: "thirTEEN /ˌθɜːˈtiːn/ nhấn sau, THIRty /ˈθɜː.ti/ nhấn trước. Khi không chắc, hỏi lại: One-three or three-zero?",
    dialog: dialog(`A|How old is your brother?|Em trai bạn bao nhiêu tuổi?\nB|He's thirteen.|Nó mười ba.\nA|Sorry, thirty?|Xin lỗi, ba mươi à?\nB|No, thirteen. One-three!|Không, mười ba. Một-ba!`),
    exercises: [choice("Nghe và chọn số", "13 / *30", "THIRty nhấn âm đầu: 30.", "thirty"), choice("Nghe và chọn số", "*15 / 50", "fifTEEN nhấn âm cuối: 15.", "fifteen"), typed("Viết bằng chữ: 21", "twenty-one / twenty one", "twenty-one, có dấu gạch nối."), choice("40 viết là", "fourty / *forty", "Forty không có chữ u."), order("Em trai bạn bao nhiêu tuổi?", "How old is your brother", "How old + is + người.")],
    speaking: ["He's thirteen.", "It's fifty dollars.", "Twenty-one."],
  },
  {
    id: "a1-days", title: "Days, Months and Time", titleVi: "Ngày tháng và giờ", topic: "Ngày tháng", region: "castle", minutes: 12, grammar: "prepositions-time",
    goals: ["Nói thứ, tháng", "Hỏi và trả lời giờ", "Dùng in / on / at với thời gian"],
    explainVi: ["at + giờ (at 7 o'clock), on + ngày (on Monday), in + tháng/năm (in May).", "Thứ và tháng luôn viết hoa chữ cái đầu."],
    examples: pairs(`The class is on Monday.|Lớp học vào thứ Hai.\nIt's half past seven.|Bây giờ là bảy rưỡi.\nMy birthday is in May.|Sinh nhật tôi vào tháng Năm.`),
    words: words(`Monday|thứ Hai|/ˈmʌn.deɪ/|📆|I work on Monday.|Tôi làm việc thứ Hai.
Wednesday|thứ Tư|/ˈwenz.deɪ/|🗓️|See you on Wednesday.|Hẹn gặp thứ Tư.
weekend|cuối tuần|/ˌwiːkˈend/|🏖️|Have a nice weekend!|Cuối tuần vui vẻ!
today|hôm nay|/təˈdeɪ/|☀️|Today is Friday.|Hôm nay là thứ Sáu.
tomorrow|ngày mai|/təˈmɒr.əʊ/|🌅|See you tomorrow.|Hẹn gặp ngày mai.
month|tháng|/mʌnθ/|📅|This month is busy.|Tháng này bận.
o'clock|giờ đúng|/əˈklɒk/|🕖|It's seven o'clock.|Bảy giờ đúng.
half|một nửa|/hɑːf/|🕢|Half past seven.|Bảy rưỡi.`),
    pronunciation: "Wednesday chỉ có 2 âm tiết: WENZ-day. Chữ d đầu tiên không đọc.",
    dialog: dialog(`A|What time is it?|Mấy giờ rồi?\nB|It's half past eight.|Tám rưỡi.\nA|Oh no! What day is it today?|Ôi! Hôm nay thứ mấy?\nB|It's Saturday. Relax!|Thứ Bảy mà. Thư giãn đi!`),
    exercises: [fill("The meeting is ___ Tuesday.", "in / *on / at", "on + thứ/ngày."), fill("I get up ___ six o'clock.", "*at / on / in", "at + giờ."), fill("Tet is usually ___ January or February.", "at / on / *in", "in + tháng."), choice("7:30 nói thế nào?", "seven and half / *half past seven", "half past + giờ."), order("Hôm nay là thứ mấy?", "What day is it today", "What day + is it + today.")],
    speaking: ["It's half past seven.", "See you on Wednesday.", "What time is it?"],
  },
  {
    id: "a1-routine", title: "My Day", titleVi: "Một ngày của tôi", topic: "Thói quen hằng ngày", region: "village", minutes: 12, grammar: "present-simple",
    goals: ["Kể thói quen hằng ngày", "Dùng hiện tại đơn, thêm -s", "Dùng always, usually, never"],
    explainVi: ["He/she/it thêm -s: I work → She works. Đuôi -ch, -sh, -s, -x, -o thêm -es: watch → watches, go → goes.", "Phủ định: don't / doesn't + động từ nguyên mẫu: She doesn't work (không phải doesn't works)."],
    examples: pairs(`I get up at six.|Tôi dậy lúc sáu giờ.\nShe goes to school by bike.|Cô ấy đi học bằng xe đạp.\nHe doesn't drink coffee.|Anh ấy không uống cà phê.`),
    words: words(`get up|thức dậy|/ɡet ʌp/|⏰|I get up at six.|Tôi dậy lúc sáu giờ.
brush teeth|đánh răng|/brʌʃ tiːθ/|🪥|I brush my teeth twice a day.|Tôi đánh răng ngày hai lần.
have breakfast|ăn sáng|/hæv ˈbrek.fəst/|🍳|We have breakfast together.|Chúng tôi ăn sáng cùng nhau.
go to school|đi học|/ɡəʊ tə skuːl/|🎒|They go to school by bus.|Chúng đi học bằng xe buýt.
go to work|đi làm|/ɡəʊ tə wɜːk/|🚗|She goes to work at eight.|Cô ấy đi làm lúc tám giờ.
do homework|làm bài tập|/duː ˈhəʊm.wɜːk/|📝|He does his homework.|Cậu ấy làm bài tập.
watch TV|xem tivi|/wɒtʃ ˌtiːˈviː/|📺|She watches TV at night.|Cô ấy xem tivi buổi tối.
go to bed|đi ngủ|/ɡəʊ tə bed/|🛌|I go to bed at ten.|Tôi đi ngủ lúc mười giờ.`),
    pronunciation: "Đuôi -s có 3 cách đọc: /s/ sau âm vô thanh (works), /z/ sau âm hữu thanh (goes), /ɪz/ sau /s ʃ tʃ dʒ z/ (watches).",
    dialog: dialog(`A|What time do you get up?|Bạn dậy lúc mấy giờ?\nB|I usually get up at six.|Tôi thường dậy lúc sáu giờ.\nA|Wow, early! Does your brother get up early, too?|Sớm thế! Anh bạn cũng dậy sớm à?\nB|No, he doesn't. He gets up at nine!|Không. Anh ấy dậy lúc chín giờ!`),
    exercises: [fill("She ___ to work by bus.", "go / *goes / going", "She + động từ thêm -es: goes."), fill("He doesn't ___ TV.", "watches / *watch", "Sau doesn't dùng động từ nguyên mẫu."), choice("Câu nào đúng?", "I get up usually at six. / *I usually get up at six.", "Trạng từ tần suất đứng trước động từ thường."), order("Bạn dậy lúc mấy giờ?", "What time do you get up", "What time + do + you + động từ."), typed("Viết tiếng Anh: Cô ấy xem tivi buổi tối.", "She watches TV at night / She watches TV in the evening", "watch thêm -es thành watches.")],
    speaking: ["I usually get up at six.", "She goes to work at eight.", "He doesn't drink coffee."],
    reading: { text: "Tuan is a bus driver in Hanoi. He gets up at four thirty every day. He has breakfast at home and goes to work at five. He finishes at one o'clock. In the afternoon, he picks up his daughter from school. He never goes to bed late.", vi: "Tuấn là tài xế xe buýt ở Hà Nội. Anh dậy lúc bốn rưỡi mỗi ngày. Anh ăn sáng ở nhà và đi làm lúc năm giờ. Anh xong việc lúc một giờ. Buổi chiều, anh đón con gái ở trường. Anh không bao giờ đi ngủ muộn." },
    writing: "Viết 4-5 câu kể một ngày bình thường của bạn. Dùng ít nhất một trạng từ: always, usually, sometimes, never.",
  },
  {
    id: "a1-house", title: "There is a Garden", titleVi: "Ngôi nhà của tôi", topic: "Nhà cửa", region: "castle", minutes: 11, grammar: "there-is",
    goals: ["Mô tả nhà với there is / there are", "Dùng under, next to, behind"],
    explainVi: ["There is + số ít, There are + số nhiều: There is a table. There are two beds.", "Người Việt hay nói House has two rooms; tự nhiên hơn là There are two rooms in the house."],
    examples: pairs(`There is a garden.|Có một khu vườn.\nThere are three bedrooms.|Có ba phòng ngủ.\nIs there a park near here?|Gần đây có công viên không?`),
    words: words(`kitchen|nhà bếp|/ˈkɪtʃ.ən/|🍳|Mom is in the kitchen.|Mẹ ở trong bếp.
bedroom|phòng ngủ|/ˈbed.ruːm/|🛏️|There are two bedrooms.|Có hai phòng ngủ.
bathroom|phòng tắm|/ˈbɑːθ.ruːm/|🛁|The bathroom is small.|Phòng tắm nhỏ.
garden|khu vườn|/ˈɡɑː.dən/|🌻|There is a garden.|Có một khu vườn.
sofa|ghế sô-pha|/ˈsəʊ.fə/|🛋️|The cat is behind the sofa.|Mèo ở sau ghế sô-pha.
lamp|đèn bàn|/læmp/|💡|The lamp is next to the bed.|Đèn ở cạnh giường.
picture|bức tranh|/ˈpɪk.tʃər/|🖼️|There is a picture on the wall.|Có bức tranh trên tường.
shower|vòi sen|/ˈʃaʊ.ər/|🚿|Is there a shower?|Có vòi sen không?`),
    dialog: dialog(`A|Is this apartment for rent?|Căn hộ này cho thuê ạ?\nB|Yes, it is. There are two bedrooms.|Vâng. Có hai phòng ngủ.\nA|Is there a kitchen?|Có bếp không?\nB|Yes, there is. It's next to the living room.|Có. Nó ở cạnh phòng khách.`),
    exercises: [fill("There ___ two windows.", "is / *are", "Hai cửa sổ là số nhiều: are."), fill("There ___ a sofa.", "*is / are", "Một ghế: is."), choice("'bên cạnh' là", "under / behind / *next to", "next to = bên cạnh."), order("Có bếp không?", "Is there a kitchen", "Câu hỏi: Is there + a + danh từ."), typed("Viết tiếng Anh: Có ba phòng ngủ.", "There are three bedrooms", "Số nhiều dùng there are và thêm -s.")],
    speaking: ["There is a garden.", "There are two bedrooms.", "Is there a kitchen?"],
    writing: "Viết 3-4 câu mô tả căn phòng bạn thích nhất, dùng there is / there are. Đừng ghi địa chỉ nhà.",
  },
  {
    id: "a1-restaurant", title: "Can I have the menu?", titleVi: "Gọi món ở nhà hàng", topic: "Đồ ăn", region: "garden", minutes: 11, grammar: "countable",
    goals: ["Gọi món lịch sự", "Dùng some / any", "Hỏi giá, xin hóa đơn"],
    explainVi: ["Lịch sự: I'd like... hoặc Can I have..., please? Tránh I want... khi gọi món vì nghe cộc.", "some dùng trong câu khẳng định, any trong câu hỏi và phủ định."],
    examples: pairs(`I'd like some soup, please.|Cho tôi ít súp.\nDo you have any juice?|Bạn có nước ép không?\nCan we have the bill, please?|Cho chúng tôi xin hóa đơn.`),
    words: words(`menu|thực đơn|/ˈmen.juː/|📋|Can I see the menu?|Cho tôi xem thực đơn?
soup|súp, canh|/suːp/|🍲|The soup is hot.|Súp nóng.
chicken|thịt gà|/ˈtʃɪk.ɪn/|🍗|Chicken with rice.|Cơm gà.
salad|rau trộn|/ˈsæl.əd/|🥗|A small salad.|Một phần salad nhỏ.
coffee|cà phê|/ˈkɒf.i/|☕|Iced coffee, please.|Cho tôi cà phê đá.
waiter|người phục vụ|/ˈweɪ.tər/|🤵|The waiter is friendly.|Người phục vụ thân thiện.
bill|hóa đơn|/bɪl/|🧾|The bill, please.|Tính tiền giúp tôi.
delicious|rất ngon|/dɪˈlɪʃ.əs/|😋|It's delicious!|Ngon tuyệt!`),
    dialog: dialog(`A|Good evening. Are you ready to order?|Chào buổi tối. Quý khách gọi món chưa ạ?\nB|Yes. I'd like the chicken with rice, please.|Rồi. Cho tôi cơm gà.\nA|Anything to drink?|Quý khách uống gì ạ?\nB|Do you have any orange juice?|Có nước cam không?\nA|Yes, of course.|Dạ có.\nB|Great. One orange juice, please.|Tốt quá. Cho tôi một ly.`),
    exercises: [choice("Cách gọi món lịch sự nhất?", "Give me chicken. / I want chicken. / *I'd like the chicken, please.", "I'd like ... please là cách lịch sự."), fill("Do you have ___ juice?", "some / *any", "Câu hỏi thường dùng any."), order("Cho tôi xin hóa đơn.", "Can I have the bill please", "Can I have + the + danh từ + please."), choice("Ăn xong, bạn khen:", "*It's delicious! / It's hungry!", "delicious = rất ngon."), choice("Nghe và chọn câu trả lời hợp lý", "I'm fine. / *Yes, I'd like some soup. / It's Monday.", "Người phục vụ hỏi bạn đã sẵn sàng gọi món chưa.", "Are you ready to order?")],
    speaking: ["I'd like the chicken, please.", "Do you have any juice?", "Can I have the bill, please?"], interests: ["travel"],
  },
  {
    id: "a1-abilities", title: "I can swim, but I can't fly", titleVi: "Khả năng: can và can't", topic: "Khả năng", region: "ocean", minutes: 10, grammar: "can",
    goals: ["Nói về điều làm được và không làm được", "Nghe phân biệt can và can't"],
    explainVi: ["can + động từ nguyên mẫu, không thêm -s, không thêm to: She can swim.", "Trong câu, can đọc rất nhẹ /kən/, còn can't đọc rõ và mạnh /kænt/ hoặc /kɑːnt/."],
    examples: pairs(`I can ride a bike.|Tôi biết đi xe đạp.\nShe can't cook.|Cô ấy không biết nấu ăn.\nCan you help me? Sure!|Bạn giúp tôi được không? Được chứ!`),
    words: words(`ride a bike|đi xe đạp|/raɪd ə baɪk/|🚴|I can ride a bike.|Tôi biết đi xe đạp.
cook|nấu ăn|/kʊk/|🍳|Dad can cook.|Bố biết nấu ăn.
draw|vẽ|/drɔː/|🎨|She can draw well.|Cô ấy vẽ đẹp.
drive|lái xe|/draɪv/|🚗|He can drive a car.|Anh ấy biết lái ô tô.
play the guitar|chơi ghi-ta|/pleɪ ðə ɡɪˈtɑːr/|🎸|Can you play the guitar?|Bạn chơi được ghi-ta không?
climb|leo trèo|/klaɪm/|🧗|Monkeys can climb.|Khỉ biết leo trèo.
fly|bay|/flaɪ/|🦅|Birds can fly.|Chim biết bay.
speak|nói|/spiːk/|🗣️|I can speak English.|Tôi nói được tiếng Anh.`),
    pronunciation: "climb: chữ b câm, đọc /klaɪm/. Hãy nhấn vào động từ sau can: I kən SWIM.",
    dialog: dialog(`A|Can you play the guitar?|Bạn chơi được ghi-ta không?\nB|Yes, a little. Can you sing?|Được chút ít. Bạn hát được không?\nA|No, I can't. But I can dance!|Không. Nhưng tôi nhảy được!\nB|Perfect! Let's make a band.|Tuyệt! Lập ban nhạc thôi.`),
    exercises: [fill("She can ___ well.", "draws / *draw / to draw", "Sau can là động từ nguyên mẫu, không to."), choice("Nghe: người nói CÓ hay KHÔNG biết lái xe?", "Có / *Không", "Bạn nghe can't - không thể.", "I can't drive."), order("Bạn giúp tôi được không?", "Can you help me", "Can + you + động từ."), choice("Từ nào có chữ b câm?", "bike / *climb / ball", "climb đọc /klaɪm/."), typed("Viết tiếng Anh: Tôi nói được tiếng Anh.", "I can speak English", "Tên ngôn ngữ viết hoa: English.")],
    speaking: ["I can ride a bike.", "Can you help me?", "I can speak English."], interests: ["sports"],
  },
  {
    id: "a1-now", title: "What are you doing?", titleVi: "Bạn đang làm gì?", topic: "Hành động đang diễn ra", region: "castle", minutes: 11, grammar: "present-continuous",
    goals: ["Nói việc đang xảy ra", "Phân biệt hiện tại đơn và tiếp diễn"],
    explainVi: ["Cấu trúc: am/is/are + động từ-ing: I'm reading. Đừng quên to be: I reading là sai.", "Thói quen dùng hiện tại đơn (every day); việc đang xảy ra dùng tiếp diễn (now)."],
    examples: pairs(`I'm cooking now.|Tôi đang nấu ăn.\nThey aren't sleeping.|Họ không ngủ.\nWhat is she doing?|Cô ấy đang làm gì?`),
    words: words(`reading|đang đọc|/ˈriː.dɪŋ/|📖|He is reading.|Anh ấy đang đọc.|read
running|đang chạy|/ˈrʌn.ɪŋ/|🏃|She is running.|Cô ấy đang chạy.|run
sleeping|đang ngủ|/ˈsliː.pɪŋ/|😴|The baby is sleeping.|Em bé đang ngủ.|sleep
eating|đang ăn|/ˈiː.tɪŋ/|🍚|We are eating.|Chúng tôi đang ăn.|eat
dancing|đang nhảy múa|/ˈdɑːn.sɪŋ/|💃|They are dancing.|Họ đang nhảy.|dance
swimming|đang bơi|/ˈswɪm.ɪŋ/|🏊|I'm swimming.|Tôi đang bơi.|swim
singing|đang hát|/ˈsɪŋ.ɪŋ/|🎤|You are singing.|Bạn đang hát.|sing
drinking|đang uống|/ˈdrɪŋ.kɪŋ/|🥛|He's drinking milk.|Cậu ấy đang uống sữa.|drink`),
    dialog: dialog(`A|Hi! What are you doing?|Chào! Bạn đang làm gì đấy?\nB|I'm cooking dinner. And you?|Mình đang nấu bữa tối. Còn bạn?\nA|I'm walking in the park.|Mình đang đi dạo công viên.\nB|Is it raining?|Trời có mưa không?\nA|No, it isn't. It's beautiful!|Không. Đẹp lắm!`),
    exercises: [fill("She ___ reading.", "- / *is / do", "Cần to be trước V-ing."), choice("Câu nào nói về BÂY GIỜ?", "I swim every day. / *I'm swimming.", "am + V-ing: đang xảy ra."), fill("Look! The baby is ___.", "sleep / *sleeping / sleeps", "is + V-ing."), order("Bạn đang làm gì?", "What are you doing", "What + are + you + doing."), typed("Viết tiếng Anh: Họ đang nhảy múa.", "They are dancing / They're dancing", "dance bỏ e thêm ing: dancing.")],
    speaking: ["What are you doing?", "I'm reading a book.", "She's sleeping."],
  },
  {
    id: "a1-shopping", title: "How much is it?", titleVi: "Mua sắm", topic: "Mua sắm", region: "airport", minutes: 11, grammar: "this-these",
    goals: ["Hỏi giá", "Dùng this / these", "Nói cỡ, màu"],
    explainVi: ["Hỏi giá một món: How much is this? Nhiều món hoặc đồ có đôi: How much are these shoes?", "Quần áo có đôi luôn là số nhiều: shoes, trousers, glasses."],
    examples: pairs(`How much is this shirt?|Áo này bao nhiêu?\nHow much are these shoes?|Đôi giày này bao nhiêu?\nCan I try it on?|Tôi thử được không?`),
    words: words(`shirt|áo sơ mi|/ʃɜːt/|👔|This shirt is nice.|Áo này đẹp.
dress|váy liền|/dres/|👗|A blue dress.|Chiếc váy xanh.
shoes|giày|/ʃuːz/|👟|These shoes are cheap.|Đôi giày này rẻ.
bag|túi|/bæɡ/|👜|I need a bag.|Tôi cần một cái túi.
glasses|kính|/ˈɡlɑː.sɪz/|👓|Where are my glasses?|Kính tôi đâu?
money|tiền|/ˈmʌn.i/|💵|I don't have much money.|Tôi không có nhiều tiền.
cheap|rẻ|/tʃiːp/|🏷️|It's cheap.|Nó rẻ.
expensive|đắt|/ɪkˈspen.sɪv/|💎|That's too expensive.|Đắt quá.`),
    pronunciation: "cheap /iː/ kéo dài, còn chip /ɪ/ ngắn. shoes kết thúc bằng /z/.",
    dialog: dialog(`A|Can I help you?|Tôi giúp gì được cho bạn?\nB|Yes. How much is this shirt?|Vâng. Áo này bao nhiêu?\nA|It's twenty dollars.|Hai mươi đô la.\nB|Hmm, do you have a smaller size?|Có cỡ nhỏ hơn không?\nA|Yes, here you are.|Có, của bạn đây.\nB|Great, I'll take it.|Tốt, tôi lấy cái này.`),
    exercises: [fill("How much ___ these shoes?", "is / *are", "shoes số nhiều: are."), fill("___ dress is beautiful.", "These / *This", "dress số ít: This."), choice("Giá cao quá, bạn nói:", "It's cheap. / *That's too expensive.", "expensive = đắt."), order("Áo này bao nhiêu tiền?", "How much is this shirt", "How much + is + this + danh từ số ít."), choice("Bạn quyết định mua:", "*I'll take it. / I'm take it.", "I'll take it = Tôi lấy cái này.")],
    speaking: ["How much is this shirt?", "That's too expensive.", "I'll take it."], interests: ["travel"],
  },
  {
    id: "a1-directions", title: "Turn left at the bank", titleVi: "Hỏi đường", topic: "Đường đi", region: "airport", minutes: 11, grammar: "imperatives",
    goals: ["Hỏi và chỉ đường", "Dùng câu mệnh lệnh", "Nhắc lại để xác nhận"],
    explainVi: ["Mở đầu lịch sự: Excuse me, how do I get to...?", "Chỉ đường dùng động từ nguyên mẫu: Go straight. Turn left. Hãy nhắc lại để chắc chắn: So, left at the bank?"],
    examples: pairs(`Excuse me, where is the station?|Xin lỗi, nhà ga ở đâu?\nGo straight and turn right.|Đi thẳng rồi rẽ phải.`),
    words: words(`left|bên trái|/left/|⬅️|Turn left here.|Rẽ trái ở đây.
right|bên phải|/raɪt/|➡️|Turn right.|Rẽ phải.
straight|thẳng|/streɪt/|⬆️|Go straight.|Đi thẳng.
bank|ngân hàng|/bæŋk/|🏦|Stop at the bank.|Dừng ở ngân hàng.
hospital|bệnh viện|/ˈhɒs.pɪ.təl/|🏥|The hospital is far.|Bệnh viện xa.
station|nhà ga|/ˈsteɪ.ʃən/|🚉|Where is the station?|Nhà ga ở đâu?
bridge|cây cầu|/brɪdʒ/|🌉|Cross the bridge.|Đi qua cầu.
map|bản đồ|/mæp/|🗺️|Look at the map.|Nhìn bản đồ.`),
    pronunciation: "right /r/: cong lưỡi, không chạm vòm. light /l/: đầu lưỡi chạm chân răng trên. Hai từ này rất hay bị nhầm.",
    dialog: dialog(`A|Excuse me, how do I get to the hospital?|Xin lỗi, đến bệnh viện đi thế nào ạ?\nB|Go straight and cross the bridge.|Đi thẳng và qua cầu.\nA|OK, cross the bridge. Then?|Vâng, qua cầu. Rồi sao ạ?\nB|Turn left at the bank. It's on your right.|Rẽ trái ở ngân hàng. Nó ở bên phải.\nA|Thank you so much!|Cảm ơn nhiều!`),
    exercises: [choice("Mở đầu hỏi đường lịch sự:", "Hey you! / *Excuse me!", "Excuse me dùng để bắt chuyện lịch sự."), order("Rẽ trái ở ngân hàng.", "Turn left at the bank", "Turn + hướng + at + mốc."), choice("Nghe và chọn hướng", "Rẽ trái / *Rẽ phải / Đi thẳng", "Turn right = rẽ phải.", "Turn right."), fill("___ the bridge.", "*Cross / Crossing / Crosses", "Chỉ đường dùng động từ nguyên mẫu."), typed("Viết tiếng Anh: Đi thẳng.", "Go straight", "Go straight = đi thẳng.")],
    speaking: ["Excuse me, where is the station?", "Go straight.", "Turn left at the bank."], interests: ["travel", "vehicles"],
  },
];
