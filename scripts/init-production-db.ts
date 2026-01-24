#!/usr/bin/env tsx
/**
 * Production Database Initialization Script
 * Run once after deployment to set up admin user and seed data
 *
 * Usage: npm run init-prod-db
 */

import { initializeProductionDatabase } from "../server/initProduction";

console.log("═══════════════════════════════════════════════════");
console.log("   PRODUCTION DATABASE INITIALIZATION");
console.log("═══════════════════════════════════════════════════\n");

initializeProductionDatabase()
  .then(() => {
    console.log("\n✅ Production database initialized successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Failed to initialize production database:");
    console.error(error);
    process.exit(1);
  });
