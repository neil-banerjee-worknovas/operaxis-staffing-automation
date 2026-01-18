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

    // TODO: Implement actual billing data from database
    // For now, return mock data to unblock the UI
    const billingData = {
      overview: {
        totalRevenue: 0,
        monthlyRevenue: 0,
        pendingPayments: 0,
        completedTransactions: 0
      },
      transactions: [],
      monthlyStats: []
    };

    res.status(200).json(billingData);
  } catch (error) {
    console.error('Billing API error:', error);
    res.status(500).json({
      message: 'Failed to fetch billing data',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
