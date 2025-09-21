import { db } from "./db";
import { sql } from "drizzle-orm";

// Import JSON data
import servicesData from "../client/src/data/services.json";
import specialtiesData from "../client/src/data/specialties.json";
import logosData from "../client/src/data/logos.json";
import testimonialsData from "../client/src/data/testimonials.json";
import caseStudiesData from "../client/src/data/caseStudies.json";
import jobsData from "../client/src/data/jobs.json";
import candidateStoriesData from "../client/src/data/candidateStories.json";

async function simpleMigrateData() {
  console.log("Starting simple data migration...");

  try {
    // Check if data already exists
    const existingServices = await db.execute(sql`SELECT COUNT(*) FROM services`);
    if (existingServices.rows[0].count > 0) {
      console.log("Data already exists in database. Skipping migration.");
      return;
    }

    // Migrate services
    console.log("Migrating services...");
    for (const service of servicesData) {
      await db.execute(sql`
        INSERT INTO services (name, description, icon, features, benefits, category, duration, avg_placement_time, active)
        VALUES (${service.name}, ${service.description}, ${service.icon}, ${JSON.stringify(service.features)}, 
                ${service.benefits}, ${service.category}, ${service.duration || null}, 
                ${service.avgPlacementTime || null}, true)
      `);
    }

    // Migrate specialties
    console.log("Migrating specialties...");
    for (const specialty of specialtiesData) {
      await db.execute(sql`
        INSERT INTO specialties (name, description, icon, technologies, active)
        VALUES (${specialty.name}, ${specialty.description}, ${specialty.icon}, 
                ${JSON.stringify(specialty.technologies || [])}, true)
      `);
    }

    // Migrate logos
    console.log("Migrating logos...");
    for (const logo of logosData) {
      await db.execute(sql`
        INSERT INTO logos (name, logo, website, active)
        VALUES (${logo.name}, ${logo.logo}, ${logo.website || null}, true)
      `);
    }

    // Migrate testimonials
    console.log("Migrating testimonials...");
    for (const testimonial of testimonialsData) {
      await db.execute(sql`
        INSERT INTO testimonials (name, title, company, quote, rating, image, category, active)
        VALUES (${testimonial.name}, ${testimonial.title}, ${testimonial.company}, 
                ${testimonial.quote}, ${testimonial.rating}, ${testimonial.image || null}, 
                ${testimonial.category}, true)
      `);
    }

    // Migrate case studies
    console.log("Migrating case studies...");
    for (const caseStudy of caseStudiesData) {
      await db.execute(sql`
        INSERT INTO case_studies (title, description, category, client, duration, team_size, 
                                  savings, technologies, metrics, image, slug, challenges, 
                                  solutions, results, active)
        VALUES (${caseStudy.title}, ${caseStudy.description}, ${caseStudy.category}, 
                ${caseStudy.client}, ${caseStudy.duration}, ${caseStudy.teamSize}, 
                ${caseStudy.savings || null}, ${JSON.stringify(caseStudy.technologies || [])}, 
                ${JSON.stringify(caseStudy.metrics || null)}, ${caseStudy.image || null}, 
                ${caseStudy.slug}, ${JSON.stringify(caseStudy.challenges || [])}, 
                ${JSON.stringify(caseStudy.solutions || [])}, 
                ${JSON.stringify(caseStudy.results || [])}, true)
      `);
    }

    // Migrate jobs
    console.log("Migrating jobs...");
    for (const job of jobsData) {
      await db.execute(sql`
        INSERT INTO jobs (title, company, location, type, experience, salary_range, description, 
                          requirements, technologies, category, remote, urgent, active)
        VALUES (${job.title}, ${job.company}, ${job.location}, ${job.type}, 
                ${job.experience}, ${job.salaryRange || null}, ${job.description}, 
                ${JSON.stringify(job.requirements || [])}, 
                ${JSON.stringify(job.technologies || [])}, ${job.category}, 
                ${job.remote || false}, ${job.urgent || false}, true)
      `);
    }

    // Migrate candidate stories
    console.log("Migrating candidate stories...");
    for (const story of candidateStoriesData) {
      await db.execute(sql`
        INSERT INTO candidate_stories (name, previous_role, current_role, previous_company, 
                                       current_company, image, story, salary_increase, 
                                       timeframe, technologies, active, featured)
        VALUES (${story.name}, ${story.previousRole}, ${story.currentRole}, 
                ${story.previousCompany}, ${story.currentCompany}, ${story.image || null}, 
                ${story.story}, ${story.salaryIncrease || null}, ${story.timeframe || null}, 
                ${JSON.stringify(story.technologies || [])}, true, false)
      `);
    }

    console.log("Simple data migration completed successfully!");
  } catch (error) {
    console.error("Simple data migration failed:", error);
    throw error;
  }
}

// Run migration if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  simpleMigrateData()
    .then(() => {
      console.log("Migration finished successfully");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Migration failed:", error);
      process.exit(1);
    });
}

export { simpleMigrateData };