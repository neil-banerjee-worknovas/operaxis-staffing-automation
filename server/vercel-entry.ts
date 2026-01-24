import express from "express";
import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import * as schema from "../shared/schema";
import { registerRoutes } from "../server/routes";
import { initializeProductionDatabase } from "./initProduction";

// Disable WebSocket for serverless
neonConfig.webSocketConstructor = undefined as any;

let app: express.Express | null = null;
let pool: Pool | null = null;
let initialized = false;

async function getApp() {
  if (app) {
    return app;
  }

  // Initialize database
  const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!DATABASE_URL) {
    throw new Error('Database URL not configured');
  }

  pool = new Pool({ connectionString: DATABASE_URL });
  const db = drizzle({ client: pool, schema });

  // Initialize production database (only once)
  if (!initialized) {
    await initializeProductionDatabase();
    initialized = true;
  }

  // Create Express app
  const newApp = express();

  // Register all routes
  await registerRoutes(newApp);

  app = newApp;
  return app;
}

export default async function handler(req: any, res: any) {
  try {
    const expressApp = await getApp();
    expressApp(req, res);
  } catch (error) {
    console.error('Handler error:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
