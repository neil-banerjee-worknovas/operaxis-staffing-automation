import type { VercelRequest, VercelResponse } from '@vercel/node';
import { query } from './dbHelper';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const result = await query('SELECT 1 as ok, current_timestamp as timestamp');
    res.status(200).json({
      database: 'connected',
      result: result[0],
      timestamp: Date.now()
    });
  } catch (err: any) {
    console.error('[db-check] Error:', err);
    res.status(500).json({
      database: 'FAILED',
      error: err.message,
      stack: err.stack
    });
  }
}
