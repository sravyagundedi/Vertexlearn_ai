import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const dbUrl = process.env.DATABASE_URL || '';
const needsSsl =
  process.env.DATABASE_SSL === 'true' ||
  /sslmode=require|neon\.tech|supabase\.co/i.test(dbUrl);

export const pool = new pg.Pool({
  connectionString: dbUrl,
  ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
});

export async function q<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const r: any = params.length > 0 ? await pool.query(text, params) : await pool.query(text);
  if (Array.isArray(r)) {
    return (r[r.length - 1]?.rows || []) as T[];
  }
  return (r?.rows || []) as T[];
}
