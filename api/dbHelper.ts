// Database helper using Neon serverless driver in HTTP mode
// This works in Vercel Node.js serverless functions
import { neon } from '@neondatabase/serverless';

// Lazy initialization - create the SQL client only when first called
let _sql: ReturnType<typeof neon> | null = null;

export function getSQL() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL is not set');
    }
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}

// Convenience export - get the SQL client
export const sql = getSQL();
