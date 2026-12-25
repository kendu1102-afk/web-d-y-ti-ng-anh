import { SCHEMA } from "./schema";
import { seed, seedVersion } from "./seed";

export type Query = <T = any>(sql: string, params?: unknown[]) => Promise<T[]>;

const g = globalThis as unknown as { __db?: Promise<Query> };

/** Neon trên Vercel đặt DATABASE_URL, Supabase trên Vercel đặt POSTGRES_URL. */
export const databaseUrl = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

/** Supabase dùng chứng chỉ tự ký: vẫn mã hóa đường truyền nhưng không kiểm được chuỗi chứng chỉ. */
function poolConfig(raw: string) {
  if (!/\.supabase\.(co|com)\b/.test(raw)) return { connectionString: raw };
  const url = new URL(raw);
  url.searchParams.delete("sslmode");
  return { connectionString: url.toString(), ssl: { rejectUnauthorized: false } };
}

async function connect(): Promise<Query> {
  const url = databaseUrl();
  if (url) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({ ...poolConfig(url), max: 5, connectionTimeoutMillis: 15_000 });
    // CSDL đám mây tự ngắt kết nối rảnh; không có dòng này thì tiến trình bị sập.
    pool.on("error", (e) => console.error("Kết nối CSDL rảnh bị ngắt:", e.message));
    const query: Query = async (sql, params) => (await pool.query(sql, params as any[])).rows as any;
    const version = seedVersion();
    const current = async (run: Query) => {
      const [t] = await run("select to_regclass('public.app_meta') is not null as ok");
      return t.ok && (await run("select 1 as x from app_meta where key='seed' and value=$1", [version])).length > 0;
    };
    if (await current(query)) return query;
    // Nhiều máy có thể khởi động cùng lúc: khóa để chỉ một máy tạo bảng và nạp nội dung.
    const client = await pool.connect();
    const tx: Query = async (sql, params) => (await client.query(sql, params as any[])).rows as any;
    try {
      await client.query("begin");
      await client.query("select pg_advisory_xact_lock(724001)");
      if (!(await current(tx))) {
        await client.query(SCHEMA);
        await seed(tx);
        await tx("insert into app_meta(key,value) values('seed',$1) on conflict(key) do update set value=excluded.value", [version]);
      }
      await client.query("commit");
    } catch (e) {
      await client.query("rollback").catch(() => {});
      throw e;
    } finally { client.release(); }
    return query;
  }
  if (process.env.VERCEL) throw new Error("Thiếu DATABASE_URL: hãy tạo cơ sở dữ liệu trong mục Storage của Vercel rồi Redeploy.");
  const { PGlite } = await import("@electric-sql/pglite");
  const dir = process.env.PGLITE_DIR || ".data/pg";
  if (!dir.startsWith("memory://")) (await import("node:fs")).mkdirSync(dir, { recursive: true });
  const db = new PGlite(dir);
  await db.exec(SCHEMA);
  const query: Query = async (sql, params) => (await db.query(sql, params as any[])).rows as any;
  await seed(query);
  return query;
}

export async function q<T = any>(sql: string, params?: unknown[]): Promise<T[]> {
  g.__db ??= connect().catch((e) => { g.__db = undefined; throw e; });
  return (await g.__db)<T>(sql, params);
}
