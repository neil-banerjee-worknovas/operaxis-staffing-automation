import { db } from "./db";
import { users, jobs } from "@shared/schema";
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

    // Check and seed jobs in production if needed
    console.log("🔍 Checking production jobs database...");
    const existingJobs = await db.select().from(jobs).where(eq(jobs.active, true)).limit(5);
    
    if (existingJobs.length === 0) {
      console.log("📝 No active jobs found - seeding production database with sample jobs...");
      
      const sampleJobs = [
        {
          title: "Senior Cloud Engineer",
          company: "TechFlow Solutions", 
          location: "Austin, TX",
          type: "full-time",
          experience: "senior",
          salaryRange: "$140,000 - $180,000",
          description: "Lead cloud infrastructure design and implementation for enterprise clients. Work with AWS, Azure, and GCP to build scalable, secure solutions.",
          requirements: JSON.stringify(["5+ years of cloud infrastructure experience", "Expertise in AWS, Terraform, and Kubernetes", "Strong background in DevOps and automation", "Experience with CI/CD pipelines"]),
          technologies: JSON.stringify(["AWS", "Terraform", "Kubernetes", "Docker", "Python", "Jenkins"]),
          category: "Cloud Engineering",
          remote: false,
          urgent: true,
          active: true
        },
        {
          title: "Full Stack Developer",
          company: "InnovateLabs",
          location: "Remote",
          type: "contract",
          experience: "mid", 
          salaryRange: "$90 - $120/hour",
          description: "Build modern web applications using React, Node.js, and cloud technologies. Join our agile team working on cutting-edge projects.",
          requirements: JSON.stringify(["3+ years of full-stack development experience", "Proficiency in React, Node.js, and TypeScript", "Experience with SQL and NoSQL databases", "Knowledge of cloud platforms"]),
          technologies: JSON.stringify(["React", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "AWS"]),
          category: "Software Engineering",
          remote: true,
          urgent: false,
          active: true
        },
        {
          title: "Data Scientist - AI/ML",
          company: "DataDriven Corp",
          location: "California", 
          type: "full-time",
          experience: "senior",
          salaryRange: "$160,000 - $220,000",
          description: "Drive AI/ML initiatives and build predictive models to solve complex business problems. Work with large datasets and modern ML frameworks.",
          requirements: JSON.stringify(["PhD or Masters in Data Science, Computer Science, or related field", "5+ years of machine learning experience", "Expertise in Python, TensorFlow, and PyTorch", "Experience with big data technologies"]),
          technologies: JSON.stringify(["Python", "TensorFlow", "PyTorch", "Spark", "Kafka", "Snowflake"]),
          category: "AI/Machine Learning",
          remote: false,
          urgent: true,
          active: true
        }
      ];

      for (const jobData of sampleJobs) {
        await db.insert(jobs).values(jobData);
        console.log(`✅ Added job: ${jobData.title} at ${jobData.company}`);
      }
      
      console.log(`🎉 Successfully seeded ${sampleJobs.length} jobs in production database`);
    } else {
      console.log(`✅ Found ${existingJobs.length} active jobs in production - database ready`);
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