import type { VercelRequest, VercelResponse } from '@vercel/node';
import express from 'express';

let app: express.Express | null = null;

async function getApp() {
  if (app) {
    console.log('[Vercel] Returning cached Express app');
    return app;
  }

  console.log('[Vercel] Initializing Express app...');

  try {
    const newApp = express();
    console.log('[Vercel] Express instance created');

    // Lazy-load routes
    const { registerRoutes } = await import('../server/routes');
    console.log('[Vercel] Routes module loaded');

    await registerRoutes(newApp);
    console.log('[Vercel] Routes registered');

    app = newApp;
    return app;
  } catch (error) {
    console.error('[Vercel] Failed to initialize app:', error);
    throw error;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    console.log(`[Vercel] ${req.method} ${req.url}`);
    const expressApp = await getApp();
    expressApp(req as any, res as any);
  } catch (error) {
    console.error('[Vercel] Handler error:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    });
  }
}
