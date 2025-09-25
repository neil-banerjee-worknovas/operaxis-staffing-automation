import { db } from "./db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

/**
 * Initialize production database with required admin user
 * This runs automatically when the app starts in production
 */
export async function initializeProductionDatabase(): Promise<void> {
  // Only run in production environment
  const isProduction = process.env.REPLIT_DEPLOYMENT === "1";
  if (!isProduction) {
    console.log("Development environment detected - skipping production init");
    return;
  }

  console.log("Production environment detected - initializing database...");

  try {
    // Check if admin user exists
    const existingAdmin = await db.select()
      .from(users)
      .where(eq(users.username, "admin"))
      .limit(1);

    if (existingAdmin.length === 0) {
      console.log("Creating admin user for production...");
      
      // Create admin user with the expected production password
      const hashedPassword = await bcrypt.hash("admin123", 12);
      
      await db.insert(users).values({
        username: "admin",
        password: hashedPassword,
        role: "admin"
      });

      console.log("✅ Admin user created successfully with production credentials");
    } else {
      console.log("✅ Admin user already exists - production database ready");
    }

    // Verify the admin user can authenticate
    const adminUser = await db.select()
      .from(users)
      .where(eq(users.username, "admin"))
      .limit(1);

    if (adminUser.length > 0) {
      const isValidPassword = await bcrypt.compare("admin123", adminUser[0].password);
      if (isValidPassword) {
        console.log("✅ Admin authentication verified - production ready");
      } else {
        console.log("⚠️  Admin password mismatch - may need manual intervention");
      }
    }

  } catch (error) {
    console.error("❌ Error initializing production database:", error);
    // Don't throw error to prevent app startup failure
  }
}