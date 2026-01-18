import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

function generateCSRFToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  try {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, X-CSRF-Token');

    // Handle preflight
    if (req.method === 'OPTIONS') {
      res.status(200).end();
      return;
    }

    // Only allow GET
    if (req.method !== 'GET') {
      res.status(405).json({ message: 'Method not allowed' });
      return;
    }

    // Check if CSRF token already exists in cookie
    let token = req.cookies?.csrf_token;

    // Generate new token if none exists
    if (!token) {
      token = generateCSRFToken();
      res.setHeader('Set-Cookie', `csrf_token=${token}; HttpOnly=false; Secure=${process.env.NODE_ENV === 'production'}; SameSite=${process.env.NODE_ENV === 'production' ? 'Lax' : 'Strict'}; Max-Age=${24 * 60 * 60}; Path=/`);
    }

    res.status(200).json({ token });
  } catch (error) {
    console.error('CSRF token generation error:', error);
    res.status(500).json({
      message: 'Failed to generate CSRF token',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
