"use client";
import Link from "next/link";
import { byTopic } from "@/content/topics";
import { useMemo, useState } from "react";
import { useApp } from "@/lib/client";
import { badges, dueWords, estimateWeeks, GOALS, nextLesson, remembered, skillStats, SKILL_LABEL } from "@/lib/learn";
import { LEVEL_INFO } from "@/content/levels";
import { Buddy, Pic, Scene, WordArt } from "@/components/art";
import { WeekChart } from "@/components/charts";
import { HouseCard } from "@/components/house";
import { Coins } from "@/components/rewards";
import { Bar, Loading, VoiceNotice } from "@/components/ui";

const QUICK: Record<string, [string, string, string]> = { play: ["/tro-choi", "🎲", "Chơi một ván"], story: ["/truyen", "📚", "Nghe một truyện"], talk: ["/giao-vien", "💬", "Luyện hội thoại"], structured: ["/lo-trinh", "🪜", "Xem lộ trình"] };

export default function Dashboard() {
  const { learner, settings: s, data, items, t, kid, young, todaySeconds, say } = useApp();
  const lessons = items("lesson");
  const next = useMemo(() => learner && nextLesson(lessons, learner, data), [learner, data, lessons]);
  if (!learner || !data) return <Loading />;
  const due = dueWords(data), minutes = Math.floor(todaySeconds / 60), info = LEVEL_INFO.find((l) => l.code === learner.level)!;
  const inLevel = lessons.filter((l) => l.level === learner.level), done = inLevel.filter((l) => data.progress.some((p) => p.lesson_id === l.id)).length;
  const got = badges(data).filter((b) => b.got), est = estimateWeeks(lessons, learner, data), skills = skillStats(data);
  const stars = data.progress.reduce((a, p) => a + p.stars, 0);
  const wrong = [...data.reviews].filter((r) => r.wrong_count > 0).sort((a, b) => b.wrong_count - a.wrong_count).slice(0, 5);
  const weekMin = Math.round(data.days.filter((d) => d.day > new Date(new Date(data.today).getTime() - 7 * 864e5).toISOString().slice(0, 10)).reduce((a, d) => a + d.seconds, 0) / 60);
  const quick = QUICK[s.style] ?? QUICK.play;
  const href = next ? `/bai-hoc/${next.id}` : "/lo-trinh";

  if (kid) return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-5">
      <Scene name="river" label="Bạn đồng hành chào bạn"><button className="w-[42%]" aria-label="Nghe lời chào" onClick={() => say(`Hello! Let's learn English!`)}><Buddy who={s.companion} hat={s.hat} wear={s.wear} mood="happy" size="100%" /></button></Scene>
      <div className="flex flex-wrap justify-center gap-3"><Link href="/nhan-vat" className="btn btn-soft"><Pic e="🦸" size={28} />{t("Đổi nhân vật", "Change companion")}</Link><Link href="/cua-hang" className="btn btn-soft"><Pic e="👕" size={28} />{t("Thay quần áo", "Dress up")}</Link></div>
      <div className="text-center"><h1 className="text-3xl font-bold md:text-4xl">{t(`Chào ${learner.nickname}!`, `Hello, ${learner.nickname}!`)}</h1>
        <Link href={href} className="btn btn-main btn-xl mt-4 !min-h-20 w-full max-w-md !text-2xl"><Pic e="🚀" size={40} />{t("Bắt đầu khám phá", "Start exploring")}</Link>
        {next && <p className="mt-3 flex items-center justify-center gap-2 text-lg"><WordArt w={next.data.words[0]} size={52} quiet /><span>{t("Bài mới", "New lesson")}: <b>{t(next.data.titleVi, next.data.title)}</b> · {next.data.minutes} {t("phút", "min")}</span></p>}</div>
      <div className="grid grid-cols-3 gap-3"><Link href="/tro-choi" className="opt !grid place-items-center !text-center"><Pic e="🎲" size={64} />{t("Trò chơi", "Games")}</Link><Link href="/truyen" className="opt !grid place-items-center !text-center"><Pic e="📚" size={64} />{t("Truyện", "Stories")}</Link><Link href="/ban-do" className="opt !grid place-items-center !text-center"><Pic e="🗺️" size={64} />{t("Bản đồ", "Map")}</Link></div>
      <div className="grid grid-cols-2 gap-3"><Link href="/cua-hang" className="opt flex items-center justify-center gap-3 text-lg"><Pic e="🛍️" size={48} /><span>{t("Cửa hàng", "Shop")}<span className="block"><Coins n={data.coins} /></span></span></Link><Link href="/xep-hang" className="opt flex items-center justify-center gap-3 text-lg"><Pic e="🏆" size={48} />{t("Xếp hạng", "Ranking")}</Link></div>
      {young && <Link href="/be-2-3-tuoi" className="opt flex items-center gap-4 text-lg"><Pic e="🐣" size={56} />{t("Chạm và nghe: hình lớn cho bé 2–3 tuổi", "Tap and listen, ages 2–3")}</Link>}
      <HouseCard />
      <VoiceNotice />
      {!young && due.length > 0 && <Link href="/tu-vung" className="card flex items-center gap-3 font-semibold"><Pic e="🗂️" size={36} />{t(`Có ${due.length} từ muốn gặp lại con`, `${due.length} words to review`)}</Link>}
      <section className="card"><div className="flex flex-wrap items-center gap-5 text-lg font-bold"><span className="flex items-center gap-2"><Pic e="⭐" size={32} />{stars} {t("sao", "stars")}</span><span className="flex items-center gap-2"><Pic e="🎒" size={32} />{data.reviews.length} {t("từ đã gặp", "words met")}</span>{!young && <span className="flex items-center gap-2"><Pic e="⏱️" size={32} />{minutes}/{s.minutes} {t("phút hôm nay", "min today")}</span>}</div>
        {got.length > 0 && <div className="mt-4 flex flex-wrap gap-3">{got.map((b) => <span key={b.id} className="grid place-items-center text-center text-sm"><Pic e={b.e} size={48} alt="" />{b.name}</span>)}</div>}</section>
      {!young && <section className="card space-y-3"><h2 className="text-xl font-bold">{t("Bộ sưu tập hình ảnh", "Picture collection")}</h2>{data.reviews.length ? <Collection /> : <p className="text-muted">{t("Học từ mới để nhận hình dán đầu tiên.", "Learn words to collect stickers.")}</p>}</section>}
    </div>
  );
  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 md:px-8">
      <header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold">{t(`Chào ${learner.nickname}`, `Welcome back, ${learner.nickname}`)}</h1><p className="text-muted">{t("Trình độ", "Level")} {info.name} · {t("Mục tiêu", "Goal")}: {GOALS.find(([k]) => k === s.goal)?.[1]}</p></div><Buddy who={s.companion} hat={s.hat} wear={s.wear} size={64} /></header>
      <section className="card flex flex-wrap items-center justify-between gap-4 !bg-soft"><div><p className="text-sm font-semibold text-muted">{t("Bài học hôm nay", "Today's lesson")}</p><h2 className="text-2xl font-bold">{next ? next.data.title : t("Bạn đã học hết bài hiện có", "All available lessons done")}</h2>{next && <p className="text-muted">{next.data.titleVi} · {next.data.minutes} {t("phút", "min")}</p>}</div><Link href={href} className="btn btn-main btn-xl">{t("Tiếp tục học", "Continue")}</Link></section>
      <VoiceNotice />
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{[[t("Phút hôm nay", "Minutes today"), `${minutes} / ${s.minutes}`], [t("Từ đã nhớ", "Words remembered"), `${remembered(data)} / ${data.reviews.length}`], [t("Từ cần ôn", "Words due"), String(due.length)], [t("Phút 7 ngày qua / mục tiêu", "7-day minutes / goal"), `${weekMin} / ${s.minutes * 5}`]].map(([k, v]) => <div key={k} className="card !p-4"><dt className="text-sm text-muted">{k}</dt><dd className="text-2xl font-bold tabular-nums">{v}</dd></div>)}</dl>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card"><h2 className="mb-3 text-lg font-bold">{t("Thời gian học 14 ngày", "Study time, 14 days")}</h2><WeekChart days={data.days} today={data.today} n={14} goal={s.minutes} /></section>
        <section className="card space-y-3"><h2 className="text-lg font-bold">{t("Tiến độ theo kỹ năng", "Skills")}</h2>{skills.length ? skills.map((k) => <div key={k.skill}><div className="mb-1 flex justify-between text-sm"><span>{SKILL_LABEL[k.skill]}</span><span className="tabular-nums text-muted">{k.pct}% đúng · {k.total} câu</span></div><Bar value={k.pct} label={SKILL_LABEL[k.skill]} /></div>) : <p className="text-muted">{t("Hoàn thành bài đầu tiên để thấy kỹ năng của bạn.", "Finish a lesson to see your skills.")}</p>}</section>
        <section className="card space-y-2"><h2 className="text-lg font-bold">{t(`Tiến độ cấp ${info.name}`, `${info.name} progress`)}</h2><Bar value={(100 * done) / Math.max(1, inLevel.length)} label="Tiến độ cấp" /><p className="text-sm text-muted">{done}/{inLevel.length} {t("bài", "lessons")}. {est ? est.left ? `Theo nhịp 4 tuần gần đây, còn khoảng ${est.weeks} tuần để xong các bài của cấp này (ước tính, không phải cam kết).` : "Đã xong các bài hiện có của cấp này." : "Học ít nhất 3 bài để có ước tính thời gian."}</p><Link href="/kiem-tra" className="font-semibold text-teal">{t("Làm bài kiểm tra", "Take a test")} →</Link></section>
        <section className="card space-y-2"><h2 className="text-lg font-bold">{t("Lỗi thường gặp", "Common mistakes")}</h2>{wrong.length ? <ul className="flex flex-wrap gap-2">{wrong.map((w) => <li key={w.word} className="chip">{w.word} · sai {w.wrong_count}</li>)}</ul> : <p className="text-muted">{t("Chưa có lỗi nào được ghi nhận.", "None yet.")}</p>}<div className="flex flex-wrap gap-2 pt-2"><Link href="/tu-vung" className="btn btn-soft">{t("Ôn từ đến hạn", "Review")} ({due.length})</Link><Link href={quick[0]} className="btn btn-soft"><Pic e={quick[1]} size={22} />{quick[2]}</Link></div></section>
      </div>
      <section className="card"><h2 className="mb-3 text-lg font-bold">{t("Huy hiệu", "Badges")}</h2><ul className="flex flex-wrap gap-4">{badges(data).map((b) => <li key={b.id} className="w-24 text-center text-sm" style={{ opacity: b.got ? 1 : 0.45 }} title={b.how}><Pic e={b.e} size={40} className="mx-auto" /><b className="block">{b.name}</b><span className="text-xs">{b.how}</span></li>)}</ul></section>
    </div>
  );
}
/** Từ đã học, chia theo chủ đề và thu gọn. Mỗi lần chỉ mở một nhóm. */
function Collection() {
  const { data, words, say, items, t } = useApp(); const [open, setOpen] = useState("");
  const lessonOf = useMemo(() => { const m = new Map<string, string>(); for (const l of items("lesson")) for (const w of l.data.words) if (!m.has(w.en)) m.set(w.en, l.id); return m; }, [items]);
  const groups = byTopic(data!.reviews.map((r) => words.get(r.word)).filter((w) => !!w), lessonOf);
  return <><p className="text-muted">{t(`${groups.reduce((n, g) => n + g.words.length, 0)} hình. Chạm vào một nhóm để xem.`, "Tap a group to open it.")}</p><ul className="grid gap-2 sm:grid-cols-2">{groups.map((g) => { const on = open === g.id; return <li key={g.id} className={on ? "sm:col-span-2" : ""}>
    <button className="opt flex w-full items-center gap-3 !py-2" aria-expanded={on} aria-controls={`nhom-${g.id}`} onClick={() => setOpen(on ? "" : g.id)}><Pic e={g.e} size={40} /><b className="flex-1">{g.name}</b><span className="text-sm font-normal text-muted">{g.words.length} {t("hình", "pictures")}</span><span aria-hidden className="text-xl transition-transform" style={{ transform: on ? "rotate(180deg)" : undefined }}>⌄</span></button>
    {on && <div id={`nhom-${g.id}`} className="grid grid-cols-3 gap-2 pt-3 sm:grid-cols-5 md:grid-cols-6">{g.words.map((w) => <button key={w.en} className="opt !grid !min-h-0 place-items-center !p-2 text-center text-sm [overflow-wrap:anywhere]" onClick={() => say(w.en)} aria-label={`Nghe ${w.en}`}>{w.anim || w.num ? <Pic e={w.emoji} size={56} /> : <WordArt w={w} size={64} quiet />}{w.en}</button>)}</div>}</li>; })}</ul></>;
}
