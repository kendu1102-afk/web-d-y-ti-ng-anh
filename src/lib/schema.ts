/** Lược đồ PostgreSQL. Chạy tự động khi khởi động (idempotent). */
export const SCHEMA = `
create table if not exists users (
  id text primary key, email text unique not null, password_hash text, pin_hash text,
  role text not null default 'parent' check (role in ('parent','admin','guest')),
  consent_at timestamptz, created_at timestamptz not null default now());
create table if not exists sessions (
  token_hash text primary key, user_id text not null references users(id) on delete cascade,
  parent_until timestamptz, expires_at timestamptz not null);
-- Mã đặt lại mật khẩu: chỉ lưu bản băm, dùng một lần
create table if not exists password_resets (
  token_hash text primary key, user_id text not null references users(id) on delete cascade,
  expires_at timestamptz not null, created_at timestamptz not null default now());
-- Hồ sơ người học. Quan hệ phụ huynh - trẻ = learners.user_id
create table if not exists learners (
  id text primary key, user_id text not null references users(id) on delete cascade,
  nickname text not null, age_group text not null, level text not null default 'pre-a1',
  settings jsonb not null default '{}', created_at timestamptz not null default now());
create table if not exists levels (code text primary key, position int not null, data jsonb not null);
-- Mọi nội dung: bài học, từ vựng, ngữ pháp, truyện, video, hội thoại, đề thi...
create table if not exists content (
  id text not null, kind text not null, level text not null, ages text[] not null default '{}',
  position int not null default 0, status text not null default 'published' check (status in ('draft','published')),
  edited boolean not null default false, data jsonb not null, updated_at timestamptz not null default now(),
  primary key (kind, id));
create or replace view courses as select code, data->>'title' as title from levels;
create or replace view lessons as select id, level, ages, status, data from content where kind='lesson';
create or replace view grammar_points as select id, level, data from content where kind='grammar';
create or replace view stories as select id, level, ages, data from content where kind='story';
create or replace view videos as select id, level, ages, data from content where kind='video';
create or replace view dialog_scenarios as select id, level, data from content where kind='scenario';
create or replace view exams as select id, data from content where kind='exam';
create or replace view vocabulary as
  select l.id as lesson_id, l.level, w->>'en' as word, w->>'vi' as meaning, w->>'ipa' as ipa, w->>'emoji' as illustration
  from content l, jsonb_array_elements(l.data->'words') w where l.kind='lesson';
create or replace view exercises as
  select l.id as lesson_id, e as exercise from content l, jsonb_array_elements(coalesce(l.data->'exercises','[]')) e where l.kind='lesson';
-- Hình, âm thanh, video do quản trị tải lên (kèm giấy phép)
create table if not exists media (
  id text primary key, name text not null, mime text not null, bytes bytea not null, license text not null,
  tags text[] not null default '{}', created_at timestamptz not null default now());
create table if not exists progress (
  learner_id text not null references learners(id) on delete cascade, lesson_id text not null,
  stars int not null default 0, best int not null default 0, attempts int not null default 0,
  completed_at timestamptz not null default now(), primary key (learner_id, lesson_id));
-- Phần thưởng: xu kiếm được (mỗi mốc một lần) và đồ đang có. Số dư nằm ở learners.coins
alter table learners add column if not exists coins int not null default 0;
create table if not exists earnings (
  learner_id text not null references learners(id) on delete cascade, kind text not null, ref text not null,
  amount int not null, created_at timestamptz not null default now(), primary key (learner_id, kind, ref));
create index if not exists earnings_time on earnings(created_at);
create table if not exists owned (
  learner_id text not null references learners(id) on delete cascade, item text not null, pick_ref text,
  created_at timestamptz not null default now(), primary key (learner_id, item), unique (learner_id, pick_ref));
-- Kết quả trò chơi, bài kiểm tra, bài thi thử
create table if not exists results (
  id text primary key, learner_id text not null references learners(id) on delete cascade,
  kind text not null, ref text not null, skill text not null, correct int not null, total int not null,
  detail jsonb not null default '{}', created_at timestamptz not null default now());
-- Lịch ôn tập ngắt quãng (spaced repetition)
create table if not exists reviews (
  learner_id text not null references learners(id) on delete cascade, word text not null,
  box int not null default 0, due date not null, right_count int not null default 0, wrong_count int not null default 0,
  updated_at timestamptz not null default now(), primary key (learner_id, word));
create table if not exists study_days (
  learner_id text not null references learners(id) on delete cascade, day date not null,
  seconds int not null default 0, ai_turns int not null default 0, primary key (learner_id, day));
create table if not exists conversations (
  id text primary key, learner_id text not null references learners(id) on delete cascade,
  scenario text not null, messages jsonb not null default '[]', created_at timestamptz not null default now());
create table if not exists ai_usage (day date primary key, turns int not null default 0);
create table if not exists app_meta (key text primary key, value text not null);

-- Supabase tự mở schema public ra API bằng khóa anon. Bật RLS không kèm chính sách nào = chặn hết;
-- website kết nối bằng chủ sở hữu bảng nên không bị ảnh hưởng.
do $rls$ declare r record; begin
  for r in select unnest(array['users','sessions','password_resets','learners','levels','content','media','progress','earnings','owned','results','reviews','study_days','conversations','ai_usage','app_meta']) as n loop
    execute format('alter table %I enable row level security', r.n);
  end loop;
  for r in select unnest(array['courses','lessons','grammar_points','stories','videos','dialog_scenarios','exams','vocabulary','exercises']) as n loop
    execute format('alter view %I set (security_invoker = true)', r.n);
  end loop;
end $rls$;
`;
