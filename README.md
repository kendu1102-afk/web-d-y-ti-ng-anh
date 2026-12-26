# Bé Học Tốt

Website học tiếng Anh cho người Việt, từ số 0, từ 3 tuổi đến người lớn. Next.js 16, TypeScript, Tailwind 4, PostgreSQL.

## Chạy trên máy

Cần Node.js 22 trở lên. Không cần cài cơ sở dữ liệu: khi `DATABASE_URL` trống, website dùng PostgreSQL nhúng và lưu trong thư mục `.data/`.

```bash
npm install
npm run dev
```

Mở http://localhost:3000. Bản chạy thật: `npm run build` rồi `npm start`.

### Tài khoản demo (chỉ tạo khi không có `DATABASE_URL`, hoặc `SEED_DEMO=true`)

| Vai trò | Email | Mật khẩu | PIN phụ huynh |
|---|---|---|---|
| Phụ huynh, có hồ sơ bé 6-8 tuổi | phuhuynh@demo.vn | demo1234 | 1234 |
| Người lớn, trình độ A1 | nguoilon@demo.vn | demo1234 | 1234 |
| Quản trị nội dung | admin@demo.vn | admin1234 | |

**Không bật `SEED_DEMO` trên website công khai**, vì ai đọc trang này cũng đăng nhập quản trị được.

## Đã có gì

| Phần | Nội dung |
|---|---|
| Bài học | 84 bài: Pre-A1 14, A1 10, A2 12, B1 12, B2 12, C1 12, C2 12 |
| Trò chơi | 15 trò, có 3 mức khó, lưu kết quả, đưa từ sai vào lịch ôn |
| Truyện, video | 6 truyện (có truyện rẽ nhánh), 2 video hoạt hình dựng từ nhân vật 3D của website |
| Nhân vật đồng hành | 12 nhân vật 3D tự dựng: 3 bạn thú, robot, búp bê, công chúa, hai siêu nhân, hoàng tử, nàng tiên, phi hành gia, bé áo dài. Đổi bất cứ lúc nào ở `/nhan-vat`; mặc được mọi trang phục |
| Phần thưởng | Xu, trang phục cho nhân vật, mảnh ghép trên bản đồ, 7 bộ sưu tập, ngôi nhà mơ ước, xếp hạng tuần. Danh mục và mức thưởng ở `src/lib/rewards.ts` |
| Kỹ năng | Phát âm (44 âm IPA, cặp âm tối thiểu, trọng âm, nối âm, ngữ điệu, nói đuổi), nghe, thẻ từ vựng, 66 điểm ngữ pháp, đọc, viết |
| Hội thoại | 15 tình huống có kịch bản; thêm AI trả lời tự do nếu cấu hình khóa |
| Kiểm tra | Đầu vào, theo kỹ năng, cuối cấp (Pre-A1, A1, A2, B1, B2, C1), luyện thi TOEIC, IELTS, TOEFL iBT, CEFR; PBT và CBT để tham khảo thang điểm cũ |
| Ôn tập | Lặp lại ngắt quãng 1, 3, 7, 16, 35 ngày |
| Phụ huynh | Nhiều hồ sơ, PIN, báo cáo tuần, giới hạn giờ, bật/tắt micro, ghi âm, AI; xóa dữ liệu |
| Quản trị | Thêm, sửa, nháp, xuất bản; tải hình, âm thanh, video; kiểm tra dữ liệu trước khi lưu |

## Chưa có, hoặc còn giới hạn

- **Bài A1 đến C2 chưa có giáo viên tiếng Anh duyệt.** Tình huống và số liệu trong bài là ví dụ để học, trừ các bài ghi rõ sự kiện lịch sử.
- **Không chấm điểm phát âm.** Người học nghe mẫu, ghi âm, tự so sánh. Muốn chấm thật cần dịch vụ chuyên dụng, ví dụ Azure Pronunciation Assessment.
- **AI chưa được chạy thử với khóa thật.** Luồng gửi và nhận đã thử bằng máy chủ giả lập.
- **Giọng đọc là giọng của trình duyệt**, chất lượng khác nhau tùy máy. Máy không có giọng tiếng Anh sẽ hiện thông báo và hiện chữ thay thế.
- Nhận giọng nói phụ thuộc trình duyệt (Chrome, Edge tốt nhất). Trình duyệt có thể gửi âm thanh về hãng của nó để xử lý.
- Đề luyện thi là bộ câu tự biên soạn, rút gọn. Không quy ra điểm chính thức.
- Nhân vật là hình 3D dựng sẵn (`public/art`), không thêm được từ trang quản trị.
- Chưa có xác minh email, quên mật khẩu, và chuyển hồ sơ học thử sang tài khoản mới.
- Bộ đếm chống dò mật khẩu nằm trong bộ nhớ từng máy chủ. Khi chạy nhiều máy cần chuyển sang Redis hoặc tường lửa của nhà cung cấp.
- Nội dung nên được giáo viên tiếng Anh duyệt. Trước khi mở cho trẻ em ngoài gia đình, cần luật sư rà quy định bảo vệ dữ liệu cá nhân của trẻ em.

## Cơ sở dữ liệu

Bảng và nội dung mẫu tự tạo ở lần chạy đầu (`src/lib/schema.ts`, `src/lib/seed.ts`). Bài đã sửa trong trang quản trị không bị ghi đè khi cập nhật mã.

Dùng Supabase: tạo dự án, vào Connect, chép chuỗi kết nối **Session pooler** vào `DATABASE_URL`. Kết nối bằng đúng vai trò `postgres` của dự án. Schema đã bật Row Level Security nên khóa công khai (anon) của Supabase không đọc được bảng nào.

## Biến môi trường

Chép `.env.example` thành `.env.local`. Không đưa tệp này lên GitHub.

| Biến | Ý nghĩa |
|---|---|
| `DATABASE_URL` | Chuỗi kết nối PostgreSQL. Trống = CSDL nhúng (trên Vercel thì bắt buộc). Có thể thay bằng `POSTGRES_URL` |
| `PGLITE_DIR` | Nơi lưu CSDL nhúng |
| `ANTHROPIC_API_KEY` | Khóa AI, chỉ dùng ở máy chủ. Trống = chỉ có hội thoại kịch bản |
| `ANTHROPIC_MODEL` | Mặc định `claude-opus-5-6` |
| `AI_DAILY_TURNS`, `AI_GLOBAL_DAILY_TURNS` | Trần lượt AI mỗi ngày cho một hồ sơ và toàn hệ thống |
| `ADMIN_EMAIL` | Email này khi đăng ký sẽ thành quản trị. **Đăng ký ngay sau khi đưa website lên**, vì chưa có xác minh email |
| `SMTP_USER`, `SMTP_PASS` | Hộp thư gửi email đặt lại mật khẩu. Xem mục Quên mật khẩu |
| `SMTP_HOST`, `SMTP_PORT`, `MAIL_FROM` | Mặc định `smtp.gmail.com`, `465`, và chính `SMTP_USER` |
| `SITE_URL` | Địa chỉ website ghi trong email. Trên Vercel tự lấy tên miền chính |
| `SEED_DEMO` | `true` để tạo tài khoản demo |

### AI

Tạo khóa tại https://platform.claude.com, điền `ANTHROPIC_API_KEY`, khởi động lại. Với hồ sơ trẻ em, phụ huynh phải tự bật AI trong Khu vực phụ huynh. Tin nhắn được che email và số dài trước khi gửi, không kèm biệt danh.

Mô hình mặc định yêu cầu tổ chức cho phép lưu dữ liệu 30 ngày. Khi mô hình từ chối một câu vì lý do an toàn, API tự chuyển sang mô hình dự phòng. Muốn rẻ hơn, đặt `ANTHROPIC_MODEL=claude-haiku-5-5`.

### Quên mật khẩu

Có hai cách, đều tạo đường dẫn dùng một lần và đăng xuất mọi thiết bị sau khi đổi:

- **Gửi email tự động (hạn 30 phút).** Với Gmail: bật xác minh 2 bước, tạo mật khẩu ứng dụng tại https://myaccount.google.com/apppasswords, điền `SMTP_USER` (địa chỉ Gmail) và `SMTP_PASS` (mật khẩu ứng dụng) rồi Redeploy. Nên dùng một hộp thư riêng cho website, vì người nhận thấy địa chỉ này.
- **Quản trị tạo hộ (hạn 24 giờ).** Trang `/quan-tri` → Đặt lại mật khẩu. Dùng được ngay, không cần email.

Quản trị viên quên mật khẩu của chính mình mà chưa bật email: mở SQL Editor của CSDL, thay hai chỗ in hoa rồi chạy lệnh dưới, sau đó mở `/dat-lai-mat-khau#ma=CHUOI-NGAU-NHIEN-DAI` trong vòng một giờ. Chuỗi phải từ 20 ký tự, tự gõ ngẫu nhiên.

```sql
insert into password_resets (token_hash, user_id, expires_at)
select encode(sha256('CHUOI-NGAU-NHIEN-DAI'::bytea), 'hex'), id, now() + interval '1 hour'
from users where email = 'EMAIL-QUAN-TRI';
```

### Giọng nói

Không cần cấu hình. Đọc và nhận giọng dùng chức năng có sẵn của trình duyệt; ghi âm chỉ nằm trên thiết bị và mất khi rời trang. Micro cần HTTPS (hoặc localhost).

## Thêm nội dung

1. Đăng nhập tài khoản quản trị, mở `/quan-tri`.
2. **Bài học**: Nội dung → Thêm bài học. Điền mã, cấp, độ tuổi, từ vựng, hội thoại, bài tập. "Lưu bản nháp" để làm dở, "Kiểm tra và xuất bản" để đưa lên. Bài thiếu dữ liệu hoặc đáp án sai cấu trúc bị chặn.
3. **Hình, âm thanh, video**: tải tệp lên (tối đa 20MB, phải ghi nguồn/giấy phép), chép địa chỉ `/api/media/...` vào ô Hình của từ hoặc ô Tệp video.

Bài gốc nằm trong `src/content/`. Dựng lại video hoạt hình (cần ffmpeg và Playwright), khi website đang chạy:

```bash
npm run videos
```

## Kiểm thử

```bash
npm run typecheck
npm test
npm run e2e
```

`npm run e2e` cần website đang chạy với dữ liệu demo, và Playwright có trên máy. Nó mở trình duyệt thật, tự chơi hết 15 trò, học trọn một bài, đọc truyện, phát video, làm bài kiểm tra, thử quyền phụ huynh và quản trị, rồi quét các trang ở cỡ điện thoại và máy tính để tìm liên kết chết, tràn ngang, nút không tên.

## Đưa lên mạng (Vercel + Neon)

1. Vercel → Add New → Project → Import kho mã này. Thêm biến `ADMIN_EMAIL`, bấm Deploy.
2. Trong dự án: Storage → Create Database → Neon, vùng Singapore, nối vào dự án. Vercel tự điền `DATABASE_URL`.
3. Deployments → bản mới nhất → Redeploy.
4. Mở website, đăng ký ngay bằng `ADMIN_EMAIL`.

Dùng Supabase cũng được: dán chuỗi kết nối vào `DATABASE_URL` (nối qua Storage thì Vercel tự điền `POSTGRES_URL`). `vercel.json` đặt máy chủ ở Singapore; nên tạo CSDL cùng vùng.

Vercel bắt buộc có `DATABASE_URL` vì ổ đĩa ở đó không lưu lâu dài. Vercel giới hạn tệp tải lên khoảng 4,5MB mỗi lần; cần tệp lớn hơn thì chạy trên máy chủ Node riêng.

## Dịch vụ có thể tốn tiền

- Claude API: theo lượng dùng. Đặt trần bằng hai biến `AI_*_TURNS` và giới hạn chi tiêu trong trang Claude Console.
- Supabase, Vercel: có gói miễn phí, vượt mức hoặc dùng thương mại thì trả phí.
- Tên miền. Chấm phát âm chuyên dụng nếu sau này thêm.

## Cấu trúc

```
src/app/          trang và API (src/app/api)
src/components/   nhân vật, tranh, trò chơi, truyện, hội thoại, khung giao diện
src/content/      bài học, truyện, ngữ pháp, đề thi gốc
src/lib/          CSDL, đăng nhập, AI, lịch ôn, kiểm tra dữ liệu
scripts/          dựng video, kiểm thử trình duyệt
tests/            kiểm thử đơn vị
```

## Giấy phép tài nguyên

Ảnh từ vựng (`public/photo`): ảnh chụp thật từ Unsplash (giấy phép Unsplash) và Flickr qua Open Images (CC BY 2.0), đã cắt vuông; tác giả từng ảnh ở `src/content/photos.ts` và trang `/nguon-anh`. Biểu tượng 3D: Fluent Emoji © Microsoft, MIT; dự phòng: Twemoji, © Twitter và cộng đồng, CC-BY 4.0. Nhân vật, trang phục, ngôi nhà, khung cảnh (`public/art`): tự dựng 3D bằng Blender. Phông Baloo 2 và Be Vietnam Pro: SIL OFL. Nhân vật, cảnh và video vẽ riêng cho website.
