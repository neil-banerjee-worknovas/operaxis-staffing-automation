import { db } from "./db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

/**
 * Initialize production database with required admin user
 * This runs automatically when the app starts in production
 */
export async function initializeProductionDatabase(): Promise<void> {
  // Detect production environment using multiple indicators
  const isProduction = process.env.REPLIT_DEPLOYMENT === "1" || 
                       process.env.NODE_ENV === "production" ||
                       (process.env.DATABASE_URL?.includes("neon.tech")) ||
                       (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("localhost"));
  
  const environment = isProduction ? "Production" : "Development";
  console.log(`🔍 Environment detected: ${environment}`);
  
  if (!isProduction) {
    console.log("📝 Development environment - skipping production database initialization");
    return;
  }

  console.log("🚀 Production environment detected - initializing database...");

  try {
    // Check if admin user exists
    const existingAdmin = await db.select()
      .from(users)
      .where(eq(users.username, "admin"))
      .limit(1);

    if (existingAdmin.length === 0) {
      console.log("👤 Creating admin user for production...");
      
      // Create admin user with all required fields including email
      const hashedPassword = await bcrypt.hash("admin123", 12);
      
      await db.insert(users).values({
        username: "admin",
        password: hashedPassword,
        email: "admin@worknovas.com", // Required email field
        role: "admin"
      });

      console.log("✅ Admin user created successfully with production credentials");
      console.log("📧 Admin email: admin@worknovas.com");
      console.log("🔑 Admin login: admin/admin123");
    } else {
      console.log("✅ Admin user already exists - verifying credentials...");
      
      // Verify the password matches expected value
      const adminUser = existingAdmin[0];
      const isPasswordValid = await bcrypt.compare("admin123", adminUser.password);
      
      if (!isPasswordValid) {
        console.log("⚠️  Admin password mismatch - updating to expected value...");
        const newHashedPassword = await bcrypt.hash("admin123", 12);
        
        await db.update(users)
          .set({ 
            password: newHashedPassword,
            email: adminUser.email || "admin@worknovas.com" // Ensure email exists
          })
          .where(eq(users.username, "admin"));
          
        console.log("✅ Admin password updated successfully");
      }
    }

    // Final verification of admin user
    const finalAdminCheck = await db.select()
      .from(users)
      .where(eq(users.username, "admin"))
      .limit(1);

    if (finalAdminCheck.length > 0) {
      const adminUser = finalAdminCheck[0];
      const isValidPassword = await bcrypt.compare("admin123", adminUser.password);
      
      if (isValidPassword && adminUser.email) {
        console.log("✅ Admin authentication verified - production ready!");
        console.log(`📊 Database status: Admin user configured with email ${adminUser.email}`);
      } else {
        console.log("❌ Admin verification failed - login may not work");
        console.log(`📊 Debug info: Password valid: ${isValidPassword}, Email exists: ${!!adminUser.email}`);
      }
    }

  } catch (error: any) {
    console.error("❌ Error initializing production database:", error);
    console.error("📊 Stack trace:", error.stack);
    
    // Log specific database constraint errors
    if (error.message?.includes("unique constraint")) {
      console.error("🔍 Constraint error - user may already exist");
    } else if (error.message?.includes("not-null constraint")) {
      console.error("🔍 Missing required field - check email column");
    }
    
    // Don't throw error to prevent app startup failure
  }
}