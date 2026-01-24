import express from "express";

let app: express.Express | null = null;

async function getApp() {
  if (app) {
    console.log('[Vercel] Returning cached Express app');
    return app;
  }

  console.log('[Vercel] Initializing Express app...');

  try {
    // Create Express app
    const newApp = express();
    console.log('[Vercel] Express instance created');

    // Lazy-load routes to avoid import-time crashes
    const { registerRoutes } = await import("../server/routes");
    console.log('[Vercel] Routes module loaded');

    // Register all routes (routes handle their own DB initialization)
    await registerRoutes(newApp);
    console.log('[Vercel] Routes registered');

    app = newApp;
    console.log('[Vercel] Express app initialized successfully');
    return app;
  } catch (error) {
    console.error('[Vercel] Failed to initialize app:', error);
    throw error;
  }
}

export default async function handler(req: any, res: any) {
  try {
    console.log(`[Vercel] ${req.method} ${req.url}`);
    const expressApp = await getApp();
    expressApp(req, res);
  } catch (error) {
    console.error('[Vercel] Handler error:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    });
  }
}
