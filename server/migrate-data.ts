import { storage } from "./storage";
import { db } from "./db";

// Import JSON data
import servicesData from "../client/src/data/services.json";
import specialtiesData from "../client/src/data/specialties.json";
import logosData from "../client/src/data/logos.json";
import testimonialsData from "../client/src/data/testimonials.json";
import caseStudiesData from "../client/src/data/caseStudies.json";
import jobsData from "../client/src/data/jobs.json";
import candidateStoriesData from "../client/src/data/candidateStories.json";

async function migrateData() {
  console.log("Starting data migration...");

  try {
    // Migrate services
    console.log("Migrating services...");
    for (const service of servicesData) {
      await storage.createService({
        name: service.name,
        description: service.description,
        icon: service.icon,
        features: service.features,
        benefits: service.benefits,
        category: service.category,
        duration: service.duration || null,
        avgPlacementTime: service.avgPlacementTime || null,
        active: true,
      });
    }

    // Migrate specialties
    console.log("Migrating specialties...");
    for (const specialty of specialtiesData) {
      await storage.createSpecialty({
        name: specialty.name,
        description: specialty.description,
        icon: specialty.icon,
        technologies: specialty.technologies || [],
        active: true,
      });
    }

    // Migrate logos
    console.log("Migrating logos...");
    for (const logo of logosData) {
      await storage.createLogo({
        name: logo.name,
        logo: logo.logo,
        website: logo.website || null,
        active: true,
      });
    }

    // Migrate testimonials
    console.log("Migrating testimonials...");
    for (const testimonial of testimonialsData) {
      await storage.createTestimonial({
        name: testimonial.name,
        title: testimonial.title,
        company: testimonial.company,
        quote: testimonial.quote,
        rating: testimonial.rating,
        image: testimonial.image || null,
        category: testimonial.category,
        active: true,
      });
    }

    // Migrate case studies
    console.log("Migrating case studies...");
    for (const caseStudy of caseStudiesData) {
      await storage.createCaseStudy({
        title: caseStudy.title,
        description: caseStudy.description,
        category: caseStudy.category,
        client: caseStudy.client,
        duration: caseStudy.duration,
        teamSize: caseStudy.teamSize,
        savings: caseStudy.savings || null,
        technologies: caseStudy.technologies || [],
        metrics: caseStudy.metrics || null,
        image: caseStudy.image || null,
        slug: caseStudy.slug,
        challenges: caseStudy.challenges || [],
        solutions: caseStudy.solutions || [],
        results: caseStudy.results || [],
        active: true,
      });
    }

    // Migrate jobs
    console.log("Migrating jobs...");
    for (const job of jobsData) {
      await storage.createJob({
        title: job.title,
        company: job.company,
        location: job.location,
        type: job.type,
        experience: job.experience,
        salaryRange: job.salaryRange || null,
        description: job.description,
        requirements: job.requirements || [],
        technologies: job.technologies || [],
        category: job.category,
        remote: job.remote || false,
        urgent: job.urgent || false,
        active: true,
      });
    }

    // Migrate candidate stories
    console.log("Migrating candidate stories...");
    for (const story of candidateStoriesData) {
      await storage.createCandidateStory({
        name: story.name,
        previousRole: story.previousRole,
        currentRole: story.currentRole,
        previousCompany: story.previousCompany,
        currentCompany: story.currentCompany,
        image: story.image || null,
        story: story.story,
        salaryIncrease: story.salaryIncrease || null,
        timeframe: story.timeframe || null,
        technologies: story.technologies || [],
        active: true,
        featured: false,
      });
    }

    console.log("Data migration completed successfully!");
  } catch (error) {
    console.error("Data migration failed:", error);
    throw error;
  }
}

// Run migration if this file is executed directly
if (require.main === module) {
  migrateData()
    .then(() => {
      console.log("Migration finished successfully");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Migration failed:", error);
      process.exit(1);
    });
}

export { migrateData };