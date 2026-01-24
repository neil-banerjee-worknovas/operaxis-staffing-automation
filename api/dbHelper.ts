// Lightweight database helper for Vercel serverless using postgres package
import postgres from 'postgres';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

// Create connection pool with serverless-optimized settings
export const sql = postgres(process.env.DATABASE_URL, {
  max: 1, // Serverless: use minimal connections
  idle_timeout: 20, // Close idle connections quickly
  connect_timeout: 10, // Fast timeout for serverless cold starts
});
