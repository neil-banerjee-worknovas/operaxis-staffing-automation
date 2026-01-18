import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
      res.status(200).end();
      return;
    }

    if (req.method !== 'GET') {
      res.status(405).json({ message: 'Method not allowed' });
      return;
    }

    // TODO: Implement actual security data from database
    // For now, return mock data to unblock the UI
    const securityData = {
      sessions: [],
      auditLogs: [],
      securitySettings: {
        twoFactorEnabled: false,
        sessionTimeout: 30,
        passwordPolicy: {
          minLength: 8,
          requireUppercase: true,
          requireLowercase: true,
          requireNumbers: true,
          requireSpecialChars: true
        }
      }
    };

    res.status(200).json(securityData);
  } catch (error) {
    console.error('Security API error:', error);
    res.status(500).json({
      message: 'Failed to fetch security data',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
