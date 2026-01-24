import type { VercelRequest, VercelResponse } from '@vercel/node';
import { db } from './dbHelper';
import { sql } from 'drizzle-orm';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const result = await db.execute(sql`select 1 as ok`);
    res.status(200).json({
      database: 'connected',
      result,
      timestamp: Date.now()
    });
  } catch (err: any) {
    res.status(500).json({
      database: 'FAILED',
      error: err.message,
      stack: err.stack
    });
  }
}
