import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    status: 'ok - TypeScript endpoint',
    timestamp: Date.now(),
    method: req.method,
    url: req.url,
    hasDatabase: !!process.env.DATABASE_URL,
    hasOpenAI: !!process.env.OPENAI_API_KEY,
    hasStripe: !!process.env.STRIPE_SECRET_KEY,
    hasAdminPassword: !!process.env.ADMIN_PASSWORD
  });
}
