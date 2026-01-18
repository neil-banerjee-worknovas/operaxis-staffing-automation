import { db } from "./server/db";
import { users } from "./shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

async function updateAdminCredentials() {
  try {
    console.log("🔄 Updating admin credentials...");

    // New credentials
    const newUsername = "admin@operaxis.net";
    const newPassword = "MangoSorbet@123";

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update the admin user
    const result = await db.update(users)
      .set({
        username: newUsername,
        email: newUsername,
        password: hashedPassword
      })
      .where(eq(users.username, "admin"))
      .returning();

    if (result.length > 0) {
      console.log("✅ Admin credentials updated successfully!");
      console.log(`📧 New username: ${newUsername}`);
      console.log(`🔑 New password: ${newPassword}`);
    } else {
      // If admin user doesn't exist, create it
      console.log("👤 Admin user not found, creating new admin user...");
      await db.insert(users).values({
        username: newUsername,
        email: newUsername,
        password: hashedPassword,
        role: "admin"
      });
      console.log("✅ New admin user created successfully!");
    }

    process.exit(0);
  } catch (error) {
    console.error("❌ Error updating admin credentials:", error);
    process.exit(1);
  }
}

updateAdminCredentials();
