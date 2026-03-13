import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    // Create SQL client inline
    const sql = neon(process.env.DATABASE_URL!);

    // Fetch all active jobs using raw SQL
    const allJobs = await sql`
      SELECT * FROM jobs
      WHERE active = true
      ORDER BY created_at DESC
    `;

    res.status(200).json(allJobs);
  } catch (err: any) {
    console.error('[/api/jobs] Error:', err);
    res.status(500).json({
      error: 'Failed to fetch jobs',
      message: err.message
    });
  }
}
