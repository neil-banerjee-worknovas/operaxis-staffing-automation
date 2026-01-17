import dotenv from "dotenv";
dotenv.config();

// Initialize Sentry FIRST before any other imports
import { initSentry, Sentry } from "../server/bootstrap";
initSentry();

import express, { type Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import pinoHttp from "pino-http";
import { registerRoutes } from "../server/routes";

const app = express();

// CORS configuration for mobile app
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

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
  autoLogging: {
    ignore: (req) => !req.url?.startsWith('/api')
  }
}));

// Serve uploaded files
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Serve static files from dist/public
app.use(express.static(path.join(process.cwd(), 'dist/public')));

let routesRegistered = false;

export default async function handler(req: any, res: any) {
  // Register routes only once
  if (!routesRegistered) {
    await registerRoutes(app);

    // Sentry error handler
    Sentry.setupExpressErrorHandler(app);

    // Custom error handler
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
    });

    routesRegistered = true;
  }

  // Handle the request with Express
  return app(req, res);
}
