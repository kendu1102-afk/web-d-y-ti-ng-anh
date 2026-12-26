// Kiểm thử trên trình duyệt thật. Chạy website với dữ liệu demo rồi: npm run e2e  (E2E_BASE để đổi địa chỉ)
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { createServer } from "node:net";
const { chromium } = createRequire(import.meta.url)("playwright");
const B = process.env.E2E_BASE ?? "http://localhost:3000", SHOT = process.env.E2E_SHOTS;
if (SHOT) mkdirSync(SHOT, { recursive: true });
const out = []; const ok = (name, pass, more = "") => { out.push(pass); console.log(`${pass ? "ĐẠT " : "LỖI "} ${name}${pass ? "" : " :: " + more}`); };
const browser = await chromium.launch(); let ipn = 1;
async function client() { // khách API có cookie riêng
  const ctx = await browser.newContext({ baseURL: B, extraHTTPHeaders: { "x-forwarded-for": `10.${Date.now() % 250}.${(Date.now() >> 8) % 250}.${ipn++}` } });
  const call = async (path, method = "GET", data) => { const r = await ctx.request.fetch(path, { method, data }); let j = null; try { j = await r.json(); } catch {} return { s: r.status(), j }; };
  const problems = []; ctx.on("page", (p) => { p.on("pageerror", (e) => problems.push(p.url() + " " + e.message)); p.on("console", (m) => { if (m.type() === "error" && !/status of (4|5)/.test(m.text())) problems.push(p.url() + " " + m.text().slice(0, 300)); }); p.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); }); });
  return { ctx, call, problems };
}
const mk = async (c, age, level = "pre-a1") => { await c.call("/api/auth", "POST", { action: "guest" }); const r = await c.call("/api/learners", "POST", { nickname: "Test", age_group: age, level, settings: {} }); return r.j.id; };
const open = async (c, id, w = 1280, h = 860) => { const p = await c.ctx.newPage(); await p.setViewportSize({ width: w, height: h }); await p.addInitScript((x) => x && localStorage.setItem("vta_learner", x), id); return p; };

async function apiTests() {
  const c = await client(), d = await client(); const mail = `t${Date.now()}@example.com`;
  ok("API: PIN sai định dạng bị từ chối", (await c.call("/api/auth", "POST", { action: "register", email: mail, password: "matkhau123", pin: "12", consent: true })).s === 400);
  ok("API: không đồng ý điều khoản bị từ chối", (await c.call("/api/auth", "POST", { action: "register", email: mail, password: "matkhau123", pin: "2468", consent: false })).s === 400);
  ok("API: đăng ký", (await c.call("/api/auth", "POST", { action: "register", email: mail, password: "matkhau123", pin: "2468", consent: true })).s === 200);
  const { id } = (await c.call("/api/learners", "POST", { nickname: "Bé", age_group: "6-8", level: "pre-a1", settings: { mic: true, ai: true } })).j;
  let me = (await c.call("/api/me")).j; const st = me.learners[0].settings;
  ok("API: micro và AI của trẻ mặc định tắt dù client gửi bật", !st.mic && !st.ai);
  ok("API: trẻ không tự bật micro được", (await c.call("/api/learners/" + id, "PATCH", { settings: { mic: true } })).s === 403);
  ok("API: trẻ không tự đổi tuổi được", (await c.call("/api/learners/" + id, "PATCH", { age_group: "18+" })).s === 403);
  ok("API: PIN sai", (await c.call("/api/auth", "POST", { action: "unlock", secret: "0000" })).s === 401);
  await c.call("/api/auth", "POST", { action: "unlock", secret: "2468" });
  ok("API: đúng PIN thì bật được", (await c.call("/api/learners/" + id, "PATCH", { settings: { mic: true } })).s === 200);
  await mk(d, "18+");
  ok("API: không đọc được hồ sơ nhà khác", (await d.call("/api/progress?learner=" + id)).s === 404 || (await d.call("/api/progress?learner=" + id)).s === 403);
  ok("API: không sửa được hồ sơ nhà khác", (await d.call("/api/learners/" + id, "PATCH", { nickname: "x" })).s >= 400);
  ok("API: tài khoản thường không vào quản trị", (await c.call("/api/admin")).s === 403);
  await c.call("/api/progress", "POST", { learner: id, seconds: 30, lesson: { id: "animals", correct: 8, total: 10 }, words: [{ word: "cat", correct: true }, { word: "dog", correct: false }] });
  const p = (await c.call("/api/progress?learner=" + id)).j;
  ok("API: lưu tiến độ và lịch ôn", p.progress.length === 1 && p.reviews.length === 2 && p.reviews.find((r) => r.word === "dog").wrong_count === 1, JSON.stringify(p).slice(0, 300));
  ok("API: chưa có khóa AI thì báo rõ", me.aiConfigured || (await c.call("/api/chat", "POST", { mode: "chat", learner: id, scenario: "greeting", slow: true, messages: [{ role: "user", content: "Hi" }] })).s === 503);
  await c.call("/api/learners/" + id, "PATCH", { settings: { dailyLimit: 10 } }); for (let i = 0; i < 10; i++) await c.call("/api/progress", "POST", { learner: id, seconds: 60 });
  await c.call("/api/auth", "POST", { action: "lock" }); const p2 = await open(c, id, 390, 844); await p2.goto(`${B}/tro-choi`); await p2.getByRole("heading", { name: "Hôm nay con học đủ rồi!" }).waitFor({ timeout: 8000 }).catch(() => {}); if (SHOT) await p2.screenshot({ path: `${SHOT}/limit.png` });
  ok("Giới hạn giờ học: hết giờ thì mời nghỉ", (await p2.locator('a[href^="/tro-choi/"]').count()) === 0, (await p2.locator("body").innerText()).slice(0, 200)); await p2.close();
  ok("API: xóa dữ liệu cần PIN", (await c.call(`/api/learners/${id}?scope=progress`, "DELETE")).s === 403); await c.call("/api/auth", "POST", { action: "unlock", secret: "2468" });
  await c.call(`/api/learners/${id}?scope=progress`, "DELETE");
  ok("API: xóa tiến độ", (await c.call("/api/progress?learner=" + id)).j.progress.length === 0);
  const ex = (await c.call("/api/parent?export=1")).j; ok("API: tải dữ liệu gia đình, không kèm mật khẩu", ex.account.email === mail && ex.learners.length === 1 && !/hash/.test(JSON.stringify(ex)));
  await c.call(`/api/learners/${id}`, "DELETE"); ok("API: xóa hồ sơ", (await c.call("/api/me")).j.learners.length === 0);
  await c.call("/api/learners", "POST", { nickname: "Bé", age_group: "6-8", level: "pre-a1", settings: {} }); await c.call("/api/auth", "POST", { action: "lock" });
  ok("Xóa tài khoản: trẻ không tải và không xóa được", (await c.call("/api/parent?export=1")).s === 403 && (await c.call("/api/parent", "DELETE", { password: "matkhau123" })).s === 403);
  const p3 = await open(c, "", 390, 844); await p3.goto(`${B}/phu-huynh`); await p3.getByLabel("PIN hoặc mật khẩu").fill("2468"); await p3.keyboard.press("Enter"); await p3.getByRole("tab", { name: "Dữ liệu" }).click(); await p3.getByRole("button", { name: "Xóa tài khoản" }).click(); if (SHOT) await p3.screenshot({ path: `${SHOT}/account.png`, fullPage: true });
  ok("Xóa tài khoản: PIN không thay được mật khẩu", (await c.call("/api/parent", "DELETE", { password: "2468" })).s === 401);
  await p3.getByLabel("Mật khẩu tài khoản").fill("matkhau123"); await p3.getByRole("button", { name: "Xóa vĩnh viễn" }).click(); await p3.waitForURL(B + "/");
  ok("Xóa tài khoản: mất phiên và không đăng nhập lại được", !(await c.call("/api/me")).j.user && (await c.call("/api/auth", "POST", { action: "login", email: mail, password: "matkhau123" })).s === 401); await p3.close();
  await c.ctx.close(); await d.ctx.close();
}
// Máy chủ thư giả, chỉ chạy khi website được cấu hình SMTP_HOST=localhost SMTP_PORT=2525
const inbox = []; const smtp = createServer((s) => { let data = false, buf = "", m = ""; s.on("error", () => {}); s.write("220 test\r\n"); s.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\r\n")) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 2); if (data) { if (l === ".") { data = false; inbox.push(m); m = ""; s.write("250 ok\r\n"); } else m += l + "\n"; } else if (/^EHLO/.test(l)) s.write("250-test\r\n250 AUTH PLAIN\r\n"); else if (/^AUTH/.test(l)) s.write("235 ok\r\n"); else if (/^DATA/.test(l)) { data = true; s.write("354 go\r\n"); } else if (/^QUIT/.test(l)) { s.end("221 bye\r\n"); } else s.write("250 ok\r\n"); } }); });
async function password() {
  const a = await client(), b = await client(), adm = await client(), x = await client(), mail = `quen${Date.now()}@example.com`, auth = (c, d) => c.call("/api/auth", "POST", d);
  await auth(a, { action: "register", email: mail, password: "matkhau123", pin: "2468", consent: true }); await a.call("/api/learners", "POST", { nickname: "Bé", age_group: "6-8", level: "pre-a1", settings: {} });
  ok("Quên mật khẩu: phụ huynh không tạo được đường dẫn quản trị", (await a.call("/api/admin/reset", "POST", { email: mail, password: "matkhau123" })).s === 403);
  await auth(adm, { action: "login", email: "admin@demo.vn", password: "admin1234" });
  ok("Quên mật khẩu: quản trị phải nhập đúng mật khẩu của mình", (await adm.call("/api/admin/reset", "POST", { email: mail, password: "sai" })).s === 401);
  const p = await open(adm, ""); await p.goto(`${B}/quan-tri`); await p.getByRole("button", { name: "Đặt lại mật khẩu" }).click(); await p.getByLabel("Email của tài khoản").fill(mail); await p.getByLabel("Mật khẩu quản trị của bạn").fill("admin1234"); await p.getByRole("button", { name: "Tạo đường dẫn" }).click(); const link = await p.locator("main code").innerText(); if (SHOT) await p.screenshot({ path: `${SHOT}/reset-admin.png` });
  const other = (await adm.call("/api/admin/reset", "POST", { email: mail, password: "admin1234" })).j.token;
  ok("Quên mật khẩu: mã sai bị từ chối", (await auth(x, { action: "reset", token: "x".repeat(43), password: "matkhaumoi1" })).s === 400);
  const r = await open(b, "", 390, 844); await r.goto(link); await r.getByLabel("Mật khẩu mới", { exact: false }).first().fill("matkhaumoi1"); await r.getByLabel("Nhập lại mật khẩu mới").fill("khacnhau1"); await r.getByLabel("Mã PIN phụ huynh mới").fill("1357"); await r.getByRole("button", { name: "Lưu mật khẩu mới" }).click();
  ok("Quên mật khẩu: hai ô khác nhau thì báo", await r.getByText("chưa giống nhau").isVisible()); if (SHOT) await r.screenshot({ path: `${SHOT}/reset-form.png` });
  await r.getByLabel("Nhập lại mật khẩu mới").fill("matkhaumoi1"); await r.getByRole("button", { name: "Lưu mật khẩu mới" }).click(); await r.waitForURL(/\/(hoc|ho-so)/);
  const me = (await b.call("/api/me")).j; ok("Quên mật khẩu: đặt lại xong tự đăng nhập, hồ sơ bé còn nguyên", me.user.email === mail && me.learners.length === 1);
  ok("Quên mật khẩu: thiết bị cũ bị đăng xuất", !(await a.call("/api/me")).j.user);
  ok("Quên mật khẩu: đường dẫn không dùng lại được", (await auth(x, { action: "reset", token: link.split("ma=")[1], password: "matkhau999" })).s === 400);
  ok("Quên mật khẩu: các đường dẫn khác cũng bị hủy", (await auth(x, { action: "reset", token: other, password: "matkhau999" })).s === 400);
  ok("Quên mật khẩu: mật khẩu cũ hết tác dụng, mật khẩu mới dùng được", (await auth(x, { action: "login", email: mail, password: "matkhau123" })).s === 401 && (await auth(x, { action: "login", email: mail, password: "matkhaumoi1" })).s === 200);
  ok("Quên mật khẩu: PIN mới dùng được, PIN cũ không", (await auth(x, { action: "unlock", secret: "2468" })).s === 401 && (await auth(x, { action: "unlock", secret: "1357" })).s === 200);
  const l = await open(await client(), "", 390, 844); await l.goto(`${B}/dang-nhap`); await l.getByRole("button", { name: "Quên mật khẩu?" }).click(); await l.waitForTimeout(500);
  if (me.mailConfigured) {
    await new Promise((res) => smtp.listen(2525, res)); const n = await client();
    await l.getByLabel("Email").fill(mail); await l.getByRole("button", { name: "Gửi đường dẫn" }).click(); await l.getByText("sẽ tới trong vài phút").waitFor(); if (SHOT) await l.screenshot({ path: `${SHOT}/forgot.png` });
    ok("Quên mật khẩu: email lạ nhận câu trả lời y hệt", (await auth(n, { action: "forgot", email: "khong-co@example.com" })).s === 200 && (await auth(n, { action: "forgot", email: mail })).s === 200);
    for (let i = 0; i < 50 && !inbox.length; i++) await l.waitForTimeout(100); await l.waitForTimeout(800);
    const raw = inbox.join(""), enc = /Content-Transfer-Encoding: base64/i.test(raw), text = enc ? Buffer.from(raw.split("\n\n").slice(1).join(""), "base64").toString() : raw.replace(/=\n/g, "").replace(/=([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))); const tok = text.match(/#ma=([\w-]{43})/)?.[1];
    ok("Quên mật khẩu: gửi đúng một thư, đúng người", inbox.length === 1 && raw.includes(mail), String(inbox.length));
    ok("Quên mật khẩu: đường dẫn trong thư dùng được", !!tok && (await auth(n, { action: "reset", token: tok, password: "matkhaumoi2" })).s === 200, text.slice(0, 300)); smtp.close();
  } else ok("Quên mật khẩu: chưa bật email thì nói rõ", await l.getByText("chưa bật gửi email").isVisible() && (await auth(x, { action: "forgot", email: mail })).s === 503);
}
// Người chơi tự động: bấm ngẫu nhiên nút còn bấm được cho tới khi hiện màn kết thúc
async function autoplay(p, end, ms = 55000) {
  const t = Date.now();
  while (Date.now() - t < ms) {
    if (await p.getByText(end).first().isVisible().catch(() => false)) return true;
    await p.evaluate(() => { const f = document.querySelector("main form input"); if (f && !f.value && !f.disabled) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(f, "x"); f.dispatchEvent(new Event("input", { bubbles: true })); return; } const vis = (b) => !b.disabled && b.offsetParent; const all = [...document.querySelectorAll("main button")].filter(vis); const nav = all.find((b) => /→$/.test(b.textContent.trim()) || /^(Kiểm tra|Bắt đầu)$/.test(b.textContent.trim())); if (nav) return nav.click();
      const opts = [...document.querySelectorAll("main .opt, main .card .btn-soft")].filter((b) => vis(b) && b.dataset.state !== "good" && !/Nghe|Chậm|chậm/.test(b.getAttribute("aria-label") ?? "")); 
      const main = all.find((b) => b.classList.contains("btn-xl")); (opts[Math.floor(Math.random() * opts.length)] ?? main)?.click(); });
    await p.waitForTimeout(70);
  }
  return false;
}
async function games(list) {
  const c = await client(), id = await mk(c, "9-12"), p = await open(c, id);
  for (const g of list) {
    await p.goto(`${B}/tro-choi/${g}`); await p.getByRole("button", { name: "Chơi nào!" }).click(); await p.waitForTimeout(300); if (SHOT) await p.screenshot({ path: `${SHOT}/game-${g}.png` });
    const done = await autoplay(p, "Chơi hay lắm!"); ok(`Trò chơi: ${g}`, done, (await p.locator("main").innerText()).slice(0, 200));
    if (done) { await p.getByRole("button", { name: "Chơi lại" }).click(); await p.waitForTimeout(100); }
  }
  await p.waitForTimeout(400); const pr = (await c.call("/api/progress?learner=" + id)).j; const saved = new Set(pr.results.map((r) => r.ref)); ok(`Trò chơi: lưu kết quả ${list.length} trò`, list.every((g) => saved.has(g)), [...saved].join());
  ok("Trò chơi: không lỗi trình duyệt", !c.problems.length, c.problems.slice(0, 3).join(" | ")); await c.ctx.close();
}
async function learning() {
  const c = await client(), id = await mk(c, "6-8"), p = await open(c, id, 820, 1180);
  await p.goto(`${B}/bai-hoc/animals`); await p.waitForSelector("main button"); if (SHOT) await p.screenshot({ path: `${SHOT}/lesson.png` });
  let done = false; const t = Date.now(); while (Date.now() - t < 45000 && !done) { await autoplay(p, /không có gì cả/, 500); done = (await c.call("/api/progress?learner=" + id)).j.progress.length > 0; }
  ok("Bài học: học trọn bài và lưu", done, (await p.locator("main").innerText()).slice(0, 200)); await p.waitForTimeout(300); if (SHOT) await p.screenshot({ path: `${SHOT}/lesson-end.png` });
  await p.goto(`${B}/truyen`); await p.locator('main a[href^="/truyen/"]').first().click(); await p.waitForURL(/truyen\/./); ok("Truyện: đọc hết và trả lời", await autoplay(p, "The End!", 40000), p.url());
  await p.goto(`${B}/video/how-are-you`); await p.getByRole("button", { name: "Phát" }).click(); await p.waitForTimeout(2500); const v = await p.evaluate(() => { const x = document.querySelector("video"); return [x.currentTime, x.videoWidth, x.duration]; }); ok("Video: phát được", v[0] > 0.5 && v[1] === 960, v.join()); if (SHOT) await p.screenshot({ path: `${SHOT}/video.png` });
  ok("Học: không lỗi trình duyệt", !c.problems.length, c.problems.slice(0, 3).join(" | ")); await c.ctx.close();
}
async function adult() {
  const c = await client(), id = await mk(c, "18+", "a1"), p = await open(c, id);
  await p.goto(`${B}/dau-vao`); await p.getByRole("button", { name: "Bắt đầu" }).click(); ok("Kiểm tra đầu vào", await autoplay(p, "Bạn nên bắt đầu từ", 30000));
  await c.call("/api/learners/" + id, "PATCH", { level: "a1" });
  await p.goto(`${B}/kiem-tra?cap=a1`); ok("Kiểm tra cuối cấp", await autoplay(p, "câu đúng", 40000));
  await p.goto(`${B}/giao-vien`); ok("Giáo viên: ghi rõ chế độ kịch bản", await p.getByText("không phải AI trả lời").waitFor({ timeout: 8000 }).then(() => true, () => false)); await p.locator("main .opt").first().click(); ok("Giáo viên: hội thoại kịch bản", await autoplay(p, "Bạn vừa có một cuộc trò chuyện", 30000));
  await p.goto(`${B}/luyen-thi/toeic`); await p.locator("main .opt").first().click(); const n = await p.locator("fieldset").count(); for (let i = 0; i < n; i++) await p.locator("fieldset").nth(i).locator(".opt").first().click(); await p.getByRole("button", { name: /Nộp bài/ }).click(); ok("Luyện thi: nộp bài và giải thích", await p.getByText("Giải thích:").first().isVisible());
  await p.goto(`${B}/tu-vung`); await p.locator("main button.opt").first().click(); await p.getByRole("button", { name: "Lật thẻ", exact: true }).last().click(); await p.getByRole("button", { name: "Nhớ rồi" }).click(); ok("Thẻ ghi nhớ", await p.getByText(/^2\//).isVisible());
  await p.goto(`${B}/cai-dat`); await p.getByRole("switch", { name: "Giao diện tối" }).click(); await p.waitForTimeout(500); await p.goto(`${B}/hoc`); await p.waitForTimeout(600); ok("Cài đặt: giao diện tối được lưu", (await c.call("/api/me")).j.learners[0].settings.dark === true); if (SHOT) await p.screenshot({ path: `${SHOT}/adult-dark.png` });
  ok("Người lớn: không lỗi trình duyệt", !c.problems.length, c.problems.slice(0, 3).join(" | ")); await c.ctx.close();
}
async function level(lv, list, final) { // học trọn từng bài của cấp; lượt cuối làm bài kiểm tra cuối cấp
  const c = await client(), id = await mk(c, "18+", lv), p = await open(c, id);
  for (const l of list) { await p.goto(`${B}/bai-hoc/${l}`); await p.waitForSelector("main button"); ok(`Bài: ${l}`, await autoplay(p, "Bạn làm được rồi!", 25000), (await p.locator("main").innerText()).slice(0, 200)); }
  if (final) { await p.goto(`${B}/kiem-tra?cap=${lv}`); ok(`${lv}: kiểm tra cuối cấp`, await autoplay(p, "câu đúng", 60000)); }
  ok(`${lv}: không lỗi trình duyệt`, !c.problems.length, c.problems.slice(0, 3).join(" | ")); await c.ctx.close();
}
async function crawl(email, w, h, tag) {
  const c = await client(); await c.call("/api/auth", "POST", { action: "login", email, password: "demo1234" }); await c.call("/api/auth", "POST", { action: "unlock", secret: "1234" }); const l = (await c.call("/api/me")).j.learners[0], p = await open(c, l.id, w, h);
  const seen = new Set(["/"]), todo = ["/hoc", "/", "/bat-dau", "/ho-so", "/kiem-tra", "/tien-bo", "/quyen-rieng-tu", "/luyen-nghe", "/phat-am", "/ngu-phap", "/doc-viet", "/dau-vao", "/ban-do", "/lo-trinh", "/phu-huynh", "/cai-dat", "/nhan-vat", "/ngoi-nha"], bad = [], wide = [], unnamed = []; todo.forEach((x) => seen.add(x));
  while (todo.length) { const u = todo.shift(); const r = await p.goto(B + u); if (r.status() >= 400) { bad.push(u); continue; } await p.waitForSelector("h1, h2", { timeout: 8000 }).catch(() => bad.push(u + " (không có tiêu đề)")); await p.waitForTimeout(250);
    const f = await p.evaluate(() => ({ links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href").split("#")[0]), over: document.documentElement.scrollWidth - innerWidth, un: [...document.querySelectorAll("button,a,input,select,textarea")].filter((e) => e.offsetParent && !(e.textContent.trim() || e.getAttribute("aria-label") || e.labels?.length || e.querySelector("[alt]:not([alt=''])"))).map((e) => e.outerHTML.slice(0, 100)), nf: /không tìm thấy|không có trò này/i.test(document.querySelector("h1")?.textContent ?? "") }));
    if (f.over > 1) wide.push(`${u}+${f.over}`); if (f.un.length) unnamed.push(u + f.un[0]); if (f.nf) bad.push(u + " (trống)"); const kinds = {}; for (const x of f.links) { const k = x.split("/").slice(0, 2).join("/"); if (!seen.has(x) && (kinds[k] = (kinds[k] ?? 0) + 1) <= 2) { seen.add(x); todo.push(x); } }
    if (SHOT) await p.screenshot({ path: `${SHOT}/${tag}${u.replace(/[/?=]/g, "_")}.png` }); }
  ok(`${tag}: ${seen.size} trang, không liên kết chết`, !bad.length, bad.join()); ok(`${tag}: không tràn ngang`, !wide.length, wide.join()); ok(`${tag}: nút và ô nhập đều có tên`, !unnamed.length, unnamed.slice(0, 3).join()); ok(`${tag}: không lỗi trình duyệt`, !c.problems.length, [...new Set(c.problems)].slice(0, 4).join(" | ")); await c.ctx.close();
}
async function rewards() {
  const fam = async (nick, ranking) => { const c = await client(); await c.call("/api/auth", "POST", { action: "register", email: `r${Date.now()}${nick}@example.com`, password: "matkhau123", pin: "2468", consent: true }); const { id } = (await c.call("/api/learners", "POST", { nickname: "Tenthat" + nick, age_group: "6-8", level: "pre-a1", settings: ranking === undefined ? {} : { ranking } })).j; return { c, id }; };
  const A = await fam("a", true), X = await fam("b"), H = await fam("c", false), { c, id } = A; const all = (await c.call("/api/content")).j.items.filter((x) => x.kind === "lesson");
  const learn = (f, l, correct, total = 5) => f.c.call("/api/progress", "POST", { learner: f.id, lesson: { id: l, correct, total } }), sum = (r) => r.j.earned.reduce((a, x) => a + x.amount, 0), act = (d, f = A) => f.c.call("/api/rewards", "POST", { learner: f.id, ...d }), st = async (f = A) => (await f.c.call("/api/rewards?learner=" + f.id)).j;
  const farm = all.filter((l) => l.data.region === "farm").map((l) => l.id);
  ok("Thưởng: bài mới chưa đúng hết được 10 xu, không có lượt chọn", sum(await learn(A, farm[0], 4)) === 10 && (await st()).picks === 0); ok("Thưởng: chưa có lượt thì không chọn được trang phục", (await act({ action: "pick", item: "o-shirt" })).s === 400);
  ok("Thưởng: làm lại đúng hết được thêm 10 xu và 1 lượt chọn", sum(await learn(A, farm[0], 5)) === 10 && (await st()).picks === 1);
  ok("Thưởng: học lại lần nữa chỉ được 2 xu", sum(await learn(A, farm[0], 5)) === 2 && (await st()).picks === 1);
  const two = await Promise.all([act({ action: "pick", item: "o-shirt" }), act({ action: "pick", item: "o-dress" })]); ok("Thưởng: bấm hai lần cùng lúc chỉ được một trang phục", (await st()).owned.length === 1 && two.filter((r) => r.s === 200).length === 1, two.map((r) => r.s).join());
  ok("Thưởng: mốc thứ hai của trang trại ghép xong máy cày, thêm 30 xu", sum(await learn(A, farm[1], 5)) === 50); let s = await st(); ok("Thưởng: số dư đúng", s.coins === 72, String(s.coins));
  ok("Thưởng: bài không có thật không được xu", (await learn(A, "khong-co", 5)).s === 404 && (await st()).coins === 72); ok("Cửa hàng: chưa có tường thì không mua được mái", (await act({ action: "buy", item: "h-roof" })).s === 400);
  await Promise.all([1, 2, 3].map(() => act({ action: "buy", item: "h-base" }))); s = await st(); ok("Cửa hàng: mua trùng cùng lúc chỉ trừ tiền một lần", s.coins === 52 && s.owned.includes("h-base"), String(s.coins));
  ok("Cửa hàng: không mua được quà tặng của bộ sưu tập", (await act({ action: "buy", item: "o-suit" })).s === 400); ok("Cửa hàng: không mặc được đồ chưa có", (await act({ action: "wear", slot: "body", item: "o-karate" })).s === 403); ok("Cửa hàng: không đụng được hồ sơ nhà khác", (await act({ action: "buy", learner: X.id, item: "h-path" })).s >= 400);
  for (let i = 0; i < 14; i++) await c.call("/api/progress", "POST", { learner: id, result: { kind: "game", ref: "lat-the", skill: "vocabulary", correct: 5, total: 5 } }); ok("Thưởng: chơi trò chơi tối đa 10 lượt có xu mỗi ngày", (await st()).coins === 70, String((await st()).coins));
  for (const l of all.filter((x) => x.level === "pre-a1").map((x) => x.id)) await learn(A, l, 5); const pieces = [1, 2, 3, 4, 5, 6].map((n) => "s-heroes-" + n); let last; for (const x of pieces) last = await act({ action: "buy", item: x }); ok("Bộ sưu tập: đủ bộ siêu nhân thì được tặng áo choàng và áo siêu nhân", last.j.gifts?.length === 2 && last.j.owned.includes("o-cape-red"), JSON.stringify(last)); ok("Cửa hàng: hết xu thì không mua được, số dư không âm", await (async () => { let r; for (const x of ["h-walls", "h-roof", "h-pool", "h-tree", "h-swing", "h-door", "h-windows", "h-garden", "h-chimney", "h-fence", "h-path", "s-dolls-1", "s-dolls-2", "s-dolls-3", "s-dolls-4", "s-dolls-5", "s-dolls-6", "s-dinos-1", "s-dinos-2", "s-dinos-3", "s-dinos-4", "s-dinos-5", "s-dinos-6", "s-space-1", "s-space-2", "s-space-3", "s-space-4", "s-space-5"]) r = await act({ action: "buy", item: x }); return r.s === 400 && (await st()).coins >= 0; })());
  await learn(X, "animals", 5); await learn(H, "animals", 5); const rk = await c.call("/api/ranking?learner=" + id), raw = JSON.stringify(rk.j); ok("Xếp hạng: bật sẵn cho hồ sơ mới, không lộ tên, mã hay email", rk.j.rows.some((r) => r.me) && rk.j.rows.some((r) => !r.me) && !/Tenthat|example\.com/.test(raw) && ![A.id, X.id, H.id].some((x) => raw.includes(x)), raw.slice(0, 300));
  ok("Xếp hạng: phụ huynh tắt thì không tham gia và không xem được", (await H.c.call("/api/ranking?learner=" + H.id)).j.state === "off"); ok("Xếp hạng: trẻ không tự bật lại được", (await H.c.call("/api/learners/" + H.id, "PATCH", { settings: { ranking: true } })).s === 403);
  for (const [slot, item] of [["body", "o-suit"], ["back", "o-cape-red"]]) await act({ action: "wear", slot, item });
  const p = await open(c, id, 390, 844); await p.goto(`${B}/cua-hang`); await p.getByRole("button", { name: /^Chọn / }).first().click(); await p.getByRole("button", { name: "Mặc luôn" }).click(); await p.getByRole("button", { name: "Tủ quần áo" }).click(); await p.getByRole("button", { name: "Sau lưng" }).click(); await p.getByRole("button", { name: "Cởi Áo choàng siêu nhân" }).click(); ok("Cửa hàng: chọn, mặc và cởi đồ bằng giao diện", await p.getByRole("button", { name: "Mặc Áo choàng siêu nhân" }).waitFor({ timeout: 5000 }).then(() => true, () => false));
  const shot = () => p.locator("canvas").first().evaluate((e) => { const d = e.getContext("2d").getImageData(0, 0, e.width, e.height).data; let r = 0, g = 0, b = 0, h = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; if (d[i] > 190 && d[i + 1] > 110 && d[i + 1] < 210 && d[i + 2] > 140 && d[i + 2] > d[i + 1]) r++; h = (h * 31 + d[i] + d[i + 1] * 3) | 0; g++; } return { pink: r, solid: g, hash: h }; });
  await p.goto(`${B}/cua-hang`); await p.locator("canvas").first().waitFor(); await p.waitForTimeout(1500); const f1 = await shot(); await p.waitForTimeout(400); const f2 = await shot(); ok("Nhân vật: cử động thật trên màn hình", f1.solid > 3000 && f1.hash !== f2.hash, JSON.stringify([f1, f2]));
  await p.getByRole("button", { name: "Mặc thử Váy dạ hội" }).click(); await p.waitForTimeout(1500); const f3 = await shot(); ok("Cửa hàng: mặc thử thì áo trên người đổi ngay", f3.pink > f1.pink + 1000, JSON.stringify([f1, f3])); if (SHOT) await p.screenshot({ path: `${SHOT}/thu-do.png` });
  await p.getByRole("button", { name: "Thôi thử" }).click(); await p.waitForTimeout(1200); ok("Cửa hàng: thôi thử thì về đồ cũ, không mất gì", (await shot()).pink < f1.pink + 1000);
  const mine = async () => (await c.call("/api/me")).j.learners.find((l) => l.id === id).settings, worn = JSON.stringify((await mine()).wear); await p.goto(`${B}/hoc`); await p.getByRole("link", { name: "Đổi nhân vật" }).click();
  for (const [name, key] of [["Công chúa Rosa", "princess"], ["Siêu nhân Max", "hero"]]) { const btn = p.getByRole("button", { name: `Chọn ${name}`, exact: true }); await btn.click(); await p.locator(`button[aria-label="Chọn ${name}"][aria-pressed="true"]:not([disabled])`).waitFor({ timeout: 8000 }).catch(() => {}); const m = await mine(); ok(`Nhân vật: chọn được ${name}, giữ nguyên quần áo`, m.companion === key && JSON.stringify(m.wear) === worn, m.companion); }
  ok("Nhân vật: từ chối nhân vật không có thật", (await c.call("/api/learners/" + id, "PATCH", { settings: { companion: "ghost" } })).s === 400);
  const w = await open(c, id, 1280, 860); for (const [u, n, f] of [["/nhan-vat", "buddy"], ["/ban-do", "map"], ["/xep-hang", "rank"], ["/cua-hang", "house", (q) => q.getByRole("button", { name: "Ngôi nhà mơ ước" }).click()], ["/cua-hang", "sets", async (q) => { await q.getByRole("button", { name: "Bộ sưu tập" }).click(); }], ["/hoc", "home"]]) for (const q of [p, w]) { await q.goto(B + u); await q.waitForSelector("h1"); await q.waitForTimeout(500); if (f) await f(q); await q.waitForTimeout(300); if (SHOT) await q.screenshot({ path: `${SHOT}/reward-${n}-${q === p ? "m" : "d"}.png`, fullPage: true }); const over = await q.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 1) ok(`Thưởng: ${n} tràn ngang`, false, String(over)); }
  { const n = await client(), q = await n.ctx.newPage(); q.on("pageerror", (e) => n.problems.push(e.message)); await q.setViewportSize({ width: 390, height: 844 }); await q.addInitScript(() => { window.__said = []; const f = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = (u) => { window.__said.push(u.text); f(u); }; });
    await q.goto(B); await q.getByRole("link", { name: /Bé 2–3 tuổi/ }).click(); await q.getByRole("button", { name: /^Tất cả \d+ hình/  }).click(); const seen = []; for (let i = 0; i < 12; i++) { await q.waitForTimeout(480); seen.push(await q.locator("[data-word]").getAttribute("data-word")); if (SHOT && i < 6) await q.screenshot({ path: `${SHOT}/todd-${i}.png` }); await q.mouse.click(200, 700); }
    const said = await q.evaluate(() => window.__said); ok("Bé 2-3 tuổi: không cần tài khoản, mỗi chạm ra hình khác và đọc đúng từ", new Set(seen).size === 12 && seen.every((w, i) => said[i] === w), JSON.stringify([seen, said]));
    const x = q.getByRole("button", { name: "Giữ để thoát" }); await x.click(); const stay = await q.locator("[data-word]").isVisible(); await x.hover(); await q.mouse.down(); await q.waitForTimeout(1100); await q.mouse.up(); ok("Bé 2-3 tuổi: chạm nhầm nút thoát không sao, giữ 1 giây mới thoát", stay && await q.getByRole("heading", { name: /Bé 2–3 tuổi/ }).isVisible() && !n.problems.length, n.problems.join()); await n.ctx.close(); }
  { const n = await client(); await n.call("/api/auth", "POST", { action: "guest" }); const kid = (await n.call("/api/learners", "POST", { nickname: "Xay", age_group: "6-8", level: "pre-a1", settings: {} })).j.id; for (const l of all.filter((x) => x.level === "pre-a1").slice(0, 4)) await n.call("/api/progress", "POST", { learner: kid, lesson: { id: l.id, correct: 5, total: 5 } });
    const q = await open(n, kid, 390, 844); await q.goto(`${B}/hoc`); await q.getByRole("link", { name: /Ngôi nhà mơ ước của con/ }).click(); await q.getByRole("button", { name: /^Xây nền móng/ }).click(); await q.getByText("Đã xây 1/12 phần").waitFor({ timeout: 8000 }).catch(() => {}); await q.getByRole("button", { name: /^Xây bức tường/ }).click(); ok("Ngôi nhà: từ trang chính vào xây được nền và tường", await q.getByText("Đã xây 2/12 phần").waitFor({ timeout: 8000 }).then(() => true, () => false)); if (SHOT) await q.screenshot({ path: `${SHOT}/house-page.png` }); await q.goto(`${B}/hoc`); await q.getByText(/Đã xây 2\/12/).waitFor({ timeout: 8000 }).catch(() => {}); if (SHOT) await q.screenshot({ path: `${SHOT}/house-home.png`, fullPage: true }); ok("Ngôi nhà: không lỗi trình duyệt", !n.problems.length, n.problems.join(" | ")); await n.ctx.close(); }
  ok("Thưởng: không lỗi trình duyệt", !c.problems.length, c.problems.slice(0, 3).join(" | ")); await Promise.all([A, X, H].map((f) => f.c.ctx.close()));
}
async function admin() {
  const c = await client(); await c.call("/api/auth", "POST", { action: "login", email: "admin@demo.vn", password: "admin1234" }); const p = await open(c, ""); await p.goto(`${B}/quan-tri`); await p.getByRole("button", { name: "Sửa" }).first().click(); await p.getByRole("button", { name: "Kiểm tra và xuất bản" }).click(); ok("Quản trị: xuất bản lại bài hợp lệ", await p.getByText("Đã xuất bản.").waitFor({ timeout: 5000 }).then(() => true, () => false)); if (SHOT) await p.screenshot({ path: `${SHOT}/admin.png` });
  await p.getByRole("button", { name: "← Danh sách" }).click(); await p.getByRole("button", { name: "Thêm bài học" }).click(); await p.getByLabel("Mã (a-z, 0-9, -)").fill("bai-trong"); await p.getByRole("button", { name: "Kiểm tra và xuất bản" }).click(); await p.waitForTimeout(600); const pub = (await c.call("/api/content")).j.items; ok("Quản trị: chặn bài trống", !pub.some((x) => x.id === "bai-trong"));
  const src = pub.find((x) => x.kind === "lesson" && x.id === "animals"); const put = await c.call("/api/admin", "PUT", { ...src, id: "thu-nghiem", status: "draft" }); ok("Quản trị: lưu bản nháp, người học không thấy", put.s === 200 && !(await c.call("/api/content")).j.items.some((x) => x.id === "thu-nghiem"), JSON.stringify(put)); ok("Quản trị: xóa", (await c.call("/api/admin?kind=lesson&id=thu-nghiem", "DELETE")).s === 200);
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64"); const up = await c.ctx.request.post("/api/admin/media", { multipart: { file: { name: "a.png", mimeType: "image/png", buffer: png }, license: "Tự tạo", tags: "test" } }); const { url } = await up.json(); const got = await c.ctx.request.get(url); ok("Quản trị: tải hình lên và đọc lại", got.ok() && (await got.body()).equals(png)); await c.call("/api/admin?media=" + url.split("/").pop(), "DELETE");
  const fake = await c.ctx.request.post("/api/admin/media", { multipart: { file: { name: "a.svg", mimeType: "image/svg+xml", buffer: Buffer.from("<svg onload=alert(1)>") }, license: "x", tags: "" } }); ok("Quản trị: chặn tệp SVG/HTML", fake.status() >= 400); await c.ctx.close();
}
const G = ["nghe-chon-hinh", "ghep-tu", "lat-the", "xep-cau", "dien-tu", "nghe-doan", "chu-cai", "san-am", "phieu-luu", "dong-vai", "phan-loai", "hanh-dong", "nhac-lai", "truyen-tranh", "cau-do"];
const ONLY = process.env.E2E_ONLY; // ví dụ E2E_ONLY="Nhóm A2" để chạy riêng một nhóm
const safe = (n, f) => ONLY && !n.includes(ONLY) ? null : f().catch((e) => ok(n, false, e.message.slice(0, 400)));
await Promise.all([safe("Nhóm API", apiTests), safe("Nhóm quên mật khẩu", password), safe("Nhóm phần thưởng", rewards), ...[0, 5, 10].map((i) => safe("Nhóm trò chơi", () => games(G.slice(i, i + 5)))), safe("Nhóm bài học", learning), safe("Nhóm người lớn", adult), safe("Nhóm quản trị", admin), safe("Nhóm A2", () => level("a2", ["a2-last-trip", "a2-weekend-plans", "a2-weather", "a2-two-cities", "a2-cooking", "a2-doctor"], false)), safe("Nhóm A2", () => level("a2", ["a2-film", "a2-childhood", "a2-rules", "a2-phone", "a2-lights-out", "a2-tet"], true)), safe("Nhóm C2", () => level("c2", ["c2-understatement", "c2-speech", "c2-editing", "c2-policy", "c2-philosophy", "c2-literature"], false)), safe("Nhóm C2", () => level("c2", ["c2-language", "c2-negotiation", "c2-humour", "c2-translation", "c2-synthesis", "c2-critique"], true)), safe("Nhóm C1", () => level("c1", ["c1-hedging", "c1-inversion", "c1-tough-questions", "c1-research", "c1-subtext", "c1-leadership"], false)), safe("Nhóm C1", () => level("c1", ["c1-ethics", "c1-culture", "c1-contracts", "c1-storytelling", "c1-collocations", "c1-proposal"], true)), safe("Nhóm B2", () => level("b2", ["b2-disagree", "b2-negotiation", "b2-data", "b2-minutes", "b2-online-learning", "b2-regrets"], false)), safe("Nhóm B2", () => level("b2", ["b2-incident", "b2-renovation", "b2-idioms", "b2-future-work", "b2-mystery", "b2-essay"], true)), safe("Nhóm B1", () => level("b1", ["b1-interview", "b1-more-time", "b1-environment", "b1-work-email", "b1-process", "b1-fake-news"], false)), safe("Nhóm B1", () => level("b1", ["b1-people", "b1-technology", "b1-how-long", "b1-complaint", "b1-wrong-day", "b1-presentation"], true)), safe("Quét điện thoại", () => crawl("phuhuynh@demo.vn", 390, 844, "phone-kid")), safe("Quét máy tính", () => crawl("nguoilon@demo.vn", 1280, 860, "desktop-adult"))]);
await browser.close(); console.log(`\n${out.filter(Boolean).length}/${out.length} đạt`); process.exit(out.every(Boolean) ? 0 : 1);
