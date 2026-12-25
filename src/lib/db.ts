import { SCHEMA } from "./schema";
import { seed } from "./seed";

export type Query = <T = any>(sql: string, params?: unknown[]) => Promise<T[]>;

const g = globalThis as unknown as { __db?: Promise<Query> };

async function connect(): Promise<Query> {
  let query: Query;
  if (process.env.DATABASE_URL) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
    await pool.query(SCHEMA);
    query = async (sql, params) => (await pool.query(sql, params as any[])).rows as any;
  } else {
    const { PGlite } = await import("@electric-sql/pglite");
    const dir = process.env.PGLITE_DIR || ".data/pg";
    if (!dir.startsWith("memory://")) (await import("node:fs")).mkdirSync(dir, { recursive: true });
    const db = new PGlite(dir);
    await db.exec(SCHEMA);
    query = async (sql, params) => (await db.query(sql, params as any[])).rows as any;
  }
  await seed(query);
  return query;
}

export async function q<T = any>(sql: string, params?: unknown[]): Promise<T[]> {
  g.__db ??= connect().catch((e) => { g.__db = undefined; throw e; });
  return (await g.__db)<T>(sql, params);
}
