import Link from "next/link";
const S: [string, string[]][] = [
  ["Chúng tôi lưu gì", ["Email và mật khẩu (đã băm) của người lớn quản lý tài khoản. Email chỉ dùng để đăng nhập và gửi đường dẫn đặt lại mật khẩu khi bạn yêu cầu, qua dịch vụ gửi thư của đơn vị vận hành.", "Biệt danh, nhóm tuổi, trình độ, sở thích và kết quả học của từng hồ sơ. Không yêu cầu tên thật, ngày sinh, địa chỉ hay trường học.", "Lịch sử trò chuyện AI chỉ được lưu khi phụ huynh bật mục “Lưu lịch sử hội thoại”."]],
  ["Giọng nói và bản ghi âm", ["Bản ghi âm luyện nói chỉ nằm trong bộ nhớ của trang đang mở, không gửi về máy chủ và tự mất khi rời trang.", "Tính năng “nói với AI” dùng bộ nhận giọng nói của trình duyệt. Một số trình duyệt (ví dụ Chrome) gửi âm thanh tới máy chủ của hãng để nhận dạng. Phụ huynh có thể tắt micro, khi đó trẻ gõ chữ hoặc chọn câu gợi ý."]],
  ["Giáo viên AI", ["Khi được bật, nội dung chat được gửi tới dịch vụ Claude của Anthropic để tạo câu trả lời, không kèm biệt danh hay email. Hệ thống tự che số điện thoại và địa chỉ email trong câu chat trước khi gửi.", "AI có thể sai. Phụ huynh nên đồng hành cùng trẻ nhỏ."]],
  ["Chúng tôi không làm", ["Không quảng cáo, không bán dữ liệu, không theo dõi hành vi trẻ cho tiếp thị.", "Không công khai hồ sơ trẻ, không có trò chuyện giữa người dùng với nhau."]],
  ["Quyền của phụ huynh", ["Xem, sửa, xóa tiến độ, lịch sử hội thoại hoặc toàn bộ hồ sơ trẻ trong Khu vực phụ huynh. Xóa là xóa vĩnh viễn khỏi cơ sở dữ liệu đang chạy."]],
];
export default function Privacy() {
  return <article className="mx-auto max-w-2xl space-y-6 px-4 py-10"><Link href="/" className="font-semibold text-teal">← Trang chủ</Link><h1 className="text-3xl font-bold">Quyền riêng tư</h1>{S.map(([h, li]) => <section key={h}><h2 className="text-xl font-bold">{h}</h2><ul className="mt-2 list-disc space-y-2 pl-5">{li.map((x) => <li key={x}>{x}</li>)}</ul></section>)}<p className="text-sm text-muted">Đơn vị vận hành website cần rà soát chính sách này theo pháp luật về bảo vệ dữ liệu cá nhân và trẻ em trước khi mở cho công chúng.</p></article>;
}
