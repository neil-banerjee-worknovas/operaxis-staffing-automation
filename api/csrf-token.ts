import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const token = crypto.randomBytes(32).toString('hex');
  res.setHeader('Set-Cookie', `csrf_token=${token}; Path=/; HttpOnly=false; SameSite=Lax; Max-Age=86400`);
  res.status(200).json({ token });
}
