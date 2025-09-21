import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users table (admin/staff)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("admin"), // admin, staff
  createdAt: timestamp("created_at").defaultNow(),
});

// Services table
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  features: jsonb("features").$type<string[]>().default("[]"),
  benefits: text("benefits"),
  category: text("category").notNull(),
  duration: text("duration"),
  avgPlacementTime: text("avg_placement_time"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Technology specialties table
export const specialties = pgTable("specialties", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  technologies: jsonb("technologies").$type<string[]>().default("[]"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Company logos table
export const logos = pgTable("logos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  logo: text("logo").notNull(),
  website: text("website"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Testimonials table
export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull(),
  image: text("image"),
  category: text("category").notNull(), // client, candidate
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Case studies table
export const caseStudies = pgTable("case_studies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  client: text("client").notNull(),
  duration: text("duration").notNull(),
  teamSize: integer("team_size").notNull(),
  savings: text("savings"),
  technologies: jsonb("technologies").$type<string[]>().default("[]"),
  metrics: jsonb("metrics").$type<{
    metric1: string;
    metric1Label: string;
    metric2: string;
    metric2Label: string;
    metric3: string;
    metric3Label: string;
  }>(),
  image: text("image"),
  slug: text("slug").notNull().unique(),
  challenges: jsonb("challenges").$type<string[]>().default("[]"),
  solutions: jsonb("solutions").$type<string[]>().default("[]"),
  results: jsonb("results").$type<string[]>().default("[]"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Jobs table
export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  type: text("type").notNull(), // full-time, part-time, contract
  experience: text("experience").notNull(), // entry, mid, senior
  salaryRange: text("salary_range"),
  description: text("description").notNull(),
  requirements: jsonb("requirements").$type<string[]>().default("[]"),
  technologies: jsonb("technologies").$type<string[]>().default("[]"),
  category: text("category").notNull(),
  remote: boolean("remote").default(false),
  urgent: boolean("urgent").default(false),
  active: boolean("active").default(true),
  postedDate: timestamp("posted_date").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Job applications table
export const jobApplications = pgTable("job_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull().references(() => jobs.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  resumeUrl: text("resume_url"),
  coverLetter: text("cover_letter"),
  linkedinUrl: text("linkedin_url"),
  portfolioUrl: text("portfolio_url"),
  yearsExperience: integer("years_experience"),
  currentSalary: text("current_salary"),
  expectedSalary: text("expected_salary"),
  availabilityDate: timestamp("availability_date"),
  status: text("status").notNull().default("submitted"), // submitted, reviewing, interviewing, rejected, hired
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Contact submissions table
export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  jobTitle: text("job_title"),
  inquiryType: text("inquiry_type").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  preferredContact: text("preferred_contact"),
  status: text("status").notNull().default("new"), // new, contacted, qualified, closed
  assignedTo: varchar("assigned_to").references(() => users.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Career Advisory purchases table
export const careerAdvisoryPurchases = pgTable("career_advisory_purchases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  currentRole: text("current_role"),
  targetRole: text("target_role"),
  yearsExperience: integer("years_experience"),
  educationLevel: text("education_level"),
  careerGoals: text("career_goals"),
  timeline: text("timeline"),
  packageType: text("package_type").notNull(), // essential, premium, executive
  paymentType: text("payment_type").notNull(), // full, installment
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  paidAmount: decimal("paid_amount", { precision: 10, scale: 2 }).default("0"),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  stripeCustomerId: text("stripe_customer_id"),
  status: text("status").notNull().default("pending"), // pending, active, completed, cancelled
  assignedAdvisor: varchar("assigned_advisor").references(() => users.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Career Advisory Enrollments table  
export const careerAdvisoryEnrollments = pgTable("career_advisory_enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  planId: text("plan_id").notNull(), // "full", "2x", "3x"
  successFee: text("success_fee").notNull().default("15"),
  resumeId: text("resume_id"),
  stripePaymentIntentId: text("stripe_payment_intent_id").notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  paidAmount: decimal("paid_amount", { precision: 10, scale: 2 }).notNull(),
  paymentType: text("payment_type").notNull(), // "full" or "installment"
  status: text("status").notNull().default("pending"), // "pending", "confirmed", "active", "completed"
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Success fee invoices table
export const successFeeInvoices = pgTable("success_fee_invoices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  careerAdvisoryId: varchar("career_advisory_id").notNull().references(() => careerAdvisoryPurchases.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  jobTitle: text("job_title").notNull(),
  annualSalary: decimal("annual_salary", { precision: 12, scale: 2 }).notNull(),
  successFeeAmount: decimal("success_fee_amount", { precision: 10, scale: 2 }).notNull(),
  startDate: timestamp("start_date").notNull(),
  status: text("status").notNull().default("pending"), // pending, sent, paid, overdue
  stripeInvoiceId: text("stripe_invoice_id"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Candidate stories table
export const candidateStories = pgTable("candidate_stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  previousRole: text("previous_role").notNull(),
  currentRole: text("current_role").notNull(),
  previousCompany: text("previous_company").notNull(),
  currentCompany: text("current_company").notNull(),
  image: text("image"),
  story: text("story").notNull(),
  salaryIncrease: text("salary_increase"),
  timeframe: text("timeframe"),
  technologies: jsonb("technologies").$type<string[]>().default("[]"),
  active: boolean("active").default(true),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Blog posts table
export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImage: text("cover_image"),
  author: varchar("author").notNull().references(() => users.id),
  category: text("category").notNull(),
  tags: jsonb("tags").$type<string[]>().default("[]"),
  status: text("status").notNull().default("draft"), // draft, published, archived
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const jobApplicationsRelations = relations(jobApplications, ({ one }) => ({
  job: one(jobs, {
    fields: [jobApplications.jobId],
    references: [jobs.id],
  }),
}));

export const contactsRelations = relations(contacts, ({ one }) => ({
  assignedUser: one(users, {
    fields: [contacts.assignedTo],
    references: [users.id],
  }),
}));

export const careerAdvisoryPurchasesRelations = relations(careerAdvisoryPurchases, ({ one, many }) => ({
  assignedAdvisor: one(users, {
    fields: [careerAdvisoryPurchases.assignedAdvisor],
    references: [users.id],
  }),
  successFeeInvoices: many(successFeeInvoices),
}));

export const successFeeInvoicesRelations = relations(successFeeInvoices, ({ one }) => ({
  careerAdvisory: one(careerAdvisoryPurchases, {
    fields: [successFeeInvoices.careerAdvisoryId],
    references: [careerAdvisoryPurchases.id],
  }),
}));

export const blogPostsRelations = relations(blogPosts, ({ one }) => ({
  author: one(users, {
    fields: [blogPosts.author],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
});

export const insertSpecialtySchema = createInsertSchema(specialties).omit({
  id: true,
  createdAt: true,
});

export const insertLogoSchema = createInsertSchema(logos).omit({
  id: true,
  createdAt: true,
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export const insertCaseStudySchema = createInsertSchema(caseStudies).omit({
  id: true,
  createdAt: true,
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  postedDate: true,
  createdAt: true,
});

export const insertJobApplicationSchema = createInsertSchema(jobApplications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCareerAdvisoryPurchaseSchema = createInsertSchema(careerAdvisoryPurchases).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCareerAdvisoryEnrollmentSchema = createInsertSchema(careerAdvisoryEnrollments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSuccessFeeInvoiceSchema = createInsertSchema(successFeeInvoices).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCandidateStorySchema = createInsertSchema(candidateStories).omit({
  id: true,
  createdAt: true,
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof services.$inferSelect;

export type InsertSpecialty = z.infer<typeof insertSpecialtySchema>;
export type Specialty = typeof specialties.$inferSelect;

export type InsertLogo = z.infer<typeof insertLogoSchema>;
export type Logo = typeof logos.$inferSelect;

export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;

export type InsertCaseStudy = z.infer<typeof insertCaseStudySchema>;
export type CaseStudy = typeof caseStudies.$inferSelect;

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

export type InsertJobApplication = z.infer<typeof insertJobApplicationSchema>;
export type JobApplication = typeof jobApplications.$inferSelect;

export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;

export type InsertCareerAdvisoryPurchase = z.infer<typeof insertCareerAdvisoryPurchaseSchema>;
export type CareerAdvisoryPurchase = typeof careerAdvisoryPurchases.$inferSelect;

export type InsertCareerAdvisoryEnrollment = z.infer<typeof insertCareerAdvisoryEnrollmentSchema>;
export type CareerAdvisoryEnrollment = typeof careerAdvisoryEnrollments.$inferSelect;

export type InsertSuccessFeeInvoice = z.infer<typeof insertSuccessFeeInvoiceSchema>;
export type SuccessFeeInvoice = typeof successFeeInvoices.$inferSelect;

export type InsertCandidateStory = z.infer<typeof insertCandidateStorySchema>;
export type CandidateStory = typeof candidateStories.$inferSelect;

export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;
