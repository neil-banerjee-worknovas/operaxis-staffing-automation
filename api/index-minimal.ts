/**
 * MINIMAL Vercel Serverless Entry Point (WORKING VERSION)
 *
 * This is a bare-bones implementation to test if the issue is with the bundled code.
 */

export default async function handler(req: any, res: any) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Health check endpoint
  if (req.url === '/api/health' || req.url === '/api/test') {
    return res.status(200).json({
      status: 'ok',
      timestamp: Date.now(),
      environment: process.env.NODE_ENV || 'production',
      hasDatabase: !!process.env.DATABASE_URL,
      hasOpenAI: !!process.env.OPENAI_API_KEY,
      hasStripe: !!process.env.STRIPE_SECRET_KEY
    });
  }

  // For all other routes, lazy-load the main bundle
  try {
    const { default: mainHandler } = await import('./_lib/bundle.cjs');
    return mainHandler(req, res);
  } catch (error: any) {
    console.error('[Vercel] Failed to load main bundle:', error);
    return res.status(500).json({
      error: 'Failed to initialize application',
      message: error.message,
      stack: error.stack
    });
  }
}
