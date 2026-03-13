import type { VercelRequest, VercelResponse } from '@vercel/node';
import bcrypt from 'bcrypt';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Create SQL client inline
    const sql = neon(process.env.DATABASE_URL!);

    // Check if admin user already exists
    const existingAdmin = await sql`
      SELECT * FROM users
      WHERE username = 'admin'
      LIMIT 1
    `;

    if (existingAdmin.length > 0) {
      return res.status(200).json({
        message: 'Admin user already exists',
        email: existingAdmin[0].email
      });
    }

    // Get admin password from environment or use default
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe_SecurePassword_2026!';
    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    // Create admin user
    await sql`
      INSERT INTO users (username, password, email, role)
      VALUES ('admin', ${hashedPassword}, 'admin@operaxis.com', 'admin')
    `;

    res.status(200).json({
      message: 'Admin user created successfully',
      username: 'admin',
      email: 'admin@operaxis.com',
      passwordSource: process.env.ADMIN_PASSWORD ? 'environment variable' : 'default'
    });
  } catch (err: any) {
    console.error('[/api/admin/init] Error:', err);
    res.status(500).json({
      error: 'Initialization failed',
      message: err.message
    });
  }
}
