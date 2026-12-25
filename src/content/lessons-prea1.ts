import type { Lesson } from "@/lib/types";
import { choice, dialog, fill, order, pairs, words } from "./build";

const COLOR: Record<string, string> = { red: "#e5383b", blue: "#2f6fdb", yellow: "#ffd43b", green: "#3a9d4f", orange: "#ff8c2b", pink: "#ff8fb8", purple: "#8a4fc9", black: "#22252b", white: "#ffffff", brown: "#8a5a34" };
const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export const PRE_A1: (Lesson & { id: string })[] = [
  {
    id: "alphabet-1", title: "ABC: Letters A to H", titleVi: "Bảng chữ cái: A đến H", topic: "Chữ cái", region: "letters", minutes: 6,
    goals: ["Nhận ra 8 chữ cái đầu tiên", "Nghe và nói âm đầu của từ", "Biết 8 từ mới có hình"],
    explainVi: ["Tiếng Anh có 26 chữ cái. Tên của chữ và âm của chữ khác nhau: chữ B tên là /biː/ nhưng trong từ ball nó đọc là /b/.", "Hãy nghe âm đầu tiên của mỗi từ, đó là chìa khóa để tự đọc sau này."],
    examples: pairs(`A is for apple.|A là chữ đầu của apple (quả táo).\nB is for ball.|B là chữ đầu của ball (quả bóng).`),
    words: words(`apple|quả táo|/ˈæp.əl/|🍎|A is for apple.|A là apple.
ball|quả bóng|/bɔːl/|⚽|B is for ball.|B là ball.
cat|con mèo|/kæt/|🐱|C is for cat.|C là cat.|cat
dog|con chó|/dɒɡ/|🐶|D is for dog.|D là dog.
egg|quả trứng|/eɡ/|🥚|E is for egg.|E là egg.
fish|con cá|/fɪʃ/|🐟|F is for fish.|F là fish.
goat|con dê|/ɡəʊt/|🐐|G is for goat.|G là goat.
hat|cái mũ|/hæt/|🎩|H is for hat.|H là hat.`),
    pronunciation: "Âm /æ/ trong cat, hat: mở rộng miệng, hạ hàm, kéo khóe môi sang hai bên. Nhớ bật nhẹ âm /t/ ở cuối.",
    dialog: dialog(`A|What letter is this?|Đây là chữ gì?\nB|It's A. A is for apple!|Chữ A. A là apple!\nA|Great! And this one?|Giỏi quá! Còn chữ này?\nB|It's B. B is for ball!|Chữ B. B là ball!`),
    exercises: [choice("Từ nào bắt đầu bằng chữ C?", "dog / *cat / egg", "Cat bắt đầu bằng chữ C."), fill("D is for ___.", "*dog / hat / fish", "Dog bắt đầu bằng chữ D."), choice("Nghe và chọn từ đúng", "hat / cat / *goat", "Con vừa nghe từ goat - con dê.", "goat")],
    speaking: ["A is for apple.", "C is for cat.", "D is for dog."], parentTip: "Cùng con tìm đồ vật trong nhà bắt đầu bằng chữ B, C, D. Chỉ cần 2-3 phút.",
  },
  {
    id: "alphabet-2", title: "ABC: Letters I to Q", titleVi: "Bảng chữ cái: I đến Q", topic: "Chữ cái", region: "letters", minutes: 6,
    goals: ["Nhận ra 9 chữ cái tiếp theo", "Phân biệt âm đầu /l/ và /n/"],
    explainVi: ["Khi nói /l/, đầu lưỡi chạm chân răng trên và hơi đi qua hai bên lưỡi. Khi nói /n/, hơi đi ra mũi.", "Chữ Q hầu như luôn đi cùng chữ U: queen, quick."],
    examples: pairs(`L is for lion.|L là lion (sư tử).\nN is for nose.|N là nose (cái mũi).`),
    words: words(`ice cream|kem|/ˌaɪs ˈkriːm/|🍦|I is for ice cream.|I là ice cream.
juice|nước ép|/dʒuːs/|🧃|J is for juice.|J là juice.
key|chìa khóa|/kiː/|🔑|K is for key.|K là key.
lion|sư tử|/ˈlaɪ.ən/|🦁|L is for lion.|L là lion.
moon|mặt trăng|/muːn/|🌙|M is for moon.|M là moon.
nose|cái mũi|/nəʊz/|👃|N is for nose.|N là nose.
octopus|bạch tuộc|/ˈɒk.tə.pəs/|🐙|O is for octopus.|O là octopus.
pig|con heo|/pɪɡ/|🐷|P is for pig.|P là pig.
queen|nữ hoàng|/kwiːn/|👸|Q is for queen.|Q là queen.`),
    dialog: dialog(`A|Look! What's this?|Nhìn kìa! Đây là gì?\nB|It's a lion!|Là sư tử!\nA|L is for lion. Roar!|L là lion. Gừ!\nB|Roar! I like the lion.|Gừ! Mình thích sư tử.`),
    exercises: [choice("Từ nào bắt đầu bằng chữ M?", "nose / key / *moon", "Moon bắt đầu bằng chữ M."), choice("Nghe và chọn từ đúng", "*lion / nose / pig", "Con vừa nghe từ lion.", "lion"), fill("K is for ___.", "juice / *key / queen", "Key bắt đầu bằng chữ K.")],
    speaking: ["L is for lion.", "M is for moon.", "P is for pig."], parentTip: "Chơi trò đóng vai sư tử: mỗi lần con nói đúng lion, cả nhà cùng gầm nhẹ một tiếng.",
  },
  {
    id: "alphabet-3", title: "ABC: Letters R to Z", titleVi: "Bảng chữ cái: R đến Z", topic: "Chữ cái", region: "letters", minutes: 6,
    goals: ["Hoàn thành 26 chữ cái", "Làm quen âm /r/, /v/, /z/"],
    explainVi: ["Âm /v/: răng trên chạm nhẹ môi dưới và rung cổ họng. Đừng đọc thành /j/ như tiếng Nam Bộ.", "Âm /z/ giống /s/ nhưng có rung. Đặt tay lên cổ để cảm nhận."],
    examples: pairs(`S is for sun.|S là sun (mặt trời).\nZ is for zebra.|Z là zebra (ngựa vằn).`),
    words: words(`rabbit|con thỏ|/ˈræb.ɪt/|🐰|R is for rabbit.|R là rabbit.
sun|mặt trời|/sʌn/|☀️|S is for sun.|S là sun.
tree|cái cây|/triː/|🌳|T is for tree.|T là tree.
umbrella|cái ô (dù)|/ʌmˈbrel.ə/|☂️|U is for umbrella.|U là umbrella.
violin|đàn vi-ô-lông|/ˌvaɪ.əˈlɪn/|🎻|V is for violin.|V là violin.
water|nước|/ˈwɔː.tər/|💧|W is for water.|W là water.
fox|con cáo|/fɒks/|🦊|X is in fox.|X có trong fox.
yo-yo|con quay yo-yo|/ˈjəʊ.jəʊ/|🪀|Y is for yo-yo.|Y là yo-yo.
zebra|ngựa vằn|/ˈzeb.rə/|🦓|Z is for zebra.|Z là zebra.`),
    dialog: dialog(`A|Can you sing the ABC song?|Bạn hát bài ABC được không?\nB|Yes, I can! A, B, C...|Được chứ! A, B, C...\nA|X, Y, Z!|X, Y, Z!\nB|Now I know my ABC!|Giờ mình thuộc ABC rồi!`),
    exercises: [choice("Chữ nào có trong từ fox?", "Z / *X / V", "F-O-X, chữ cuối là X."), fill("S is for ___.", "tree / *sun / water", "Sun bắt đầu bằng chữ S."), choice("Nghe và chọn từ đúng", "rabbit / *zebra / violin", "Con vừa nghe từ zebra.", "zebra")],
    speaking: ["S is for sun.", "R is for rabbit.", "Z is for zebra."], parentTip: "Không cần con thuộc hết một lần. Mỗi ngày ôn 3-4 chữ là đủ.",
  },
  {
    id: "colors", title: "Colors", titleVi: "Màu sắc", topic: "Màu sắc", region: "colors", minutes: 6,
    goals: ["Gọi tên 10 màu", "Nói It's red. / It's blue.", "Trả lời What color is it?"],
    explainVi: ["Hỏi màu: What color is it? Trả lời: It's + màu. It's là viết tắt của It is.", "Khi màu đi với đồ vật, màu đứng TRƯỚC: a red apple (tiếng Việt thì ngược lại: quả táo đỏ)."],
    examples: pairs(`It's red.|Nó màu đỏ.\nA red apple.|Một quả táo đỏ.\nI like blue.|Mình thích màu xanh dương.`),
    words: words(`red|màu đỏ|/red/|🍎|A red apple.|Một quả táo đỏ.
blue|màu xanh dương|/bluː/|💙|The sky is blue.|Bầu trời màu xanh.
yellow|màu vàng|/ˈjel.əʊ/|🌞|A yellow sun.|Mặt trời vàng.
green|màu xanh lá|/ɡriːn/|🍀|A green leaf.|Chiếc lá xanh.
orange|màu cam|/ˈɒr.ɪndʒ/|🍊|An orange ball.|Quả bóng màu cam.
pink|màu hồng|/pɪŋk/|🌸|A pink flower.|Bông hoa hồng.
purple|màu tím|/ˈpɜː.pəl/|🍇|A purple grape.|Quả nho tím.
black|màu đen|/blæk/|🎩|A black hat.|Chiếc mũ đen.
white|màu trắng|/waɪt/|☁️|A white cloud.|Đám mây trắng.
brown|màu nâu|/braʊn/|🐻|A brown bear.|Chú gấu nâu.`).map((w) => ({ ...w, color: COLOR[w.en] })),
    dialog: dialog(`A|What color is it?|Nó màu gì?\nB|It's red!|Màu đỏ!\nA|Do you like red?|Bạn thích màu đỏ không?\nB|Yes! And I like blue, too.|Có! Mình thích cả màu xanh nữa.`),
    exercises: [choice("Bầu trời màu gì?", "red / *blue / brown", "The sky is blue."), order("Nó màu vàng.", "It is yellow", "Trật tự: It + is + màu."), choice("Cách nói nào đúng?", "apple red / *a red apple", "Trong tiếng Anh, màu đứng trước đồ vật."), choice("Nghe và chọn màu", "green / *pink / black", "Con vừa nghe pink - màu hồng.", "pink")],
    speaking: ["It's red.", "It's blue.", "I like yellow."], interests: ["princess"], parentTip: "Khi mặc quần áo, hỏi con: What color is it?",
  },
  {
    id: "numbers", title: "Numbers 1 to 10", titleVi: "Số đếm từ 1 đến 10", topic: "Số đếm", region: "colors", minutes: 6,
    goals: ["Đếm từ 1 đến 10", "Hỏi How many?", "Biết thêm -s khi có nhiều"],
    explainVi: ["Hỏi số lượng: How many + danh từ số nhiều? Ví dụ: How many cats?", "Từ hai trở lên thường thêm -s: one cat, two cats."],
    examples: pairs(`One cat. Two cats.|Một con mèo. Hai con mèo.\nHow many stars? Five stars!|Mấy ngôi sao? Năm ngôi sao!`),
    words: words(`one|số 1|/wʌn/|⭐|One star.|Một ngôi sao.
two|số 2|/tuː/|⭐|Two stars.|Hai ngôi sao.
three|số 3|/θriː/|⭐|Three stars.|Ba ngôi sao.
four|số 4|/fɔːr/|⭐|Four stars.|Bốn ngôi sao.
five|số 5|/faɪv/|⭐|Five stars.|Năm ngôi sao.
six|số 6|/sɪks/|⭐|Six stars.|Sáu ngôi sao.
seven|số 7|/ˈsev.ən/|⭐|Seven stars.|Bảy ngôi sao.
eight|số 8|/eɪt/|⭐|Eight stars.|Tám ngôi sao.
nine|số 9|/naɪn/|⭐|Nine stars.|Chín ngôi sao.
ten|số 10|/ten/|⭐|Ten stars.|Mười ngôi sao.`).map((w) => ({ ...w, num: NUM.indexOf(w.en) })),
    pronunciation: "Số three bắt đầu bằng /θ/: đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi. Five kết thúc bằng /v/, nine kết thúc bằng /n/.",
    dialog: dialog(`A|How many cats?|Mấy con mèo?\nB|One, two, three. Three cats!|Một, hai, ba. Ba con mèo!\nA|How many dogs?|Mấy con chó?\nB|One dog!|Một con chó!`),
    exercises: [choice("2 + 3 = ?", "four / *five / six", "Two and three is five."), fill("One dog, two ___.", "dog / *dogs", "Có hai con nên thêm -s: dogs."), order("Mấy con mèo?", "How many cats", "Hỏi số lượng: How many + danh từ số nhiều."), choice("Nghe và chọn số", "seven / *three / nine", "Con vừa nghe three - số 3.", "three")],
    speaking: ["One, two, three.", "Five stars.", "How many cats?"], interests: ["games", "space"], parentTip: "Đếm bậc cầu thang bằng tiếng Anh cùng con.",
  },
  {
    id: "animals", title: "Farm and Pet Animals", titleVi: "Động vật", topic: "Động vật", region: "farm", minutes: 7,
    goals: ["Gọi tên 10 con vật", "Nói It's a cat.", "Nói I like cats."],
    explainVi: ["Giới thiệu một con vật: It's a + tên con vật. Dùng an trước âm nguyên âm: an elephant.", "Khi nói thích cả loài, dùng số nhiều: I like cats."],
    examples: pairs(`It's a cat.|Đó là con mèo.\nIt's an elephant.|Đó là con voi.\nI like dogs.|Mình thích chó.`),
    words: words(`cat|con mèo|/kæt/|🐱|The cat says meow.|Mèo kêu meo meo.|cat
dog|con chó|/dɒɡ/|🐶|The dog is happy.|Chú chó vui vẻ.
cow|con bò|/kaʊ/|🐄|The cow gives milk.|Bò cho sữa.
duck|con vịt|/dʌk/|🦆|The duck can swim.|Vịt biết bơi.
chicken|con gà|/ˈtʃɪk.ɪn/|🐔|The chicken has an egg.|Gà có một quả trứng.
horse|con ngựa|/hɔːs/|🐴|The horse can run.|Ngựa biết chạy.
bird|con chim|/bɜːd/|🐦|The bird can fly.|Chim biết bay.
elephant|con voi|/ˈel.ɪ.fənt/|🐘|The elephant is big.|Con voi to.
monkey|con khỉ|/ˈmʌŋ.ki/|🐵|The monkey likes bananas.|Khỉ thích chuối.
frog|con ếch|/frɒɡ/|🐸|The frog is green.|Con ếch màu xanh.`),
    dialog: dialog(`A|What's this?|Đây là con gì?\nB|It's a cat. Meow!|Là con mèo. Meo!\nA|Do you like cats?|Bạn thích mèo không?\nB|Yes, I do. I like dogs, too!|Có. Mình thích cả chó nữa!`),
    exercises: [choice("Con nào biết bay?", "cow / *bird / dog", "The bird can fly."), fill("It's ___ elephant.", "a / *an", "Elephant bắt đầu bằng âm nguyên âm nên dùng an."), order("Mình thích mèo.", "I like cats", "Nói về cả loài dùng số nhiều: cats."), choice("Nghe và chọn con vật", "duck / *dog / frog", "Con vừa nghe dog - con chó.", "dog")],
    speaking: ["It's a cat.", "I like dogs.", "The elephant is big."], interests: ["animals", "dinosaurs"], parentTip: "Giả tiếng kêu con vật và để con đoán bằng tiếng Anh.",
  },
  {
    id: "fruit", title: "Yummy Fruit", titleVi: "Trái cây", topic: "Trái cây", region: "garden", minutes: 6,
    goals: ["Gọi tên 9 loại quả", "Nói I like... / I don't like..."],
    explainVi: ["I like + quả số nhiều: I like apples. Không thích: I don't like lemons.", "Hỏi bạn: Do you like...? Trả lời: Yes, I do. / No, I don't."],
    examples: pairs(`I like mangoes.|Mình thích xoài.\nI don't like lemons.|Mình không thích chanh.`),
    words: words(`banana|quả chuối|/bəˈnɑː.nə/|🍌|I like bananas.|Mình thích chuối.
mango|quả xoài|/ˈmæŋ.ɡəʊ/|🥭|The mango is sweet.|Quả xoài ngọt.
orange|quả cam|/ˈɒr.ɪndʒ/|🍊|An orange, please.|Cho mình một quả cam.
grapes|quả nho|/ɡreɪps/|🍇|Grapes are small.|Nho nhỏ xíu.
watermelon|dưa hấu|/ˈwɔː.təˌmel.ən/|🍉|The watermelon is big.|Dưa hấu to.
strawberry|dâu tây|/ˈstrɔː.bər.i/|🍓|A red strawberry.|Một quả dâu đỏ.
pineapple|quả dứa (thơm)|/ˈpaɪnˌæp.əl/|🍍|I eat pineapple.|Mình ăn dứa.
lemon|quả chanh vàng|/ˈlem.ən/|🍋|The lemon is sour.|Quả chanh chua.
coconut|quả dừa|/ˈkəʊ.kə.nʌt/|🥥|Coconut water is yummy.|Nước dừa ngon.`),
    dialog: dialog(`A|Do you like bananas?|Bạn thích chuối không?\nB|Yes, I do! Yummy!|Có! Ngon lắm!\nA|Do you like lemons?|Bạn thích chanh không?\nB|No, I don't. Too sour!|Không. Chua quá!`),
    exercises: [choice("Quả nào chua?", "mango / *lemon / banana", "The lemon is sour - chanh chua."), order("Mình thích xoài.", "I like mangoes", "I like + danh từ số nhiều."), fill("I ___ like lemons. (không thích)", "am / *don't / no", "Phủ định của like là don't like."), choice("Nghe và chọn quả", "*grapes / orange / coconut", "Con vừa nghe grapes - nho.", "grapes")],
    speaking: ["I like bananas.", "I don't like lemons.", "The mango is sweet."], parentTip: "Lúc ăn trái cây, hỏi con: Do you like it?",
  },
  {
    id: "greetings", title: "Hello! How are you?", titleVi: "Chào hỏi", topic: "Chào hỏi", region: "village", minutes: 6,
    goals: ["Chào và tạm biệt", "Hỏi và trả lời How are you?", "Nói please, thank you, sorry"],
    explainVi: ["How are you? nghĩa là Bạn khỏe không? Trả lời: I'm fine, thank you.", "Chào theo buổi: Good morning (sáng), Good afternoon (chiều), Good evening (tối). Good night chỉ dùng khi chúc ngủ ngon."],
    examples: pairs(`Hello! How are you?|Xin chào! Bạn khỏe không?\nI'm fine, thank you.|Mình khỏe, cảm ơn bạn.`),
    words: words(`hello|xin chào|/heˈləʊ/|👋|Hello, Mia!|Chào Mia!
goodbye|tạm biệt|/ɡʊdˈbaɪ/|🚪|Goodbye! See you!|Tạm biệt! Hẹn gặp lại!
good morning|chào buổi sáng|/ɡʊd ˈmɔː.nɪŋ/|🌅|Good morning, teacher!|Em chào cô buổi sáng!
good night|chúc ngủ ngon|/ɡʊd ˈnaɪt/|🌃|Good night, Mom.|Chúc mẹ ngủ ngon.
please|làm ơn|/pliːz/|🙏|Water, please.|Cho con nước ạ.
thank you|cảm ơn|/ˈθæŋk juː/|💐|Thank you, Dad!|Con cảm ơn bố!
sorry|xin lỗi|/ˈsɒr.i/|😔|I'm sorry.|Mình xin lỗi.
happy|vui|/ˈhæp.i/|😄|I'm happy today.|Hôm nay mình vui.`),
    dialog: dialog(`A|Hello! How are you?|Xin chào! Bạn khỏe không?\nB|I'm fine, thank you. And you?|Mình khỏe, cảm ơn. Còn bạn?\nA|I'm happy today!|Hôm nay mình vui!\nB|Great! See you later!|Tuyệt! Hẹn gặp lại!`),
    exercises: [choice("Bạn hỏi How are you? Con trả lời thế nào?", "Goodbye. / *I'm fine, thank you. / I'm a cat.", "I'm fine, thank you = Mình khỏe, cảm ơn."), choice("Buổi sáng gặp cô giáo, con nói gì?", "Good night! / *Good morning!", "Good night chỉ dùng khi chúc ngủ ngon."), order("Bạn khỏe không?", "How are you", "How + are + you."), choice("Nghe và chọn câu", "I'm sorry. / *Thank you. / Hello.", "Con vừa nghe Thank you - cảm ơn.", "Thank you.")],
    speaking: ["Hello! How are you?", "I'm fine, thank you.", "See you later!"], parentTip: "Mỗi sáng chào con bằng Good morning và đợi con đáp lại.",
  },
  {
    id: "my-name", title: "My name is...", titleVi: "Giới thiệu bản thân", topic: "Giới thiệu bản thân", region: "village", minutes: 7,
    goals: ["Nói tên (hoặc biệt danh)", "Nói tuổi", "Nói Nice to meet you"],
    explainVi: ["Hỏi tên: What's your name? Trả lời: My name is... hoặc I'm...", "Nói tuổi dùng am, không dùng have: I'm seven (years old). Trên mạng chỉ dùng biệt danh, không nói tên thật, địa chỉ hay trường học."],
    examples: pairs(`What's your name? I'm Mimi.|Bạn tên gì? Mình là Mimi.\nHow old are you? I'm seven.|Bạn mấy tuổi? Mình bảy tuổi.`),
    words: words(`name|tên|/neɪm/|🏷️|My name is Mimi.|Tên mình là Mimi.
boy|bạn trai|/bɔɪ/|👦|I'm a boy.|Mình là con trai.
girl|bạn gái|/ɡɜːl/|👧|I'm a girl.|Mình là con gái.
friend|bạn bè|/frend/|🧑‍🤝‍🧑|You are my friend.|Bạn là bạn của mình.
teacher|giáo viên|/ˈtiː.tʃər/|🧑‍🏫|She is my teacher.|Cô ấy là cô giáo của mình.
birthday|sinh nhật|/ˈbɜːθ.deɪ/|🎂|Happy birthday!|Chúc mừng sinh nhật!
Vietnam|Việt Nam|/ˌvjetˈnæm/|🇻🇳|I'm from Vietnam.|Mình đến từ Việt Nam.`),
    dialog: dialog(`A|Hi! What's your name?|Chào! Bạn tên gì?\nB|My name is Mimi. What's your name?|Mình là Mimi. Bạn tên gì?\nA|I'm Bim. How old are you?|Mình là Bim. Bạn mấy tuổi?\nB|I'm seven. Nice to meet you!|Mình bảy tuổi. Rất vui được gặp bạn!`),
    exercises: [choice("Nói 'Mình 7 tuổi' thế nào?", "I have seven. / *I'm seven. / My seven.", "Nói tuổi dùng to be: I'm seven."), order("Tên mình là Mimi.", "My name is Mimi", "My name + is + tên."), fill("I'm ___ Vietnam.", "in / *from / at", "Đến từ đâu: be from."), choice("Nghe câu hỏi và chọn câu trả lời", "*I'm Bim. / I'm fine. / It's red.", "What's your name? hỏi tên.", "What's your name?")],
    speaking: ["My name is Mimi.", "I'm seven.", "Nice to meet you!"], parentTip: "Dùng thú bông để đóng vai hai bạn mới gặp nhau.",
  },
  {
    id: "family", title: "My Family", titleVi: "Gia đình", topic: "Gia đình", region: "village", minutes: 7,
    goals: ["Gọi tên thành viên gia đình", "Nói This is my mother."],
    explainVi: ["Giới thiệu người thân: This is my + người. Con gọi thân mật: Mom/Mum (mẹ), Dad (bố).", "Tiếng Anh không phân biệt anh/em: brother là anh hoặc em trai, sister là chị hoặc em gái."],
    examples: pairs(`This is my mother.|Đây là mẹ của mình.\nI love my family.|Mình yêu gia đình mình.`),
    words: words(`mother|mẹ|/ˈmʌð.ər/|👩|This is my mother.|Đây là mẹ mình.
father|bố|/ˈfɑː.ðər/|👨|My father is tall.|Bố mình cao.
sister|chị / em gái|/ˈsɪs.tər/|👧|My sister is six.|Em gái mình sáu tuổi.
brother|anh / em trai|/ˈbrʌð.ər/|👦|My brother likes robots.|Em trai mình thích robot.
baby|em bé|/ˈbeɪ.bi/|👶|The baby is sleeping.|Em bé đang ngủ.
grandmother|bà|/ˈɡræn.mʌð.ər/|👵|My grandmother is kind.|Bà mình hiền.
grandfather|ông|/ˈɡræn.fɑː.ðər/|👴|My grandfather likes tea.|Ông mình thích trà.
family|gia đình|/ˈfæm.əl.i/|👨‍👩‍👧‍👦|I love my family.|Mình yêu gia đình.`),
    pronunciation: "Âm /ð/ trong mother, father, brother: đầu lưỡi đặt giữa hai răng, rung cổ họng. Không đọc thành /z/ hay /d/.",
    dialog: dialog(`A|Who is this?|Đây là ai?\nB|This is my mother.|Đây là mẹ mình.\nA|And who is he?|Còn chú ấy là ai?\nB|He's my father. I love my family!|Chú ấy là bố mình. Mình yêu gia đình!`),
    exercises: [choice("'Bà' tiếng Anh là gì?", "mother / *grandmother / sister", "Grandmother là bà."), fill("This is ___ father.", "I / *my / me", "Sở hữu của I là my."), order("Đây là mẹ mình.", "This is my mother", "This is + my + người."), choice("Nghe và chọn", "*baby / brother / boy", "Con vừa nghe baby - em bé.", "baby")],
    speaking: ["This is my mother.", "I love my family.", "He's my father."], parentTip: "Mở album ảnh gia đình và cùng con nói This is my...",
  },
  {
    id: "home-things", title: "Things at Home", titleVi: "Đồ vật trong nhà", topic: "Đồ vật trong nhà", region: "ocean", minutes: 7,
    goals: ["Gọi tên 10 đồ vật", "Hỏi What's this?", "Dùng in và on"],
    explainVi: ["in = bên trong, on = ở trên bề mặt. The cat is on the chair = Mèo ở trên ghế.", "Hỏi vị trí: Where is...?"],
    examples: pairs(`The book is on the table.|Quyển sách ở trên bàn.\nThe toy is in the box.|Đồ chơi ở trong hộp.`),
    words: words(`chair|cái ghế|/tʃeər/|🪑|Sit on the chair.|Ngồi lên ghế nhé.
bed|cái giường|/bed/|🛏️|My bed is soft.|Giường mình êm.
door|cửa ra vào|/dɔːr/|🚪|Open the door, please.|Mở cửa giúp mình.
window|cửa sổ|/ˈwɪn.dəʊ/|🪟|Close the window.|Đóng cửa sổ lại.
clock|đồng hồ|/klɒk/|⏰|The clock is on the wall.|Đồng hồ ở trên tường.
book|quyển sách|/bʊk/|📖|I read a book.|Mình đọc sách.
cup|cái cốc|/kʌp/|☕|A cup of milk.|Một cốc sữa.
spoon|cái thìa|/spuːn/|🥄|I eat with a spoon.|Mình ăn bằng thìa.
box|cái hộp|/bɒks/|📦|The toy is in the box.|Đồ chơi ở trong hộp.
teddy bear|gấu bông|/ˈted.i ˌbeər/|🧸|This is my teddy bear.|Đây là gấu bông của mình.`),
    dialog: dialog(`A|Where is my teddy bear?|Gấu bông của mình đâu?\nB|Is it on the bed?|Có ở trên giường không?\nA|No, it isn't.|Không có.\nB|Look! It's in the box!|Nhìn kìa! Nó ở trong hộp!`),
    exercises: [choice("Đồ chơi ở BÊN TRONG hộp:", "on the box / *in the box", "Bên trong dùng in."), fill("The book is ___ the table.", "in / *on", "Trên mặt bàn dùng on."), order("Gấu bông của mình đâu?", "Where is my teddy bear", "Where + is + đồ vật?"), choice("Nghe và chọn", "clock / *cup / box", "Con vừa nghe cup - cái cốc.", "cup")],
    speaking: ["It's in the box.", "The book is on the table.", "Where is my teddy bear?"], parentTip: "Giấu gấu bông và chơi trò Where is it?",
  },
  {
    id: "actions", title: "Run, Jump, Dance!", titleVi: "Hành động cơ bản", topic: "Hành động cơ bản", region: "farm", minutes: 6,
    goals: ["Hiểu và làm theo 10 động từ", "Nói I can jump."],
    explainVi: ["Ra lệnh hay rủ nhau: chỉ cần động từ: Jump! Run!", "Nói mình biết làm gì: I can + động từ: I can swim."],
    examples: pairs(`Jump!|Nhảy lên!\nI can dance.|Mình biết nhảy múa.`),
    words: words(`run|chạy|/rʌn/|🏃|I can run fast.|Mình chạy nhanh.|run
jump|nhảy lên|/dʒʌmp/|🤸|Jump up high!|Nhảy cao lên!|jump
sleep|ngủ|/sliːp/|😴|I sleep at night.|Mình ngủ vào ban đêm.|sleep
eat|ăn|/iːt/|🍚|I eat rice.|Mình ăn cơm.|eat
dance|nhảy múa|/dɑːns/|💃|Let's dance!|Cùng nhảy nào!|dance
drink|uống|/drɪŋk/|🥛|I drink milk.|Mình uống sữa.|drink
read|đọc|/riːd/|📖|I read books.|Mình đọc sách.|read
sing|hát|/sɪŋ/|🎤|I sing a song.|Mình hát một bài.|sing
swim|bơi|/swɪm/|🏊|I can swim.|Mình biết bơi.|swim
wave|vẫy tay|/weɪv/|👋|Wave your hand!|Vẫy tay nào!|wave`),
    dialog: dialog(`A|Can you jump?|Bạn nhảy được không?\nB|Yes, I can! Look!|Được chứ! Nhìn này!\nA|Wow! Can you swim?|Ồ! Bạn biết bơi không?\nB|No, I can't. But I can dance!|Không. Nhưng mình biết nhảy múa!`),
    exercises: [choice("Buổi tối con làm gì trên giường?", "run / *sleep / swim", "I sleep at night."), fill("I can ___.", "jumping / *jump / jumps", "Sau can là động từ nguyên mẫu."), order("Mình biết bơi.", "I can swim", "I + can + động từ."), choice("Nghe và chọn hành động", "drink / *dance / read", "Con vừa nghe dance - nhảy múa.", "dance")],
    speaking: ["I can jump.", "I can run fast.", "Let's dance!"], interests: ["sports", "games"], parentTip: "Chơi Simon Says: phụ huynh ra lệnh, con làm theo.",
  },
  {
    id: "food-drink", title: "I'm Hungry!", titleVi: "Đồ ăn và đồ uống", topic: "Đồ ăn", region: "garden", minutes: 7,
    goals: ["Gọi tên món ăn quen", "Xin đồ ăn lịch sự với please"],
    explainVi: ["Đói: I'm hungry. Khát: I'm thirsty. Đừng nhầm hungry với angry (tức giận).", "Xin lịch sự: tên món + please, hoặc Can I have..., please?"],
    examples: pairs(`I'm hungry.|Con đói.\nCan I have some milk, please?|Cho con xin ít sữa ạ?`),
    words: words(`rice|cơm|/raɪs/|🍚|I like rice.|Mình thích cơm.
bread|bánh mì|/bred/|🍞|Bread and butter.|Bánh mì và bơ.
noodles|mì, phở|/ˈnuː.dəlz/|🍜|Hot noodles, please.|Cho mình tô mì nóng.
milk|sữa|/mɪlk/|🥛|Milk is white.|Sữa màu trắng.
egg|quả trứng|/eɡ/|🥚|I eat an egg.|Mình ăn một quả trứng.
cake|bánh ngọt|/keɪk/|🍰|Cake for you!|Bánh cho bạn!
carrot|cà rốt|/ˈkær.ət/|🥕|Rabbits like carrots.|Thỏ thích cà rốt.
hungry|đói|/ˈhʌŋ.ɡri/|🤤|I'm hungry.|Mình đói.`),
    dialog: dialog(`A|I'm hungry!|Con đói!\nB|Do you want noodles?|Con muốn ăn mì không?\nA|Yes, please!|Có ạ!\nB|Here you are.|Của con đây.\nA|Thank you! Yummy!|Con cảm ơn! Ngon quá!`),
    exercises: [choice("Con đói, con nói:", "I'm angry. / *I'm hungry. / I'm happy.", "Hungry là đói, angry là tức giận."), fill("Milk, ___.", "*please / sorry / hello", "Thêm please để lịch sự."), order("Mình thích cơm.", "I like rice", "I + like + món."), choice("Nghe và chọn món", "cake / bread / *carrot", "Con vừa nghe carrot - cà rốt.", "carrot")],
    speaking: ["I'm hungry.", "Milk, please.", "Here you are."], parentTip: "Trong bữa ăn, khuyến khích con xin món bằng ... please.",
  },
  {
    id: "body-toys", title: "My Body", titleVi: "Cơ thể của mình", topic: "Cơ thể", region: "ocean", minutes: 6,
    goals: ["Chỉ và gọi tên bộ phận cơ thể", "Làm theo Touch your nose!"],
    explainVi: ["Touch your... = Chạm vào... của con. Có hai mắt nên nói eyes, hai tai: ears.", "Tooth (một cái răng) đổi thành teeth (nhiều răng), foot đổi thành feet."],
    examples: pairs(`Touch your nose!|Chạm vào mũi nào!\nI have two eyes.|Mình có hai mắt.`),
    words: words(`eyes|đôi mắt|/aɪz/|👀|I have two eyes.|Mình có hai mắt.
ear|cái tai|/ɪər/|👂|Touch your ear.|Chạm vào tai.
mouth|cái miệng|/maʊθ/|👄|Open your mouth.|Mở miệng ra.
hand|bàn tay|/hænd/|✋|Clap your hands!|Vỗ tay nào!
foot|bàn chân|/fʊt/|🦶|One foot, two feet.|Một bàn chân, hai bàn chân.
tooth|cái răng|/tuːθ/|🦷|Brush your teeth.|Đánh răng đi nào.
leg|cái chân|/leɡ/|🦵|My legs are strong.|Chân mình khỏe.`),
    dialog: dialog(`A|Touch your nose!|Chạm vào mũi nào!\nB|Like this?|Thế này ạ?\nA|Yes! Now clap your hands!|Đúng! Giờ vỗ tay nào!\nB|This is fun!|Vui quá!`),
    exercises: [choice("Con nghe bằng gì?", "eyes / *ear / hand", "Ear là tai."), fill("One foot, two ___.", "foots / *feet / foot", "Foot đổi thành feet khi có từ hai trở lên."), order("Mình có hai mắt.", "I have two eyes", "I + have + số + danh từ số nhiều."), choice("Nghe và chọn", "*hand / leg / mouth", "Con vừa nghe hand - bàn tay.", "hand")],
    speaking: ["Touch your nose!", "I have two eyes.", "Clap your hands!"], parentTip: "Hát Head, shoulders, knees and toes cùng con khi khởi động.",
  },
];
