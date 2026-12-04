import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
});
export async function q<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const r: any = params.length > 0 ? await pool.query(text, params) : await pool.query(text);
  if (Array.isArray(r)) {
    return (r[r.length - 1]?.rows || []) as T[];
  }
  return (r?.rows || []) as T[];
}
