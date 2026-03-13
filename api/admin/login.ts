import type { VercelRequest, VercelResponse } from '@vercel/node';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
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
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        error: 'Missing credentials',
        message: 'Username and password are required'
      });
    }

    // Create SQL client inline
    const sql = neon(process.env.DATABASE_URL!);

    // Find admin user using raw SQL
    const users = await sql`
      SELECT * FROM users
      WHERE username = ${username}
      AND role = 'admin'
      LIMIT 1
    `;

    if (users.length === 0) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Invalid username or password'
      });
    }

    const admin = users[0];

    // Verify password
    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Invalid username or password'
      });
    }

    // Generate JWT
    const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-in-production';
    const token = jwt.sign(
      {
        id: admin.id,
        username: admin.username,
        role: admin.role
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({
      token,
      user: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (err: any) {
    console.error('[/api/admin/login] Error:', err);
    res.status(500).json({
      error: 'Login failed',
      message: err.message
    });
  }
}
