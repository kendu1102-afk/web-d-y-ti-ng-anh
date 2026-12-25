import nodemailer from "nodemailer";

/** Địa chỉ website dùng trong email. Không lấy từ yêu cầu gửi lên, để kẻ xấu không chèn được địa chỉ giả vào thư. */
function siteUrl() {
  const u = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "");
  return u.replace(/\/+$/, "");
}
export const mailReady = () => !!(process.env.SMTP_USER && process.env.SMTP_PASS && siteUrl());

export async function sendResetMail(to: string, token: string, minutes: number) {
  const host = process.env.SMTP_HOST || "smtp.gmail.com", port = Number(process.env.SMTP_PORT || 465);
  const link = `${siteUrl()}/dat-lai-mat-khau#ma=${token}`;
  await nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: port !== 465 && host !== "localhost",
    // Google hiển thị mật khẩu ứng dụng kèm dấu cách.
    auth: { user: process.env.SMTP_USER, pass: host === "smtp.gmail.com" ? process.env.SMTP_PASS!.replace(/\s/g, "") : process.env.SMTP_PASS },
    connectionTimeout: 15_000, socketTimeout: 20_000,
  }).sendMail({
    from: { name: "Bé Học Tốt", address: process.env.MAIL_FROM || process.env.SMTP_USER! }, to,
    subject: "Đặt lại mật khẩu Bé Học Tốt",
    text: `Chào bạn,\n\nCó yêu cầu đặt lại mật khẩu cho tài khoản Bé Học Tốt dùng email này. Mở đường dẫn sau để đặt mật khẩu mới (dùng một lần, hết hạn sau ${minutes} phút):\n\n${link}\n\nNếu bạn không yêu cầu, hãy bỏ qua thư này. Mật khẩu hiện tại vẫn giữ nguyên.\n`,
  });
}
