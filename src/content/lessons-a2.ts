import type { Lesson } from "@/lib/types";
import { choice, dialog, fill, order, pairs, typed, words } from "./build";
import { UPPER } from "./lessons-upper";

export const A2: (Lesson & { id: string })[] = [
  UPPER.a2,
  {
    id: "a2-weekend-plans", title: "Weekend Plans", titleVi: "Kế hoạch cuối tuần", topic: "Kế hoạch, be going to", region: "village", minutes: 16, grammar: "going-to",
    goals: ["Nói dự định bằng be going to", "Rủ bạn và trả lời lời rủ", "Từ chối lịch sự kèm lý do"],
    explainVi: ["be going to + động từ nguyên mẫu: việc đã định làm từ trước. I'm going to visit my aunt.", "Rủ rê: Do you want to...? hoặc Let's... Từ chối lịch sự: I'd love to, but... rồi nêu lý do."],
    examples: pairs(`I'm going to clean my room.|Tôi định dọn phòng.\nAre you going to come?|Bạn có định đến không?\nShe isn't going to work on Sunday.|Chủ nhật cô ấy không đi làm.`),
    words: words(`plan|kế hoạch|/plæn/|🗓️|Do you have a plan for Saturday?|Bạn có kế hoạch cho thứ Bảy chưa?
invite|mời|/ɪnˈvaɪt/|💌|I'm going to invite my classmates.|Tôi định mời các bạn cùng lớp.
party|bữa tiệc|/ˈpɑː.ti/|🎉|The party starts at six.|Bữa tiệc bắt đầu lúc sáu giờ.
picnic|buổi dã ngoại|/ˈpɪk.nɪk/|🧺|Let's have a picnic by the lake.|Mình đi dã ngoại bên hồ đi.
camping|cắm trại|/ˈkæm.pɪŋ/|⛺|We're going to go camping.|Chúng tôi định đi cắm trại.
museum|bảo tàng|/mjuːˈziː.əm/|🏛️|The museum is free on Sundays.|Bảo tàng miễn phí vào Chủ nhật.
busy|bận|/ˈbɪz.i/|😵|Sorry, I'm busy tonight.|Xin lỗi, tối nay tôi bận.
relax|thư giãn|/rɪˈlæks/|😌|I'm going to relax at home.|Tôi định thư giãn ở nhà.`),
    pronunciation: "Khi nói nhanh, going to thường nghe như gonna /ˈɡən.ə/. Nghe cho quen, còn khi viết vẫn viết going to.",
    dialog: dialog(`A|What are you going to do this weekend?|Cuối tuần này bạn định làm gì?\nB|I'm going to go camping with my cousins.|Mình định đi cắm trại với anh chị em họ.\nA|That sounds fun! Where are you going to stay?|Nghe vui đấy! Các bạn định ở đâu?\nB|Near Ba Vi. Do you want to come?|Gần Ba Vì. Bạn muốn đi cùng không?\nA|I'd love to, but I'm going to help my mum on Saturday.|Mình thích lắm, nhưng thứ Bảy mình phải giúp mẹ.\nB|No problem. Maybe next time!|Không sao. Để lần sau nhé!`),
    exercises: [fill("We ___ going to visit the museum.", "is / *are / be", "We đi với are."), fill("He's going to ___ his friends.", "inviting / invites / *invite", "Sau going to dùng động từ nguyên mẫu."), choice("Nghe và chọn nghĩa đúng", "*Tôi sẽ không đến bữa tiệc. / Tôi đã đến bữa tiệc. / Tôi thích bữa tiệc.", "I'm not going to come: không định đến.", "I'm not going to come to the party."), choice("Cách từ chối nào lịch sự nhất?", "No. / *I'd love to, but I'm busy. / I don't want.", "I'd love to, but... cho thấy bạn quý lời mời, rồi nêu lý do."), order("Cuối tuần này bạn định làm gì?", "What are you going to do this weekend", "What + are + you + going to + động từ."), typed("Viết tiếng Anh: Tôi định thư giãn ở nhà. (dùng going to)", "I'm going to relax at home / I am going to relax at home", "I'm going to + relax.")],
    speaking: ["I'm going to visit my grandparents.", "Do you want to come?", "I'd love to, but I'm busy."],
    reading: { text: "Hi Tom, this weekend is going to be great! On Saturday morning, I'm going to play football with my team. After lunch, we're going to have a picnic by the lake. My sister is going to make sandwiches. On Sunday, I'm not going to do anything. I'm just going to relax and read a book. What are you going to do? Your friend, Minh", vi: "Chào Tom, cuối tuần này sẽ rất tuyệt! Sáng thứ Bảy, mình định đá bóng với đội. Sau bữa trưa, bọn mình định đi dã ngoại bên hồ. Chị mình sẽ làm bánh mì kẹp. Chủ nhật mình không định làm gì cả, chỉ thư giãn và đọc sách. Bạn định làm gì? Bạn của cậu, Minh" },
    writing: "Viết tin nhắn 50-70 từ cho một người bạn: kể 3 việc bạn định làm cuối tuần này và rủ bạn ấy tham gia một việc.",
  },
  {
    id: "a2-weather", title: "Weather Forecast", titleVi: "Dự báo thời tiết", topic: "Thời tiết, will", region: "ocean", minutes: 15, grammar: "will",
    goals: ["Mô tả thời tiết", "Dự đoán bằng will", "Nghe hiểu bản tin thời tiết ngắn"],
    explainVi: ["Danh từ + y thành tính từ: rain → rainy, cloud → cloudy, sun → sunny. Nói It's sunny, không nói It's sun.", "Dự đoán dùng will + nguyên mẫu: It will rain tomorrow. Phủ định là won't."],
    examples: pairs(`It will be cloudy in Hanoi.|Hà Nội sẽ có mây.\nIt won't rain this afternoon.|Chiều nay sẽ không mưa.\nWhat's the weather like?|Thời tiết thế nào?`),
    interests: ["science"],
    words: words(`sunny|có nắng|/ˈsʌn.i/|☀️|It's sunny in Nha Trang.|Nha Trang đang nắng.
cloudy|nhiều mây|/ˈklaʊ.di/|☁️|It's a cloudy morning.|Một buổi sáng nhiều mây.
rainy|có mưa|/ˈreɪ.ni/|🌧️|I like to read on rainy days.|Tôi thích đọc sách vào ngày mưa.
windy|có gió|/ˈwɪn.di/|🌬️|It's too windy to ride a bike.|Gió quá, không đi xe đạp được.
storm|cơn bão|/stɔːm/|⛈️|A storm will arrive tonight.|Một cơn bão sẽ đến tối nay.
snow|tuyết|/snəʊ/|❄️|There is snow on the mountain.|Có tuyết trên núi.
temperature|nhiệt độ|/ˈtem.prə.tʃər/|🌡️|The temperature will drop to 12 degrees.|Nhiệt độ sẽ giảm xuống 12 độ.
rainbow|cầu vồng|/ˈreɪn.bəʊ/|🌈|Look, a rainbow!|Nhìn kìa, cầu vồng!`),
    pronunciation: "won't /wəʊnt/ khác want /wɒnt/. won't có âm /əʊ/, môi tròn dần lại.",
    dialog: dialog(`A|What's the weather like today?|Hôm nay thời tiết thế nào?\nB|It's sunny now, but it will rain this afternoon.|Giờ thì nắng, nhưng chiều sẽ mưa.\nA|Oh no! We have a football match at four.|Ôi không! Bốn giờ mình có trận bóng.\nB|Take a raincoat. It will be windy, too.|Mang áo mưa đi. Trời cũng sẽ có gió nữa.\nA|Will it be better tomorrow?|Mai có đẹp hơn không?\nB|Yes. It won't rain tomorrow.|Có. Mai không mưa đâu.`),
    exercises: [fill("It ___ rain tomorrow. Take an umbrella!", "*will / won't / is", "Khuyên mang ô nghĩa là trời sẽ mưa: will rain."), choice("Câu nào đúng?", "It's sun today. / *It's sunny today. / It sunny today.", "Cần is và tính từ sunny."), choice("Nghe bản tin: thời tiết miền Bắc ngày mai thế nào?", "Nắng / *Bão / Tuyết", "A storm will arrive: sẽ có bão.", "Good evening. Tomorrow, a storm will arrive in the north."), fill("Don't worry, it ___ be cold. You don't need a coat.", "will / *won't / isn't", "Không cần áo khoác vì trời sẽ không lạnh: won't be."), order("Thời tiết thế nào?", "What is the weather like", "What is + the weather + like: hỏi thời tiết ra sao."), typed("Viết tiếng Anh: Ngày mai trời sẽ mưa.", "It will rain tomorrow / It'll rain tomorrow / Tomorrow it will rain / It will be rainy tomorrow", "It will rain: chủ ngữ là It.")],
    speaking: ["What's the weather like today?", "It will be cloudy tomorrow.", "It won't rain this afternoon."],
    reading: { text: "Good morning! Here is the weather for today. In the north, it will be cloudy and cool, with a temperature of 18 degrees. In central Vietnam, there will be heavy rain and strong wind, so please don't go fishing. In the south, it will be hot and sunny in the morning, but there will be some rain in the late afternoon. Have a nice day!", vi: "Chào buổi sáng! Đây là thời tiết hôm nay. Miền Bắc nhiều mây và mát, nhiệt độ 18 độ. Miền Trung có mưa to và gió mạnh, vì vậy xin đừng ra khơi đánh cá. Miền Nam buổi sáng nắng nóng, nhưng cuối chiều có mưa. Chúc một ngày tốt lành!" },
    writing: "Viết bản tin thời tiết 50-70 từ cho nơi bạn sống: hôm nay thế nào, ngày mai sẽ ra sao, mọi người nên mang theo gì.",
  },
  {
    id: "a2-two-cities", title: "Two Cities", titleVi: "So sánh hai thành phố", topic: "So sánh hơn và nhất", region: "castle", minutes: 18, grammar: "comparatives",
    goals: ["So sánh hai nơi bằng -er / more... than", "Nói nơi nhất bằng the -est / the most", "Nêu lý do bạn thích một nơi"],
    explainVi: ["Tính từ ngắn thêm -er: quieter than. Tính từ dài dùng more: more crowded than. Không dùng cả hai: more bigger là sai.", "Nhất: the biggest, the most modern. Bất quy tắc: good → better → the best; bad → worse → the worst."],
    examples: pairs(`Da Lat is cooler than Ho Chi Minh City.|Đà Lạt mát hơn Thành phố Hồ Chí Minh.\nHanoi is older than Da Nang.|Hà Nội lâu đời hơn Đà Nẵng.\nThis is the best street food in town.|Đây là món ăn đường phố ngon nhất thị trấn.`),
    interests: ["travel"],
    words: words(`crowded|đông đúc|/ˈkraʊ.dɪd/|👥|The market is more crowded at night.|Chợ đông hơn vào buổi tối.
quiet|yên tĩnh|/ˈkwaɪ.ət/|🤫|My village is very quiet.|Làng tôi rất yên tĩnh.
noisy|ồn ào|/ˈnɔɪ.zi/|📢|This street is noisy.|Con phố này ồn ào.
modern|hiện đại|/ˈmɒd.ən/|🏢|It's a modern building.|Đó là một tòa nhà hiện đại.
ancient|cổ kính|/ˈeɪn.ʃənt/|🏯|Hue has many ancient buildings.|Huế có nhiều công trình cổ kính.
traffic|giao thông, xe cộ|/ˈtræf.ɪk/|🚦|There is too much traffic here.|Ở đây quá nhiều xe cộ.
mountain|núi|/ˈmaʊn.tɪn/|⛰️|Fansipan is the highest mountain in Vietnam.|Fansipan là ngọn núi cao nhất Việt Nam.
countryside|nông thôn|/ˈkʌn.tri.saɪd/|🌾|Life in the countryside is slower.|Cuộc sống ở nông thôn chậm hơn.`),
    pronunciation: "than thường đọc nhẹ thành /ðən/: bigger than /ˈbɪɡ.ə ðən/. Nhấn vào tính từ, không nhấn than.",
    dialog: dialog(`A|Which city do you like better, Hanoi or Da Lat?|Bạn thích thành phố nào hơn, Hà Nội hay Đà Lạt?\nB|I like Da Lat better. It's quieter and cooler.|Tôi thích Đà Lạt hơn. Ở đó yên tĩnh và mát hơn.\nA|But Hanoi is more interesting! There is more to do.|Nhưng Hà Nội thú vị hơn! Có nhiều thứ để làm hơn.\nB|That's true. And Hanoi has the best noodles.|Đúng thế. Mà Hà Nội có món bún, phở ngon nhất.\nA|Is it more expensive to live there?|Sống ở đó có đắt hơn không?\nB|Yes, a little. The traffic is worse, too.|Có, hơn một chút. Giao thông cũng tệ hơn.`),
    exercises: [fill("Da Lat is ___ than Hanoi in summer.", "cool / *cooler / coolest", "So sánh hai nơi, tính từ ngắn: cooler than."), fill("This is the ___ building in the city.", "taller / *tallest / most tall", "Có the và so với cả thành phố: tallest."), choice("Câu nào đúng?", "Cities are more noisier than villages. / *Cities are noisier than villages. / Cities are noisy than villages.", "noisy → noisier, không thêm more."), fill("The traffic here is ___ than in my town.", "bad / badder / *worse", "bad → worse → the worst."), order("Hà Nội đông hơn Huế.", "Hanoi is more crowded than Hue", "Tính từ dài: more + crowded + than."), typed("Viết tiếng Anh: Làng tôi yên tĩnh hơn thành phố.", "My village is quieter than the city / My village is more quiet than the city", "quiet → quieter than.")],
    speaking: ["Da Lat is cooler than Hanoi.", "It's more crowded at night.", "It's the best city in the world."],
    reading: { text: "Lan moved from a small village to Ho Chi Minh City last year. The city is much bigger and more modern than her village. There are more shops, and she has a better job. But life is more expensive, and the traffic is the worst part of her day. At weekends she goes back to the countryside. The air is cleaner, the nights are quieter, and her mother's food is still the best.", vi: "Năm ngoái Lan chuyển từ một ngôi làng nhỏ đến Thành phố Hồ Chí Minh. Thành phố lớn hơn và hiện đại hơn làng cô nhiều. Có nhiều cửa hàng hơn, và cô có công việc tốt hơn. Nhưng cuộc sống đắt đỏ hơn, và giao thông là phần tệ nhất trong ngày. Cuối tuần cô về quê. Không khí sạch hơn, đêm yên tĩnh hơn, và món mẹ nấu vẫn ngon nhất." },
    writing: "Viết 60-80 từ so sánh hai nơi bạn biết (thành phố, trường, nơi làm việc). Dùng ít nhất 4 câu so sánh hơn và 1 câu so sánh nhất.",
  },
  {
    id: "a2-cooking", title: "Let's Cook!", titleVi: "Cùng nấu ăn", topic: "Nấu ăn, much và many", region: "garden", minutes: 17, grammar: "much-many",
    goals: ["Hỏi số lượng bằng How much / How many", "Dùng a few, a little, a lot of", "Làm theo và viết công thức đơn giản"],
    explainVi: ["Đếm được: How many eggs?, a few eggs. Không đếm được: How much sugar?, a little sugar. a lot of dùng cho cả hai.", "Công thức dùng câu mệnh lệnh theo thứ tự: First, ... Then, ... Finally, ..."],
    examples: pairs(`How many eggs do we need?|Ta cần bao nhiêu quả trứng?\nHow much flour is there?|Có bao nhiêu bột mì?\nAdd a little salt.|Cho thêm một chút muối.`),
    words: words(`salt|muối|/sɒlt/|🧂|There isn't much salt left.|Không còn nhiều muối.
butter|bơ|/ˈbʌt.ər/|🧈|Melt the butter first.|Làm chảy bơ trước.
onion|hành tây|/ˈʌn.jən/|🧅|Cut the onion into small pieces.|Cắt nhỏ hành tây.
tomato|cà chua|/təˈmɑː.təʊ/|🍅|I need one more tomato.|Tôi cần thêm một quả cà chua.
potato|khoai tây|/pəˈteɪ.təʊ/|🥔|Wash the potato well.|Rửa sạch củ khoai tây.
garlic|tỏi|/ˈɡɑː.lɪk/|🧄|How much garlic do you want?|Bạn muốn bao nhiêu tỏi?
cheese|phô mai|/tʃiːz/|🧀|Put some cheese on top.|Rắc một ít phô mai lên trên.
fry|chiên, rán|/fraɪ/|🍳|Fry the eggs for two minutes.|Rán trứng trong hai phút.`),
    pronunciation: "of trong a lot of, a cup of đọc rất nhẹ /əv/ và nối vào từ trước: a cup of tea /ə ˈkʌp əv tiː/.",
    dialog: dialog(`A|Let's make an omelette. How many eggs do we have?|Mình làm trứng ốp cuộn đi. Có bao nhiêu quả trứng?\nB|We have a lot of eggs, but only a little cheese.|Có nhiều trứng, nhưng chỉ còn một ít phô mai.\nA|That's enough. How much butter do we need?|Vậy là đủ. Cần bao nhiêu bơ?\nB|Just one spoon. First, cut the onion.|Một thìa thôi. Đầu tiên, cắt hành tây.\nA|Then what?|Rồi sao nữa?\nB|Then mix the eggs and add a little salt.|Rồi đánh trứng và cho thêm chút muối.`),
    exercises: [fill("How ___ tomatoes do you need?", "much / *many", "tomatoes đếm được, số nhiều: How many."), fill("There isn't ___ butter.", "*much / many / a few", "butter không đếm được, câu phủ định: much."), fill("Add a ___ salt, please.", "few / *little / many", "salt không đếm được: a little."), choice("Nghe và chọn: cần mấy củ khoai tây?", "Hai / *Ba / Không cần", "three potatoes: ba củ.", "We need three potatoes and one onion."), order("Ta cần bao nhiêu quả trứng?", "How many eggs do we need", "How many + danh từ số nhiều + do we need."), typed("Viết tiếng Anh: Có bao nhiêu muối? (bắt đầu bằng How)", "How much salt is there", "salt không đếm được: How much salt is there?")],
    speaking: ["How many eggs do we need?", "Add a little salt.", "First, cut the onion."],
    reading: { text: "Easy egg fried rice for two people. You need two cups of cold rice, three eggs, one onion, a little garlic and some vegetables. First, cut the onion and the garlic. Then fry them in hot oil for one minute. Next, add the eggs and mix quickly. Finally, add the rice, the vegetables and a little salt. Cook for five minutes. Children: ask an adult for help with the knife and the hot pan!", vi: "Cơm chiên trứng đơn giản cho hai người. Bạn cần hai cốc cơm nguội, ba quả trứng, một củ hành tây, một ít tỏi và vài loại rau. Đầu tiên, cắt hành và tỏi. Rồi phi trong dầu nóng một phút. Tiếp theo, cho trứng vào và đảo nhanh. Cuối cùng, cho cơm, rau và một chút muối. Nấu năm phút. Các bạn nhỏ: hãy nhờ người lớn giúp khi dùng dao và chảo nóng!" },
    writing: "Viết công thức một món bạn thích (50-80 từ). Liệt kê nguyên liệu với số lượng, rồi dùng First, Then, Next, Finally.",
  },
  {
    id: "a2-doctor", title: "At the Doctor's", titleVi: "Đi khám bệnh", topic: "Sức khỏe, should", region: "village", minutes: 17, grammar: "should",
    goals: ["Mô tả triệu chứng", "Hiểu lời dặn của bác sĩ", "Cho lời khuyên bằng should / shouldn't"],
    explainVi: ["Nói bệnh: I have a + bệnh (I have a headache, I have a fever). Nói chỗ đau: My back hurts.", "Lời khuyên: should + nguyên mẫu (You should rest), không nên: shouldn't."],
    examples: pairs(`I have a sore throat.|Tôi bị đau họng.\nYou should drink more water.|Bạn nên uống nhiều nước hơn.\nYou shouldn't go to work today.|Hôm nay bạn không nên đi làm.`),
    words: words(`headache|đau đầu|/ˈhed.eɪk/|🤕|I have a bad headache.|Tôi đau đầu dữ dội.
fever|sốt|/ˈfiː.vər/|🤒|The baby has a fever.|Em bé bị sốt.
cough|ho|/kɒf/|😷|He has a cough.|Anh ấy bị ho.
cold|cảm lạnh|/kəʊld/|🤧|I think I have a cold.|Tôi nghĩ mình bị cảm lạnh.
medicine|thuốc|/ˈmed.ɪ.sən/|💊|Take this medicine after meals.|Uống thuốc này sau bữa ăn.
rest|nghỉ ngơi|/rest/|🛌|You need to rest for two days.|Bạn cần nghỉ ngơi hai ngày.
healthy|khỏe mạnh|/ˈhel.θi/|💪|Vegetables keep you healthy.|Rau giúp bạn khỏe mạnh.
nurse|y tá|/nɜːs/|👩‍⚕️|The nurse was very kind.|Cô y tá rất tốt bụng.`),
    pronunciation: "ache đọc /eɪk/, không đọc 'ách': headache /ˈhed.eɪk/. Chữ l trong should câm: /ʃʊd/. cough kết thúc bằng /f/.",
    dialog: dialog(`A|Good morning. What's the matter?|Chào buổi sáng. Bạn bị sao vậy?\nB|I have a fever and my throat hurts.|Tôi bị sốt và đau họng.\nA|When did it start?|Bắt đầu từ khi nào?\nB|Two days ago.|Hai ngày trước.\nA|You should rest and drink a lot of water. Take this medicine twice a day.|Bạn nên nghỉ ngơi và uống nhiều nước. Uống thuốc này hai lần một ngày.\nB|Should I stay home from work?|Tôi có nên nghỉ làm ở nhà không?\nA|Yes, you shouldn't go to work this week.|Có, tuần này bạn không nên đi làm.`),
    exercises: [fill("You look tired. You ___ go to bed early.", "*should / shouldn't / are", "Khuyên nên làm: should."), fill("She has a cough. She ___ drink cold water.", "should / *shouldn't", "Khuyên không nên: shouldn't."), choice("Câu nào đúng?", "I have headache. / *I have a headache. / I am headache.", "I have + a + headache."), choice("Nghe lời dặn: uống thuốc mấy lần một ngày?", "Một lần / Hai lần / *Ba lần", "three times a day: ba lần một ngày.", "Take this medicine three times a day."), order("Bạn nên uống nhiều nước hơn.", "You should drink more water", "should + nguyên mẫu, không thêm to."), typed("Viết tiếng Anh: Tôi bị sốt.", "I have a fever / I've got a fever / I have got a fever", "I have a fever.")],
    speaking: ["I have a headache.", "My throat hurts.", "You should rest."],
    parentTip: "Bài này dạy tiếng Anh, không thay lời khuyên y tế. Khi trẻ ốm, hãy đưa đi khám.",
    reading: { text: "Dear Miss Hoa, I'm sorry, but I can't come to class today. I have a bad cold and a fever. I went to the doctor this morning. She said I should stay at home and rest for two days. She gave me some medicine, too. Could you please send me the homework? I hope to see you on Thursday. Best wishes, Nam", vi: "Thưa cô Hoa, em xin lỗi, hôm nay em không đến lớp được. Em bị cảm nặng và sốt. Sáng nay em đã đi khám. Bác sĩ nói em nên ở nhà nghỉ hai ngày, và cũng cho em thuốc. Cô có thể gửi bài tập về nhà cho em được không ạ? Em hy vọng gặp cô vào thứ Năm. Trân trọng, Nam" },
    writing: "Viết tin nhắn xin nghỉ học hoặc nghỉ làm (50-70 từ): xin lỗi, nêu triệu chứng, bác sĩ dặn gì, khi nào bạn quay lại.",
  },
  {
    id: "a2-film", title: "A Film I Loved", titleVi: "Kể về một bộ phim", topic: "Phim ảnh, tính từ -ed và -ing", region: "ocean", minutes: 17, grammar: "ed-ing",
    goals: ["Nói thể loại và nội dung phim", "Phân biệt bored và boring", "Nêu ý kiến kèm because"],
    explainVi: ["-ing mô tả vật gây cảm xúc: The film was boring. -ed mô tả người có cảm xúc: I was bored.", "Kể tóm tắt phim thường dùng hiện tại đơn: It's about a robot. The robot wants to go home."],
    examples: pairs(`The ending was surprising.|Cái kết thật bất ngờ.\nI was surprised by the ending.|Tôi bất ngờ vì cái kết.\nI loved it because it was funny.|Tôi rất thích vì nó hài hước.`),
    interests: ["games", "robots", "space"],
    words: words(`film|bộ phim|/fɪlm/|🎬|It's a film about friendship.|Đó là bộ phim về tình bạn.
actor|diễn viên|/ˈæk.tər/|🎭|The main actor was amazing.|Diễn viên chính rất xuất sắc.
cartoon|phim hoạt hình|/kɑːˈtuːn/|📺|My son loves this cartoon.|Con trai tôi mê phim hoạt hình này.
hero|người hùng|/ˈhɪə.rəʊ/|🦸|The hero saves the city.|Người hùng cứu thành phố.
exciting|hấp dẫn, gay cấn|/ɪkˈsaɪ.tɪŋ/|🤩|The race was exciting.|Cuộc đua thật gay cấn.
boring|nhàm chán|/ˈbɔː.rɪŋ/|🥱|The first part was boring.|Phần đầu nhàm chán.
scary|đáng sợ|/ˈskeə.ri/|👻|It's too scary for children.|Nó quá đáng sợ với trẻ em.
funny|hài hước|/ˈfʌn.i/|😂|The robot is really funny.|Chú robot thật sự hài hước.`),
    pronunciation: "Đuôi -ed trong bored /bɔːd/, surprised /səˈpraɪzd/ là một âm /d/ nhẹ, không thêm âm tiết. interested có 3 âm tiết: /ˈɪn.trə.stɪd/.",
    dialog: dialog(`A|Did you watch anything good last night?|Tối qua bạn có xem gì hay không?\nB|Yes, a film about a lost robot. It was so exciting!|Có, một phim về chú robot đi lạc. Hấp dẫn lắm!\nA|What happens in the story?|Chuyện kể gì vậy?\nB|The robot wants to go home, and a little girl helps him.|Chú robot muốn về nhà, và một cô bé giúp chú.\nA|Was it scary?|Có đáng sợ không?\nB|Not really. It was funny, and I was surprised by the ending.|Không hẳn. Phim hài hước, và mình bất ngờ vì cái kết.`),
    exercises: [fill("The film was three hours long. I was ___.", "boring / *bored", "Người có cảm xúc: bored."), fill("The story is really ___.", "*interesting / interested", "Vật gây cảm xúc: interesting."), choice("I'm boring nghĩa là:", "Tôi đang thấy chán / *Tôi là người tẻ nhạt / Tôi thích phim này", "Muốn nói 'tôi thấy chán' phải là I'm bored."), choice("Nghe: người nói thấy bộ phim thế nào?", "*Đáng sợ / Hài hước / Nhàm chán", "too scary: quá đáng sợ.", "I didn't finish the film because it was too scary."), order("Tôi thích nó vì nó hài hước.", "I liked it because it was funny", "because + chủ ngữ + động từ."), typed("Viết tiếng Anh: Bộ phim nói về một chú robot. (bắt đầu bằng The film)", "The film is about a robot / The film was about a robot", "is about: nói về, kể về.")],
    speaking: ["The film is about a lost robot.", "I was surprised by the ending.", "I loved it because it was funny."],
    reading: { text: "The Last Train Home is a film about two brothers. They get on the wrong train and arrive in a strange town at night. At first they are frightened, but they meet an old musician and he helps them. The music is beautiful and the young actors are excellent. The middle part is a little slow, but the ending is exciting. I was a bit sad when it finished. I think it's a good film for the whole family.", vi: "Chuyến tàu cuối về nhà là phim về hai anh em. Họ lên nhầm tàu và đến một thị trấn lạ vào ban đêm. Ban đầu họ sợ hãi, nhưng rồi gặp một nhạc công già và được ông giúp. Âm nhạc rất hay và các diễn viên nhí xuất sắc. Phần giữa hơi chậm, nhưng cái kết hấp dẫn. Tôi hơi buồn khi phim hết. Tôi nghĩ đây là phim hay cho cả gia đình." },
    writing: "Viết 60-80 từ về một bộ phim hoặc truyện bạn thích: nó nói về ai, chuyện gì xảy ra, bạn cảm thấy thế nào và vì sao.",
  },
  {
    id: "a2-childhood", title: "When I Was Little", titleVi: "Khi tôi còn nhỏ", topic: "Kỷ niệm, used to", region: "farm", minutes: 17, grammar: "used-to",
    goals: ["Kể thói quen ngày xưa bằng used to", "So sánh xưa và nay", "Hỏi về tuổi thơ của người khác"],
    explainVi: ["used to + nguyên mẫu: việc trước đây hay làm, nay không còn. I used to live on a farm.", "Phủ định và câu hỏi dùng did, bỏ d: I didn't use to like fish. Did you use to walk to school?"],
    examples: pairs(`I used to climb trees.|Hồi trước tôi hay trèo cây.\nWe didn't use to have a TV.|Ngày xưa nhà tôi không có tivi.\nDid you use to play outside?|Hồi nhỏ bạn có hay chơi ngoài trời không?`),
    words: words(`childhood|tuổi thơ|/ˈtʃaɪld.hʊd/|🧒|I had a happy childhood.|Tôi có một tuổi thơ hạnh phúc.
village|ngôi làng|/ˈvɪl.ɪdʒ/|🏘️|We used to live in a small village.|Chúng tôi từng sống ở một ngôi làng nhỏ.
kite|con diều|/kaɪt/|🪁|My grandfather made this kite.|Ông tôi làm con diều này.
marbles|bi ve|/ˈmɑː.bəlz/|🔮|We used to play marbles after school.|Tan học chúng tôi hay chơi bi.
letter|bức thư|/ˈlet.ər/|✉️|She used to write me a letter every month.|Bà từng viết cho tôi mỗi tháng một lá thư.
radio|đài, radio|/ˈreɪ.di.əʊ/|📻|My parents used to listen to the radio.|Bố mẹ tôi từng hay nghe đài.
field|cánh đồng|/fiːld/|🌾|The children ran across the field.|Lũ trẻ chạy qua cánh đồng.
remember|nhớ|/rɪˈmem.bər/|💭|I still remember that summer.|Tôi vẫn nhớ mùa hè ấy.`),
    pronunciation: "used to đọc liền /ˈjuːs.tə/, âm s vô thanh. Khác với used /juːzd/ trong I used a knife.",
    dialog: dialog(`A|Grandma, what did you use to do after school?|Bà ơi, tan học bà hay làm gì ạ?\nB|I used to fly a kite in the field behind our house.|Bà hay thả diều ở cánh đồng sau nhà.\nA|Didn't you watch TV?|Bà không xem tivi ạ?\nB|No, we didn't use to have a TV. We listened to the radio.|Không, ngày đó nhà không có tivi. Nhà mình nghe đài.\nA|Was life harder then?|Hồi đó sống vất vả hơn ạ?\nB|In some ways, yes. But we were very happy.|Có phần nào. Nhưng nhà mình rất vui.`),
    exercises: [fill("My father ___ walk to school.", "use to / *used to / is used", "Câu khẳng định: used to + nguyên mẫu."), fill("We didn't ___ have a computer.", "*use to / used to", "Đã có didn't nên bỏ d: use to."), choice("He used to smoke nghĩa là:", "Ông ấy đang hút thuốc / *Trước đây ông ấy hút thuốc, giờ không còn / Ông ấy sẽ hút thuốc", "used to: thói quen trước đây, nay đã hết."), choice("Nghe: ngày trước cô ấy sống ở đâu?", "Ở thành phố / *Ở nông trại / Gần biển", "on a farm: ở nông trại.", "I live in the city now, but I used to live on a farm."), order("Hồi nhỏ bạn có hay chơi ngoài trời không?", "Did you use to play outside", "Did + chủ ngữ + use to + nguyên mẫu."), typed("Viết tiếng Anh: Tôi từng sống ở một ngôi làng nhỏ.", "I used to live in a small village", "used to + live.")],
    speaking: ["I used to live in a small village.", "Did you use to play outside?", "I still remember that summer."],
    parentTip: "Bố mẹ và ông bà kể một trò chơi ngày xưa, rồi cùng con nói lại bằng I used to...",
    reading: { text: "When my mother was a child, she used to live in the countryside. She used to get up at five and feed the chickens before school. There weren't any buses, so she walked three kilometres every day. In the evening, the whole family used to sit together and listen to the radio. Now she lives in a flat in the city and drives to work. She says life is easier today, but she misses the stars.", vi: "Khi mẹ tôi còn nhỏ, mẹ sống ở nông thôn. Mẹ thường dậy lúc năm giờ và cho gà ăn trước khi đi học. Không có xe buýt nên ngày nào mẹ cũng đi bộ ba cây số. Buổi tối cả nhà thường ngồi quây quần nghe đài. Giờ mẹ sống trong căn hộ ở thành phố và lái xe đi làm. Mẹ nói cuộc sống nay dễ hơn, nhưng mẹ nhớ những vì sao." },
    writing: "Viết 60-80 từ về tuổi thơ của bạn hoặc của bố mẹ: 3 việc ngày xưa hay làm (used to) và hiện nay khác thế nào.",
  },
  {
    id: "a2-rules", title: "Rules and Safety", titleVi: "Nội quy và an toàn", topic: "Nội quy, have to và must", region: "castle", minutes: 17, grammar: "have-to",
    goals: ["Nói việc bắt buộc bằng have to / must", "Phân biệt mustn't và don't have to", "Hiểu biển báo, nội quy đơn giản"],
    explainVi: ["Bắt buộc: You have to wear a helmet / You must stop here. He/She dùng has to.", "Rất dễ nhầm: mustn't = cấm. don't have to = không cần, làm cũng được, không làm cũng được."],
    examples: pairs(`You must stop at a red light.|Bạn phải dừng khi đèn đỏ.\nYou mustn't use your phone here.|Bạn không được dùng điện thoại ở đây.\nYou don't have to pay. It's free.|Bạn không cần trả tiền. Miễn phí mà.`),
    interests: ["work", "vehicles"],
    words: words(`rule|nội quy, quy tắc|/ruːl/|📋|This is an important rule.|Đây là một quy tắc quan trọng.
helmet|mũ bảo hiểm|/ˈhel.mət/|⛑️|You have to wear a helmet.|Bạn phải đội mũ bảo hiểm.
seat belt|dây an toàn|/ˈsiːt ˌbelt/|🚗|Put on your seat belt, please.|Hãy thắt dây an toàn.
danger|nguy hiểm|/ˈdeɪn.dʒər/|⚠️|The sign says "Danger".|Biển báo ghi "Nguy hiểm".
stop|dừng lại|/stɒp/|🛑|All cars must stop here.|Mọi xe phải dừng ở đây.
gloves|găng tay|/ɡlʌvz/|🧤|Workers have to wear gloves.|Công nhân phải đeo găng tay.
uniform|đồng phục|/ˈjuː.nɪ.fɔːm/|👔|She has to wear a uniform.|Cô ấy phải mặc đồng phục.
exit|lối ra|/ˈek.sɪt/|🚪|Where is the exit?|Lối ra ở đâu?`),
    pronunciation: "have to đọc /ˈhæf.tə/, has to đọc /ˈhæs.tə/. Chữ t đầu trong mustn't câm: /ˈmʌs.ənt/.",
    dialog: dialog(`A|Welcome to the site. You have to wear a helmet and boots.|Chào mừng đến công trường. Anh phải đội mũ và đi ủng.\nB|Do I have to wear gloves, too?|Tôi có phải đeo găng tay không?\nA|You don't have to today. We're only looking around.|Hôm nay không cần. Ta chỉ đi xem thôi.\nB|OK. Can I take photos?|Vâng. Tôi chụp ảnh được không?\nA|Yes, but you mustn't walk near the machines.|Được, nhưng không được đi gần máy móc.\nB|I understand. Where is the exit?|Tôi hiểu rồi. Lối ra ở đâu?`),
    exercises: [fill("She ___ wear a uniform at work.", "have to / *has to / must to", "She đi với has to."), choice("It's Sunday. You ___ get up early.", "mustn't / *don't have to", "Không bắt buộc thì dùng don't have to; mustn't là cấm."), choice("Biển cấm hút thuốc nghĩa là:", "You don't have to smoke here. / *You mustn't smoke here. / You should smoke here.", "Cấm: mustn't."), choice("Nghe: phải làm gì?", "Tháo mũ / *Đội mũ bảo hiểm / Mua mũ", "You must wear a helmet: phải đội mũ bảo hiểm.", "Stop, please. You must wear a helmet here."), order("Tôi có phải đeo găng tay không?", "Do I have to wear gloves", "Do + chủ ngữ + have to + nguyên mẫu."), typed("Viết tiếng Anh: Bạn không cần trả tiền. (dùng have to)", "You don't have to pay / You do not have to pay", "don't have to: không cần.")],
    speaking: ["You have to wear a helmet.", "You mustn't use your phone here.", "You don't have to pay."],
    reading: { text: "Swimming pool rules. You must have a shower before you swim. You have to wear a swimming cap. Children under ten must come with an adult. You mustn't run near the water, and you mustn't bring food into the pool area. You don't have to bring a towel: we have free towels at the front desk. The pool closes at eight. Thank you and have fun!", vi: "Nội quy hồ bơi. Bạn phải tắm trước khi bơi. Bạn phải đội mũ bơi. Trẻ dưới mười tuổi phải đi cùng người lớn. Không được chạy gần mép nước và không được mang đồ ăn vào khu vực hồ. Bạn không cần mang khăn: quầy lễ tân có khăn miễn phí. Hồ đóng cửa lúc tám giờ. Xin cảm ơn, chúc vui vẻ!" },
    writing: "Viết 6 quy định cho lớp học hoặc nơi làm việc của bạn: 2 câu have to / must, 2 câu mustn't, 2 câu don't have to.",
  },
  {
    id: "a2-phone", title: "On the Phone", titleVi: "Gọi điện và hẹn gặp", topic: "Điện thoại, lịch hẹn", region: "city", minutes: 16, grammar: "present-continuous",
    goals: ["Mở đầu và kết thúc cuộc gọi", "Hẹn giờ và đổi lịch", "Nhờ nhắc lại khi nghe chưa rõ"],
    explainVi: ["Trên điện thoại nói This is Nam hoặc It's Nam, không nói I am Nam. Hỏi ai gọi: Who's calling, please?", "Lịch hẹn đã chốt dùng hiện tại tiếp diễn: I'm meeting Lan at ten tomorrow."],
    examples: pairs(`Hello, this is Nam. Can I speak to Lan?|A lô, Nam đây. Cho tôi gặp Lan được không?\nI'm meeting a client at three.|Ba giờ tôi gặp khách hàng.\nCould you say that again, please?|Bạn nhắc lại được không?`),
    interests: ["work"],
    words: words(`call|gọi điện|/kɔːl/|📞|I'll call you tonight.|Tối nay tôi sẽ gọi cho bạn.
message|tin nhắn, lời nhắn|/ˈmes.ɪdʒ/|💬|Can I leave a message?|Tôi để lại lời nhắn được không?
meeting|cuộc họp|/ˈmiː.tɪŋ/|👥|The meeting is at nine.|Cuộc họp lúc chín giờ.
email|thư điện tử|/ˈiː.meɪl/|📧|Please send me an email.|Hãy gửi email cho tôi.
free|rảnh|/friː/|🙌|Are you free on Friday?|Thứ Sáu bạn rảnh không?
late|muộn, trễ|/leɪt/|⏰|Sorry, I'm going to be late.|Xin lỗi, tôi sẽ đến muộn.
wait|chờ|/weɪt/|⏳|Please wait a moment.|Vui lòng chờ một chút.
address|địa chỉ|/əˈdres/|📍|What's the address?|Địa chỉ là gì?`),
    pronunciation: "Đọc số điện thoại từng số một, ngắt theo nhóm 3-4 số. Số 0 đọc là zero hoặc oh. Ngữ điệu câu hỏi lịch sự đi lên ở cuối.",
    dialog: dialog(`A|Hello, this is Nam. Can I speak to Ms Brown, please?|A lô, tôi là Nam. Cho tôi gặp cô Brown được không?\nB|Speaking. Hi, Nam!|Tôi đây. Chào Nam!\nA|Are you free on Friday morning?|Sáng thứ Sáu cô rảnh không?\nB|Sorry, I'm meeting a client at ten. How about two o'clock?|Xin lỗi, mười giờ tôi gặp khách. Hai giờ chiều được không?\nA|Sorry, could you say that again?|Xin lỗi, cô nhắc lại được không?\nB|Two o'clock, in my office.|Hai giờ, ở văn phòng tôi.\nA|Perfect. See you on Friday!|Tuyệt. Hẹn gặp cô thứ Sáu!`),
    exercises: [choice("Tự xưng tên qua điện thoại thế nào?", "I am Nam. / *This is Nam. / Here is Nam.", "Trên điện thoại dùng This is + tên."), fill("I ___ Lan at ten tomorrow. (lịch đã hẹn)", "meet to / *'m meeting / met", "Lịch hẹn đã chốt: hiện tại tiếp diễn."), choice("Nghe: họ hẹn gặp lúc mấy giờ?", "Hai giờ / Ba giờ / *Ba rưỡi", "half past three: ba giờ rưỡi.", "Let's meet at half past three in my office."), choice("Bạn nghe không rõ, nên nói gì?", "What? / *Sorry, could you say that again? / Speak!", "Could you...? là cách nhờ lịch sự."), order("Tôi để lại lời nhắn được không?", "Can I leave a message", "Can I + động từ: xin phép."), typed("Viết tiếng Anh: Thứ Sáu bạn rảnh không?", "Are you free on Friday", "Are you free + on + thứ.")],
    speaking: ["Hello, this is Nam.", "Are you free on Friday?", "Sorry, could you say that again?"],
    reading: { text: "Hi Mr Nam, thank you for your call this morning. I'm sorry, but I can't meet you on Friday. I'm flying to Da Nang that day. Are you free next Monday at nine? We can meet at my office. The address is 25 River Street, on the third floor. Please call me if you're going to be late. Best regards, Helen Brown", vi: "Chào ông Nam, cảm ơn ông đã gọi sáng nay. Rất tiếc thứ Sáu tôi không gặp ông được, hôm đó tôi bay đi Đà Nẵng. Chín giờ sáng thứ Hai tới ông rảnh không? Ta có thể gặp ở văn phòng tôi. Địa chỉ là số 25 đường River, tầng ba. Xin gọi cho tôi nếu ông đến muộn. Trân trọng, Helen Brown" },
    writing: "Viết email 50-80 từ xin đổi lịch hẹn: xin lỗi, nêu lý do, đề nghị ngày giờ khác, kết thư lịch sự.",
  },
  {
    id: "a2-lights-out", title: "What Were You Doing?", titleVi: "Lúc đó bạn đang làm gì?", topic: "Kể sự việc, quá khứ tiếp diễn", region: "castle", minutes: 18, grammar: "past-continuous",
    goals: ["Dùng was / were + V-ing để dựng bối cảnh", "Kết hợp when và while", "Kể lại một sự việc bất ngờ"],
    explainVi: ["Quá khứ tiếp diễn: việc đang diễn ra lúc đó. I was cooking at seven o'clock.", "Việc dài + việc ngắn cắt ngang: I was cooking when the lights went out. Sau when là quá khứ đơn, sau while thường là was/were + V-ing."],
    examples: pairs(`I was sleeping when the phone rang.|Tôi đang ngủ thì điện thoại reo.\nWhat were you doing at eight?|Lúc tám giờ bạn đang làm gì?\nThey weren't listening.|Họ không lắng nghe.`),
    words: words(`light|đèn|/laɪt/|💡|The light went out suddenly.|Đèn bỗng tắt.
candle|cây nến|/ˈkæn.dəl/|🕯️|We lit a candle.|Chúng tôi thắp một cây nến.
noise|tiếng động|/nɔɪz/|🔊|I heard a strange noise.|Tôi nghe một tiếng động lạ.
dark|tối|/dɑːk/|🌑|The room was dark.|Căn phòng tối om.
neighbour|hàng xóm|/ˈneɪ.bər/|🏡|Our neighbour helped us.|Người hàng xóm đã giúp chúng tôi.
fall|ngã, rơi|/fɔːl/|🍂|Be careful, don't fall!|Cẩn thận, đừng ngã!
break|làm vỡ, hỏng|/breɪk/|💔|Don't break the glass.|Đừng làm vỡ cái ly.
laugh|cười|/lɑːf/|😆|The story made us laugh.|Câu chuyện khiến chúng tôi cười.`),
    pronunciation: "was trong câu thường đọc nhẹ /wəz/: I was /wəz/ reading. Chỉ nhấn /wɒz/ khi trả lời ngắn: Yes, I was.",
    dialog: dialog(`A|What were you doing when the lights went out?|Lúc mất điện bạn đang làm gì?\nB|I was having a shower! It was so dark.|Mình đang tắm! Tối om luôn.\nA|Oh no! I was cooking dinner.|Ôi không! Mình thì đang nấu bữa tối.\nB|Did you burn the food?|Bạn có làm cháy đồ ăn không?\nA|No, but while I was looking for a candle, I broke a cup.|Không, nhưng trong lúc tìm nến, mình làm vỡ một cái cốc.\nB|What a night!|Đúng là một đêm nhớ đời!`),
    exercises: [fill("I ___ TV when you called.", "watched / *was watching / am watching", "Việc đang diễn ra thì bị cắt ngang: was watching."), fill("They were playing when it ___ to rain.", "was starting / *started / starts", "Việc ngắn cắt ngang: quá khứ đơn."), fill("What ___ you doing at nine last night?", "was / *were / did", "you đi với were."), choice("Nghe: khi điện thoại reo, anh ấy đang làm gì?", "Nấu ăn / *Ngủ / Tắm", "was sleeping: đang ngủ.", "He was sleeping when the phone rang."), order("Lúc đó bạn đang làm gì?", "What were you doing", "What + were + you + V-ing."), typed("Viết tiếng Anh: Lúc bảy giờ tôi đang nấu ăn.", "I was cooking at seven o'clock / I was cooking at seven / At seven o'clock I was cooking / I was cooking at 7 o'clock", "was + cooking.")],
    speaking: ["I was cooking when the lights went out.", "What were you doing at eight?", "We were laughing."],
    reading: { text: "Last night I was doing my homework when I heard a strange noise in the kitchen. My parents were sleeping and the house was dark. I took a torch and walked slowly to the door. Something was moving under the table! I was really frightened. Then I heard a small \"meow\". Our neighbour's cat was eating our fish. I laughed so loudly that my father woke up.", vi: "Tối qua tôi đang làm bài tập thì nghe tiếng động lạ trong bếp. Bố mẹ tôi đang ngủ và nhà tối om. Tôi cầm đèn pin đi chầm chậm ra cửa. Có gì đó đang cử động dưới gầm bàn! Tôi sợ thật sự. Rồi tôi nghe một tiếng \"meo\" nhỏ. Con mèo nhà hàng xóm đang ăn cá nhà tôi. Tôi cười to đến nỗi bố tỉnh giấc." },
    writing: "Viết 70-90 từ kể một chuyện bất ngờ: lúc đó bạn đang làm gì, ở đâu, chuyện gì xảy ra, kết thúc thế nào. Dùng when và while.",
  },
  {
    id: "a2-tet", title: "Tet Holiday", titleVi: "Kể về Tết cho bạn nước ngoài", topic: "Lễ hội, ôn tập A2", region: "village", minutes: 20, grammar: "going-to",
    goals: ["Giới thiệu Tết bằng tiếng Anh", "Phối hợp hiện tại, quá khứ và tương lai", "Ôn lại các mẫu câu của cấp A2"],
    explainVi: ["Phong tục hằng năm dùng hiện tại đơn: We clean the house before Tet. Tết năm ngoái dùng quá khứ đơn: Last year we went to Hue. Tết tới dùng going to.", "Món ăn và tên riêng Việt Nam nên giữ nguyên rồi giải thích: Banh chung is a square rice cake."],
    examples: pairs(`We always visit our grandparents at Tet.|Tết nào chúng tôi cũng thăm ông bà.\nLast year I got a lot of lucky money.|Năm ngoái tôi được nhiều tiền lì xì.\nThis year we're going to stay at home.|Năm nay nhà tôi định ở nhà.`),
    words: words(`festival|lễ hội|/ˈfes.tɪ.vəl/|🎊|Tet is our biggest festival.|Tết là lễ hội lớn nhất của chúng tôi.
fireworks|pháo hoa|/ˈfaɪə.wɜːks/|🎆|We watched the fireworks at midnight.|Chúng tôi xem pháo hoa lúc nửa đêm.
lucky money|tiền lì xì|/ˈlʌk.i ˌmʌn.i/|🧧|Children get lucky money in red envelopes.|Trẻ em nhận tiền lì xì trong phong bao đỏ.
decorate|trang trí|/ˈdek.ə.reɪt/|🎍|We decorate the house with flowers.|Chúng tôi trang trí nhà bằng hoa.
blossom|hoa (trên cây)|/ˈblɒs.əm/|🌸|Peach blossom is popular in the north.|Hoa đào phổ biến ở miền Bắc.
traditional|truyền thống|/trəˈdɪʃ.ən.əl/|🏮|Banh chung is a traditional food.|Bánh chưng là món ăn truyền thống.
wish|lời chúc, chúc|/wɪʃ/|🙏|I wish you a happy new year.|Tôi chúc bạn năm mới hạnh phúc.
gather|sum họp|/ˈɡæð.ər/|👪|Families gather for a big dinner.|Các gia đình sum họp ăn bữa cơm lớn.`),
    pronunciation: "traditional nhấn âm thứ hai: traDItional. decorate nhấn âm đầu: DEcorate. wish kết thúc bằng /ʃ/, chu môi và đẩy hơi dài.",
    dialog: dialog(`A|What do Vietnamese people do at Tet?|Người Việt làm gì vào dịp Tết?\nB|First, we clean and decorate the house. Then families gather for a big dinner.|Đầu tiên, chúng tôi dọn và trang trí nhà. Rồi gia đình sum họp ăn bữa cơm lớn.\nA|What do you eat?|Các bạn ăn gì?\nB|We eat banh chung. It's a square cake with rice, pork and green beans.|Chúng tôi ăn bánh chưng. Đó là bánh hình vuông có gạo nếp, thịt lợn và đậu xanh.\nA|It sounds delicious! What did you do last Tet?|Nghe ngon quá! Tết vừa rồi bạn làm gì?\nB|We went to my grandparents' village. This year they're going to visit us.|Nhà mình về quê ông bà. Năm nay ông bà định lên thăm nhà mình.`),
    exercises: [fill("Last year we ___ the fireworks by the river.", "watch / *watched / are going to watch", "Last year: quá khứ đơn."), fill("Next week we're ___ decorate the house.", "go to / *going to / went to", "Dự định: are going to + nguyên mẫu."), fill("Tet is the ___ festival in Vietnam.", "bigger / *biggest / most big", "So sánh nhất: the biggest."), choice("Nghe: ở miền Nam người ta thường chưng hoa gì?", "Hoa đào / *Hoa mai vàng / Hoa hồng", "yellow apricot blossom: hoa mai vàng.", "In the south, people like yellow apricot blossom."), choice("Giải thích bánh chưng cho bạn nước ngoài, câu nào rõ nhất?", "Banh chung is banh chung. / *Banh chung is a square rice cake. / Banh chung is very.", "Giữ tên gốc rồi nói nó là gì, hình dạng, nguyên liệu."), order("Các gia đình sum họp ăn bữa cơm lớn.", "Families gather for a big dinner", "Phong tục hằng năm dùng hiện tại đơn."), typed("Viết tiếng Anh: Chúng tôi trang trí nhà bằng hoa.", "We decorate the house with flowers / We decorate our house with flowers", "decorate + vật + with + đồ trang trí.")],
    speaking: ["Tet is our biggest festival.", "Families gather for a big dinner.", "I wish you a happy new year."],
    parentTip: "Cùng con đóng vai: một người là bạn nước ngoài hỏi về Tết, người kia trả lời.",
    reading: { text: "Dear Emma, Tet is coming! It's the most important holiday in Vietnam. People travel home from every part of the country, so the stations are very crowded. We clean the house, buy new clothes and cook traditional food. At midnight, there are fireworks. On the first day, children wish their grandparents good health and get lucky money. Last year I was ill, but this year I'm going to enjoy every minute! Love, Mai", vi: "Emma thân mến, sắp Tết rồi! Đây là dịp lễ quan trọng nhất ở Việt Nam. Mọi người từ khắp nơi về quê nên các nhà ga rất đông. Nhà mình dọn dẹp, mua quần áo mới và nấu món truyền thống. Nửa đêm có pháo hoa. Mùng một, trẻ em chúc ông bà sức khỏe và nhận tiền lì xì. Năm ngoái mình bị ốm, nhưng năm nay mình sẽ tận hưởng từng phút! Thân mến, Mai" },
    writing: "Viết email 70-90 từ cho một người bạn nước ngoài về Tết: mọi người thường làm gì, Tết năm ngoái của bạn, và năm nay bạn định làm gì.",
  },
];
