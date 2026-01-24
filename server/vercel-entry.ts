import express from "express";
import { registerRoutes } from "../server/routes";

let app: express.Express | null = null;

async function getApp() {
  if (app) {
    return app;
  }

  console.log('[Vercel] Initializing Express app...');

  // Create Express app
  const newApp = express();

  // Register all routes (routes handle their own DB initialization)
  await registerRoutes(newApp);

  app = newApp;
  console.log('[Vercel] Express app initialized successfully');
  return app;
}

export default async function handler(req: any, res: any) {
  try {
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
