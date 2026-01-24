import type { VercelRequest, VercelResponse } from '@vercel/node';
import { db } from './dbHelper';
import { jobs } from '../shared/schema';
import { eq, desc } from 'drizzle-orm';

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

    // Fetch all active jobs, sorted by creation date
    const allJobs = await db
      .select()
      .from(jobs)
      .where(eq(jobs.active, true))
      .orderBy(desc(jobs.createdAt));

    res.status(200).json(allJobs);
  } catch (err: any) {
    console.error('[/api/jobs] Error:', err);
    res.status(500).json({
      error: 'Failed to fetch jobs',
      message: err.message
    });
  }
}
