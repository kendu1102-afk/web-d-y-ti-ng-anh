/** Bài thi chứa đồ của nhà cấp 2, 3, 4. Cú pháp xem ở ./index.ts */
export const H2_H4 = `
# h2-rug | vocabulary | Hình tròn, hình vuông
= circle: hình tròn
= square: hình vuông
= triangle: hình tam giác
= star: hình ngôi sao
= heart: hình trái tim
c | Bánh xe có hình gì? | *a circle / a square / a star | Bánh xe tròn nên là a circle.
c | "Hình vuông" tiếng Anh là gì? | circle / *square / heart | square = hình vuông.
c | Hình nào có ba cạnh? | a square / a circle / *a triangle | triangle có ba cạnh.
c | Trên lá cờ Việt Nam có hình gì màu vàng? | a heart / *a star / a circle | Cờ đỏ có a yellow star, ngôi sao vàng.
c | "heart" nghĩa là gì? | *trái tim / ngôi sao / hình tròn | heart = trái tim.
c | Hình nào có bốn cạnh bằng nhau? | a triangle / a star / *a square | square có bốn cạnh bằng nhau.
c | "circle" nghĩa là gì? | hình tam giác / *hình tròn / hình vuông | circle = hình tròn.
c | Mặt trăng đêm rằm giống hình nào? | *a circle / a triangle / a square | Trăng rằm tròn như a circle.

# h2-sofa | listening | Nghe và làm theo cô
= Sit down.: Ngồi xuống.
= Stand up.: Đứng lên.
= Open the door.: Mở cửa ra.
= Close your eyes.: Nhắm mắt lại.
= Clap your hands.: Vỗ tay.
l | Sit down. | Cô bảo con làm gì? | *Ngồi xuống / Đứng lên / Vỗ tay | Sit down = ngồi xuống.
l | Stand up. | Cô bảo con làm gì? | Ngồi xuống / *Đứng lên / Nhắm mắt | Stand up = đứng lên.
l | Clap your hands. | Cô bảo con làm gì? | Mở cửa / Giơ chân / *Vỗ tay | Clap your hands = vỗ tay.
l | Close your eyes. | Cô bảo con làm gì? | *Nhắm mắt / Mở mắt / Mở cửa | Close your eyes = nhắm mắt lại.
l | Open the door. | Cô bảo con làm gì? | Đóng sách / *Mở cửa / Vỗ tay | Open the door = mở cửa.
l | Touch your nose. | Con chạm vào đâu? | tai / miệng / *mũi | nose = mũi.
l | Jump three times. | Con nhảy mấy lần? | hai lần / *ba lần / năm lần | three times = ba lần.
l | Open your book. | Con mở cái gì? | *quyển sách / cánh cửa / đôi mắt | book = quyển sách.

# h2-table | reading | Con mèo của Lan
> Lan has a cat. The cat is small and white. Its name is Bông. Bông likes milk. Bông sleeps on the sofa.
< Lan có một con mèo. Con mèo nhỏ và trắng. Tên nó là Bông. Bông thích sữa. Bông ngủ trên ghế sofa.
c | Lan có con gì? | a dog / *a cat / a bird | Lan has a cat.
c | Con mèo màu gì? | black / brown / *white | The cat is small and white.
c | Con mèo to hay nhỏ? | big / *small / tall | small = nhỏ.
c | Bông thích gì? | *milk / water / rice | Bông likes milk.
c | Bông ngủ ở đâu? | on the bed / on the table / *on the sofa | Bông sleeps on the sofa.
c | Bông là tên của ai? | *the cat / the girl / the sofa | Its name is Bông: tên con mèo.
c | Câu nào đúng với bài đọc? | The cat is big. / *Bông is white. / Lan has two cats. | Bông nhỏ và màu trắng.
c | "sleeps" trong bài nghĩa là gì? | ăn / chạy / *ngủ | sleep = ngủ.

# h2-cabinet | grammar | a hay an?
= a cat: một con mèo
= an apple: một quả táo
= an egg: một quả trứng
! Dùng an trước từ bắt đầu bằng âm a, e, i, o, u. Các từ còn lại dùng a.
f | It is ___ apple. | a / *an | apple bắt đầu bằng âm a nên dùng an.
f | It is ___ dog. | *a / an | dog bắt đầu bằng âm d nên dùng a.
f | I have ___ egg. | a / *an | egg bắt đầu bằng âm e nên dùng an.
f | This is ___ orange. | a / *an | orange bắt đầu bằng âm o nên dùng an.
f | She has ___ ball. | *a / an | ball bắt đầu bằng âm b nên dùng a.
f | It is ___ elephant. | a / *an | elephant bắt đầu bằng âm e nên dùng an.
f | I see ___ fish. | *a / an | fish bắt đầu bằng âm f nên dùng a.
f | He has ___ umbrella. | a / *an | umbrella bắt đầu bằng âm u ngắn nên dùng an.

# h2-tv | writing | Viết từ ngắn
= cat: con mèo
= sun: mặt trời
= bus: xe buýt
= bed: cái giường
t | Viết từ tiếng Anh nghĩa là "con mèo" (3 chữ cái) | cat | c-a-t.
t | Viết từ tiếng Anh nghĩa là "mặt trời" (3 chữ cái) | sun | s-u-n.
t | Điền chữ còn thiếu rồi viết cả từ: b_s (xe buýt) | bus | b-u-s.
t | Viết từ tiếng Anh nghĩa là "cái giường" (3 chữ cái) | bed | b-e-d.
t | Điền chữ còn thiếu rồi viết cả từ: d_g (con chó) | dog | d-o-g.
o | Tôi thích sữa. | I like milk. | I like + món mình thích.
o | Đây là mẹ tôi. | This is my mum. | This is my + người trong nhà.
o | Tôi có một quả bóng. | I have a ball. | I have a + đồ vật.

# h2-plant | pronunciation | Âm đầu của từ
= b: ball, bed, bus
= m: milk, moon, mum
= s: sun, sit, sofa
! Đọc to từng từ và nghe xem miệng con bắt đầu bằng âm nào.
c | Từ nào bắt đầu bằng âm giống "ball"? | *bed / sun / milk | ball và bed đều bắt đầu bằng âm b.
c | Từ nào bắt đầu bằng âm giống "moon"? | sit / *milk / bus | moon và milk đều bắt đầu bằng âm m.
c | Từ nào bắt đầu bằng âm giống "sun"? | cat / dog / *sofa | sun và sofa đều bắt đầu bằng âm s.
c | Từ nào vần với "cat"? | *hat / dog / sun | cat và hat đều có vần at.
c | Từ nào vần với "dog"? | bed / *frog / cat | dog và frog đều có vần og.
c | Từ nào vần với "red"? | *bed / big / bag | red và bed đều có vần ed.
c | Từ nào bắt đầu bằng âm giống "fish"? | pig / house / *five | fish và five đều bắt đầu bằng âm f.
c | Từ nào kết thúc bằng âm giống "sun"? | *moon / bus / cup | sun và moon đều kết thúc bằng âm n.

# h3-stove | vocabulary | Bữa sáng ngon
= bread: bánh mì
= egg: quả trứng
= noodles: mì, bún, phở
= cheese: phô mai
= juice: nước ép
c | Món nào làm từ bột mì, nướng trong lò? | *bread / juice / milk | bread = bánh mì.
c | Con gà mái đẻ ra gì? | cheese / *an egg / bread | egg = quả trứng.
c | Phở là một loại... | juice / cheese / *noodles | noodles = mì, bún, phở.
c | Phô mai làm từ gì? | *milk / rice / apples | Cheese làm từ milk, sữa.
c | "orange juice" là gì? | bánh cam / *nước cam / quả cam | juice = nước ép.
c | Thứ nào uống được? | bread / *juice / cheese | juice là đồ uống.
c | Bữa sáng tiếng Anh là gì? | dinner / lunch / *breakfast | breakfast = bữa sáng.
c | "I'm hungry" nghĩa là gì? | *Tôi đói / Tôi khát / Tôi no | hungry = đói. thirsty = khát.

# h3-drawer | grammar | Một cái, nhiều cái
= one cup, two cups: một cái cốc, hai cái cốc
= one box, two boxes: một cái hộp, hai cái hộp
= one child, two children: một đứa trẻ, hai đứa trẻ
! Từ hai cái trở lên thường thêm s. Từ kết thúc bằng x, s, sh, ch thêm es.
f | I have two ___. | cup / *cups | Hai cái nên thêm s: cups.
f | There are three ___ on the table. | *boxes / boxs / box | box kết thúc bằng x nên thêm es.
f | I see one ___. | dogs / *dog | Một con thì không thêm s.
f | Five ___ are playing. | childs / child / *children | child đổi thành children.
f | She has four ___. | *dishes / dishs / dish | dish kết thúc bằng sh nên thêm es.
f | There ___ two chairs. | is / *are | Nhiều cái dùng are.
f | There ___ a spoon. | *is / are | Một cái dùng is.
f | My two ___ hurt. | foots / *feet / foot | foot đổi thành feet.

# h3-pot | listening | Trong bếp có gì?
= The soup is hot.: Món canh nóng.
= The milk is cold.: Sữa lạnh.
= The knife is sharp.: Con dao sắc.
l | The soup is hot. | Món canh thế nào? | lạnh / *nóng / ngọt | hot = nóng.
l | The plate is on the table. | Cái đĩa ở đâu? | *trên bàn / dưới bàn / trong tủ | on the table = trên bàn.
l | I need a spoon. | Người nói cần gì? | con dao / cái đĩa / *cái thìa | spoon = cái thìa.
l | Mum is cooking rice. | Mẹ đang làm gì? | *nấu cơm / rửa bát / ăn phở | cooking rice = nấu cơm.
l | The cups are in the cupboard. | Những cái cốc ở đâu? | trên bếp / *trong tủ / dưới ghế | in the cupboard = trong tủ.
l | Be careful, it is hot! | Người nói nhắc con điều gì? | Ăn nhanh lên / Uống đi / *Cẩn thận, nóng đấy | Be careful = cẩn thận.
l | Dad is washing the dishes. | Bố đang làm gì? | *rửa bát / quét nhà / nấu canh | washing the dishes = rửa bát.
l | Can I have some water, please? | Người nói xin gì? | sữa / cơm / *nước | water = nước.

# h3-shelf | reading | Tủ bếp của bà
> My grandma has a big kitchen. She has six cups, four bowls and one blue teapot. The teapot is very old. On Sundays, grandma makes pancakes. My brother eats three pancakes. I eat two. We are happy.
< Bà tôi có một căn bếp rộng. Bà có sáu cái cốc, bốn cái bát và một ấm trà màu xanh. Ấm trà đã rất cũ. Chủ nhật, bà làm bánh kếp. Anh tôi ăn ba cái. Tôi ăn hai cái. Chúng tôi rất vui.
c | Bà có mấy cái bát? | one / *four / six | four bowls = bốn cái bát.
c | Ấm trà màu gì? | red / white / *blue | one blue teapot.
c | Cái gì rất cũ? | *the teapot / the kitchen / the cups | The teapot is very old.
c | Bà làm bánh kếp vào ngày nào? | on Mondays / on Saturdays / *on Sundays | On Sundays, grandma makes pancakes.
c | Anh trai ăn mấy cái bánh? | two / *three / four | My brother eats three pancakes.
c | Hai anh em ăn tất cả mấy cái bánh? | *five / three / six | 3 + 2 = 5.
c | Bếp của bà thế nào? | small / *big / dark | a big kitchen.
c | "bowl" nghĩa là gì? | *cái bát / cái cốc / ấm trà | bowl = cái bát.

# h3-dine | writing | Mời nhau ăn cơm
= I'd like some rice, please.: Cho tôi xin ít cơm.
= Would you like some tea?: Bạn uống trà nhé?
= It's delicious!: Ngon quá!
o | Tôi muốn một ít súp. | I would like some soup. | would like = muốn, lịch sự hơn want.
o | Bạn có thích cá không? | Do you like fish? | Hỏi thích gì: Do you like...?
o | Món súp này ngon quá. | This soup is delicious. | This + danh từ + is + tính từ.
o | Chúng tôi ăn tối lúc bảy giờ. | We have dinner at seven. | at + giờ.
t | Viết từ tiếng Anh nghĩa là "cơm, gạo" (4 chữ cái) | rice | r-i-c-e.
t | Viết từ tiếng Anh nghĩa là "nước" (5 chữ cái) | water | w-a-t-e-r.
t | Điền từ lịch sự: Some tea, p_____. | please | please = làm ơn, dùng khi xin gì đó.
t | Viết dạng số nhiều của "egg" | eggs | Thêm s.

# h3-chairs | pronunciation | Âm ch và sh
= chair: cái ghế
= shoe: chiếc giày
= cheese: phô mai
= fish: con cá
! ch: chặn hơi rồi bật ra. sh: thổi hơi dài như ra dấu im lặng.
c | Từ nào bắt đầu bằng âm giống "chair"? | shoe / *cheese / sofa | chair và cheese cùng âm ch.
c | Từ nào bắt đầu bằng âm giống "shoe"? | *ship / chip / sip | shoe và ship cùng âm sh.
c | Từ nào kết thúc bằng âm giống "fish"? | rich / nice / *dish | fish và dish cùng âm sh.
c | Từ nào kết thúc bằng âm giống "lunch"? | *beach / brush / bus | lunch và beach cùng âm ch.
l | sheep | Con vừa nghe từ nào? | cheap / *sheep / jeep | sheep = con cừu, bắt đầu bằng sh.
l | chicken | Con vừa nghe từ nào? | *chicken / kitchen / shopping | chicken = con gà.
c | Từ nào vần với "chair"? | cheer / *bear / shirt | chair và bear cùng vần.
c | Từ nào có âm sh? | chocolate / cherry / *shell | shell bắt đầu bằng sh. Hai từ kia bắt đầu bằng ch.

# h3-tea | vocabulary | Đồ dùng trên bàn ăn
= knife: con dao
= fork: cái nĩa
= spoon: cái thìa
= glass: cái ly thủy tinh
= chopsticks: đôi đũa
c | Người Việt gắp thức ăn bằng gì? | *chopsticks / a knife / a glass | chopsticks = đôi đũa.
c | Dùng gì để cắt thịt? | a spoon / *a knife / a cup | knife = con dao.
c | Dùng gì để húp canh? | *a spoon / a fork / a knife | spoon = cái thìa.
c | "fork" nghĩa là gì? | cái ly / đôi đũa / *cái nĩa | fork = cái nĩa.
c | Rót nước lọc vào đâu để uống? | a fork / *a glass / a plate | glass = cái ly.
c | Thứ nào không để ăn uống? | a bowl / a plate / *a pillow | pillow = cái gối.
c | Trà nóng rót từ đâu ra? | *a teapot / a pan / a knife | teapot = ấm trà.
c | "plate" nghĩa là gì? | cái nồi / *cái đĩa / cái cốc | plate = cái đĩa.

# h4-rug | reading | Một ngày của Nam
> Nam gets up at six o'clock. He brushes his teeth and has breakfast. He goes to school by bike. After school, he plays football with his friends. At nine o'clock, he reads a book in bed. Then he goes to sleep.
< Nam dậy lúc sáu giờ. Bạn ấy đánh răng rồi ăn sáng. Bạn ấy đi học bằng xe đạp. Tan học, bạn ấy đá bóng với các bạn. Lúc chín giờ, bạn ấy đọc sách trên giường. Rồi bạn ấy đi ngủ.
c | Nam dậy lúc mấy giờ? | *at six / at seven / at nine | gets up at six o'clock.
c | Nam đi học bằng gì? | by bus / on foot / *by bike | by bike = bằng xe đạp.
c | Tan học Nam làm gì? | *plays football / reads a book / watches TV | he plays football with his friends.
c | Nam đọc sách ở đâu? | at school / *in bed / in the garden | reads a book in bed.
c | Nam đá bóng với ai? | his dad / his teacher / *his friends | with his friends.
c | Việc nào Nam làm trước bữa sáng? | goes to school / *brushes his teeth / plays football | Đánh răng rồi mới ăn sáng.
c | "gets up" nghĩa là gì? | đi ngủ / *thức dậy / đi học | get up = thức dậy.
c | Việc nào Nam làm cuối cùng? | *goes to sleep / reads a book / has breakfast | Then he goes to sleep.

# h4-bed | grammar | He sleeps, I sleep
= I sleep. She sleeps.: Tôi ngủ. Cô ấy ngủ.
= I go. He goes.: Tôi đi. Anh ấy đi.
= I don't know. He doesn't know.: Tôi không biết. Anh ấy không biết.
! Với he, she, it: thêm s hoặc es sau động từ. Phủ định dùng doesn't + động từ gốc.
f | My sister ___ to bed at nine. | go / *goes | My sister = she nên dùng goes.
f | They ___ in a big bed. | *sleep / sleeps | They thì không thêm s.
f | Dad ___ like coffee. | don't / *doesn't | Dad = he nên dùng doesn't.
f | ___ she read at night? | Do / *Does | she dùng Does.
f | I ___ my bed every morning. | *make / makes | I thì không thêm s.
f | He doesn't ___ milk. | drinks / *drink | Sau doesn't dùng động từ gốc.
f | The baby ___ a lot. | cry / crys / *cries | cry đổi y thành ies.
f | We ___ have a TV in the bedroom. | *don't / doesn't | We dùng don't.

# h4-stand | vocabulary | Đồ trong phòng ngủ
= pillow: cái gối
= blanket: cái chăn
= wardrobe: tủ quần áo
= curtain: rèm cửa
= lamp: cái đèn
c | Con gối đầu lên cái gì? | *a pillow / a curtain / a lamp | pillow = cái gối.
c | Trời lạnh con đắp gì khi ngủ? | a mirror / *a blanket / a wardrobe | blanket = cái chăn.
c | Quần áo treo ở đâu? | *in the wardrobe / in the lamp / on the pillow | wardrobe = tủ quần áo.
c | Kéo cái gì để che nắng cửa sổ? | the bed / the blanket / *the curtain | curtain = rèm cửa.
c | Bật cái gì để có ánh sáng? | the pillow / *the lamp / the chair | lamp = cái đèn.
c | "bedroom" nghĩa là gì? | phòng tắm / phòng bếp / *phòng ngủ | bed + room = phòng ngủ.
c | Đi chân trong nhà, con mang gì? | *slippers / gloves / a hat | slippers = dép đi trong nhà.
c | Buổi tối mặc gì đi ngủ? | a raincoat / *pyjamas / boots | pyjamas = đồ ngủ.

# h4-alarm | listening | Mấy giờ rồi?
= It's half past seven.: Bảy giờ rưỡi.
= It's a quarter past two.: Hai giờ mười lăm.
= It's a quarter to nine.: Chín giờ kém mười lăm.
l | It's four o'clock. | Mấy giờ? | *4:00 / 5:00 / 4:30 | four o'clock = 4 giờ đúng.
l | It's half past seven. | Mấy giờ? | 7:00 / *7:30 / 8:30 | half past seven = 7 giờ rưỡi.
l | It's a quarter past two. | Mấy giờ? | 2:45 / 2:30 / *2:15 | a quarter past = hơn 15 phút.
l | It's a quarter to nine. | Mấy giờ? | *8:45 / 9:15 / 9:45 | a quarter to nine = 9 giờ kém 15.
l | It's ten past six. | Mấy giờ? | 5:50 / *6:10 / 10:06 | ten past six = 6 giờ 10.
l | It's twenty to five. | Mấy giờ? | 5:20 / 5:40 / *4:40 | twenty to five = 5 giờ kém 20.
l | The film starts at half past eight. | Phim bắt đầu lúc mấy giờ? | 8:00 / *8:30 / 9:30 | half past eight = 8 giờ rưỡi.
l | I get up at a quarter to six. | Người nói dậy lúc mấy giờ? | *5:45 / 6:15 / 6:45 | a quarter to six = 5:45.

# h4-dresser | writing | Kể việc hằng ngày
= I brush my teeth.: Tôi đánh răng.
= She combs her hair.: Cô ấy chải tóc.
= We wash our hands.: Chúng tôi rửa tay.
o | Tôi đánh răng hai lần mỗi ngày. | I brush my teeth twice a day. | twice a day = hai lần mỗi ngày.
o | Cô ấy đi học bằng xe buýt. | She goes to school by bus. | by + phương tiện.
o | Anh ấy không ăn sáng ở nhà. | He doesn't have breakfast at home. | he dùng doesn't.
o | Bạn thường dậy lúc mấy giờ? | What time do you usually get up? | usually đứng trước động từ.
t | Viết từ còn thiếu: I ___ my hands before lunch. (rửa) | wash | wash = rửa.
t | Viết dạng đúng của "watch": He ___ TV after dinner. | watches | watch thêm es.
t | Viết từ tiếng Anh nghĩa là "buổi sáng" (7 chữ cái) | morning | m-o-r-n-i-n-g.
t | Viết dạng đúng của "have": She ___ long hair. | has | she đi với has.

# h4-mirror | pronunciation | Đuôi s đọc thế nào?
= cats: đọc nhẹ như xờ
= dogs: đọc rung như zờ
= boxes: đọc thêm một tiếng iz
! Sau p, t, k, f đọc s. Sau s, x, sh, ch đọc iz. Còn lại đọc z.
c | Từ nào có đuôi đọc là s nhẹ? | *books / bags / buses | Sau âm k đọc s.
c | Từ nào có đuôi đọc thêm tiếng iz? | cups / pens / *watches | Sau âm ch đọc iz.
c | Từ nào có đuôi đọc rung là z? | hats / *chairs / cakes | chair kết thúc bằng âm rung nên đọc z.
c | "dishes" có mấy tiếng? | một / *hai / ba | dish-es: hai tiếng.
c | "cakes" có mấy tiếng? | *một / hai / ba | cakes đọc liền một tiếng.
c | Đuôi của từ nào giống đuôi của "maps"? | beds / *cups / boxes | maps và cups đều kết thúc bằng âm p nên đọc s.
c | Đuôi của từ nào giống đuôi của "roses"? | *glasses / tables / lamps | glasses và roses đều thêm tiếng iz.
c | Đuôi của từ nào giống đuôi của "bees"? | cats / *shoes / desks | bees và shoes đều đọc z.

# h4-lamp | grammar | Ở đâu? in, on, under
= in the box: trong hộp
= on the bed: trên giường
= under the desk: dưới bàn
= next to the lamp: bên cạnh cái đèn
= between A and B: ở giữa A và B
f | The clock hangs ___ the wall. | in / *on / under | Treo trên tường: on the wall.
f | My socks are ___ the drawer. | *in / on / between | Trong ngăn kéo: in the drawer.
f | The cat hides ___ the bed, on the floor. | on / *under / in | Trốn dưới gầm giường: under.
f | The nightstand is ___ to the bed. | *next / under / between | next to = bên cạnh.
f | The lamp is ___ the bed and the window. | next / on / *between | between ... and ... = ở giữa.
f | The dog is ___ front of the door. | on / *in / at | in front of = phía trước.
f | The garden is ___ the house, you can't see it from the street. | *behind / on / in front of | behind = phía sau.
f | There is a picture ___ the sofa, high on the wall. | under / in / *above | above = phía trên.
`;
