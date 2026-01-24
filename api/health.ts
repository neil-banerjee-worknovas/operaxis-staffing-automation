import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    status: 'ok',
    timestamp: Date.now(),
    environment: process.env.NODE_ENV || 'production',
    uptime: process.uptime()
  });
}
