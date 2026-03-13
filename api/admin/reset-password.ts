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

    // Get new password from environment variable
    const newPassword = process.env.ADMIN_PASSWORD || 'ChangeMe_SecurePassword_2026!';
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update admin user password
    await sql`
      UPDATE users
      SET password = ${hashedPassword}
      WHERE username = 'admin'
    `;

    res.status(200).json({
      message: 'Admin password reset successfully',
      passwordSource: process.env.ADMIN_PASSWORD ? 'environment variable' : 'default value'
    });
  } catch (err: any) {
    console.error('[/api/admin/reset-password] Error:', err);
    res.status(500).json({
      error: 'Password reset failed',
      message: err.message
    });
  }
}
