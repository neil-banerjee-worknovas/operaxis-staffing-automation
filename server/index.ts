import dotenv from "dotenv";
dotenv.config();

// Initialize Sentry FIRST before any other imports
import { initSentry, Sentry } from "./bootstrap";
initSentry();

import express, { type Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import pinoHttp from "pino-http";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { initializeProductionDatabase } from "./initProduction";

const app = express();

// CORS configuration for mobile app
app.use(cors({
  origin: true, // Allow all origins in development; configure for production
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400 // 24 hours
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); // Parse cookies for authentication

// Structured logging with pino
app.use(pinoHttp({
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'res.headers["set-cookie"]'
    ],
    remove: true
  },
  // Only log API requests for cleaner output
  autoLogging: {
    ignore: (req) => !req.url?.startsWith('/api')
  }
}));

// Serve uploaded files (resumes, etc.)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

(async () => {
  // Initialize production database if needed
  await initializeProductionDatabase();
  
  const server = await registerRoutes(app);

  // Sentry error handler - must be AFTER routes, BEFORE custom error handler (v8 API)
  Sentry.setupExpressErrorHandler(app);

  // Custom error handler
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
