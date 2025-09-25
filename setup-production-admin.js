// Setup admin user for production database
// Run this script to add the admin user to your production database

import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcrypt';
import { users } from './shared/schema.js';

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function setupProductionAdmin() {
  try {
    console.log('Setting up admin user for production...');
    
    // Hash the password
    const hashedPassword = await bcrypt.hash('WorkNovas2025!', 12);
    
    // Try to insert admin user
    await db.insert(users).values({
      id: '0e124219-5861-4c3c-b530-f177e03d2095',
      username: 'admin',
      email: 'admin@worknovas.com',
      passwordHash: hashedPassword,
      role: 'admin',
      isActive: true
    }).onConflictDoUpdate({
      target: users.id,
      set: {
        passwordHash: hashedPassword,
        role: 'admin',
        isActive: true
      }
    });
    
    console.log('✅ Admin user created successfully!');
    console.log('Username: admin');
    console.log('Password: WorkNovas2025!');
    
  } catch (error) {
    console.error('Error setting up admin user:', error);
  }
}

setupProductionAdmin();