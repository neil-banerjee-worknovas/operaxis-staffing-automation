// Lightweight database helper using Neon HTTP client (no WebSocket, no Pool)
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

// Use HTTP-based query client (lighter than Pool for serverless)
export const sql = neon(process.env.DATABASE_URL);
