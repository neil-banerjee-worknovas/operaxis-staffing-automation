import dotenv from "dotenv";
dotenv.config();

// Initialize Sentry FIRST before any other imports
import * as Sentry from "@sentry/node";

// Initialize Sentry inline for serverless
if (process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    tracesSampleRate: 1.0,
    environment: process.env.NODE_ENV || "production",
  });
}

import express, { type Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { registerRoutes } from "../server/routes";
import { initializeProductionDatabase } from "../server/initProduction";

let app: express.Express | null = null;
let initializationPromise: Promise<void> | null = null;

async function initializeApp() {
  if (app) {
    return app;
  }

  if (initializationPromise) {
    await initializationPromise;
    return app!;
  }

  initializationPromise = (async () => {
    console.log("[Serverless] Creating Express app...");
    const newApp = express();

    // CORS configuration
    newApp.use(cors({
      origin: true,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-CSRF-Token'],
      exposedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 86400
    }));

    newApp.use(express.json());
    newApp.use(express.urlencoded({ extended: false }));
    newApp.use(cookieParser());

    console.log("[Serverless] Initializing database...");
    await initializeProductionDatabase();
    console.log("[Serverless] Database initialized");

    console.log("[Serverless] Registering routes...");
    await registerRoutes(newApp);
    console.log("[Serverless] Routes registered");

    // Sentry error handler
    Sentry.setupExpressErrorHandler(newApp);

    // Custom error handler
    newApp.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      console.error("[Serverless] Error:", err);
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
    });

    app = newApp;
    console.log("[Serverless] Initialization complete");
  })();

  await initializationPromise;
  return app!;
}

export default async function handler(req: any, res: any) {
  try {
    const expressApp = await initializeApp();
    expressApp(req, res);
  } catch (error: any) {
    console.error("[Serverless] Handler error:", error);
    res.status(500).json({
      message: "Server initialization failed",
      error: error.message
    });
  }
}
