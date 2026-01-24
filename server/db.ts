import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";
import dotenv from "dotenv";

// CRITICAL FIX: Load environment variables BEFORE accessing process.env
// This ensures DATABASE_URL is available when db.ts is imported
dotenv.config();

neonConfig.webSocketConstructor = ws;

const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!DATABASE_URL) {
  console.error("❌ CRITICAL: DATABASE_URL not set. Database features will be disabled.");
  console.error("❌ Career Catalyst AI will NOT function without a database connection.");
}

export const pool = DATABASE_URL ? new Pool({ connectionString: DATABASE_URL }) : null;
export const db = pool ? drizzle({ client: pool, schema }) : null as any;
