import { neon } from '@neondatabase/serverless';

let _sql = null;
function client() {
  if (!_sql) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw new Error('DATABASE_URL belum diatur. Hubungkan database Neon di Vercel (Storage) atau isi .env.local.');
    _sql = neon(url);
  }
  return _sql;
}

/** Jalankan query berparameter ($1, $2, ...), mengembalikan array baris. */
export async function q(text, params = []) {
  return await client().query(text, params);
}
export async function one(text, params = []) {
  const rows = await q(text, params);
  return rows[0] ?? null;
}
