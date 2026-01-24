import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users table (admin/staff)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(), // bcrypt hashed password
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("admin"), // admin, staff
  failedLoginAttempts: integer("failed_login_attempts").default(0),
  lockedUntil: timestamp("locked_until"),
  twoFactorSecret: text("two_factor_secret"), // TOTP secret for Google Authenticator
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin sessions table for secure authentication
export const adminSessions = pgTable("admin_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  token: text("token").notNull().unique(), // cryptographically random session token
  userAgent: text("user_agent"),
  ipAddress: text("ip_address"),
  expiresAt: timestamp("expires_at").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Mobile refresh tokens table for JWT authentication
export const refreshTokens = pgTable("refresh_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  token: text("token").notNull().unique(), // JWT refresh token
  deviceInfo: text("device_info"), // Device information for tracking
  userAgent: text("user_agent"),
  ipAddress: text("ip_address"),
  expiresAt: timestamp("expires_at").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  lastUsed: timestamp("last_used"),
});

// Services table
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  features: jsonb("features").$type<string[]>().default(sql`'[]'::jsonb`),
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
  technologies: jsonb("technologies").$type<string[]>().default(sql`'[]'::jsonb`),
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
  technologies: jsonb("technologies").$type<string[]>().default(sql`'[]'::jsonb`),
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
  challenges: jsonb("challenges").$type<string[]>().default(sql`'[]'::jsonb`),
  solutions: jsonb("solutions").$type<string[]>().default(sql`'[]'::jsonb`),
  results: jsonb("results").$type<string[]>().default(sql`'[]'::jsonb`),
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
  requirements: jsonb("requirements").$type<string[]>().default(sql`'[]'::jsonb`),
  technologies: jsonb("technologies").$type<string[]>().default(sql`'[]'::jsonb`),
  category: text("category").notNull(),
  industry: text("industry"), // e.g., "FinTech", "Healthcare", "Gaming", "E-commerce", "SaaS"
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
  resumeFileName: text("resume_file_name"), // Original filename
  resumeMimeType: text("resume_mime_type"), // MIME type (application/pdf, etc.)
  resumeFileData: text("resume_file_data"), // Base64 encoded file data
  resumeText: text("resume_text"), // Extracted text from resume for AI analysis
  coverLetter: text("cover_letter"),
  linkedinUrl: text("linkedin_url"),
  portfolioUrl: text("portfolio_url"),
  yearsExperience: integer("years_experience"),
  currentSalary: text("current_salary"),
  expectedSalary: text("expected_salary"),
  availabilityDate: timestamp("availability_date"),
  status: text("status").notNull().default("submitted"), // submitted, reviewing, interviewing, rejected, hired
  notes: text("notes"),
  // AI Scoring fields
  aiScore: integer("ai_score"), // Overall score 0-100
  aiScoreBreakdown: jsonb("ai_score_breakdown").$type<{
    technicalSkills: { score: number; maxScore: number; feedback: string };
    experienceLevel: { score: number; maxScore: number; feedback: string };
    requirementsCoverage: { score: number; maxScore: number; feedback: string };
    jobTypeCompatibility: { score: number; maxScore: number; feedback: string };
    industryFit: { score: number; maxScore: number; feedback: string };
  }>(),
  aiInsights: text("ai_insights"), // Detailed AI analysis and recommendations
  aiScoredAt: timestamp("ai_scored_at"), // When the AI scoring was performed
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used (e.g., "v1.2.0")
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
  stripePaymentIntentId: text("stripe_payment_intent_id"), // Nullable - set after payment intent creation
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  paidAmount: decimal("paid_amount", { precision: 10, scale: 2 }).default("0"),
  paymentType: text("payment_type").notNull(), // "full" or "installment"
  status: text("status").notNull().default("pending"), // "pending", "confirmed", "active", "completed", "cancelled", "payment_failed"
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
  technologies: jsonb("technologies").$type<string[]>().default(sql`'[]'::jsonb`),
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
  tags: jsonb("tags").$type<string[]>().default(sql`'[]'::jsonb`),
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

export const insertAdminSessionSchema = createInsertSchema(adminSessions).omit({
  id: true,
  createdAt: true,
});

export const insertRefreshTokenSchema = createInsertSchema(refreshTokens).omit({
  id: true,
  createdAt: true,
  lastUsed: true,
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

// AI Career OS Platform Tables

// AI Career OS profiles table (public users)
export const profiles = pgTable("profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  timezone: text("timezone").default("UTC"),
  plan: text("plan").notNull().default("free"), // free, plus, premium
  credits: integer("credits").default(0),
  emailVerified: boolean("email_verified").default(false),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Magic link auth tokens
export const authTokens = pgTable("auth_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  hashedToken: text("hashed_token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  used: boolean("used").default(false),
  usedAt: timestamp("used_at"),
  userAgent: text("user_agent"),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

// User sessions
export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  hashedToken: text("hashed_token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  userAgent: text("user_agent"),
  ipAddress: text("ip_address"),
  lastActive: timestamp("last_active").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Resume uploads and parsed content
export const resumes = pgTable("resumes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").references(() => profiles.id),
  name: text("name").notNull(),
  fileName: text("file_name").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  extractedText: text("extracted_text"),
  sections: jsonb("sections").$type<{
    contact?: string;
    summary?: string;
    experience?: string;
    education?: string;
    skills?: string;
    [key: string]: string | undefined;
  }>(),
  skills: jsonb("skills").$type<string[]>().default(sql`'[]'::jsonb`),
  metadata: jsonb("metadata").$type<{
    wordCount?: number;
    pageCount?: number;
    hasImages?: boolean;
    hasTables?: boolean;
    fontWarnings?: string[];
    [key: string]: any;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ATS scans and reports
export const atsScans = pgTable("ats_scans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").references(() => profiles.id),
  resumeId: varchar("resume_id").notNull().references(() => resumes.id),
  jobDescription: text("job_description"),
  atsScore: integer("ats_score").notNull(), // 0-100
  fitScore: integer("fit_score"), // 0-100, null if no JD provided
  issues: jsonb("issues").$type<Array<{
    type: string;
    severity: 'low' | 'medium' | 'high';
    title: string;
    description: string;
    suggestion: string;
  }>>().default(sql`'[]'::jsonb`),
  keywordMatches: jsonb("keyword_matches").$type<{
    matched: string[];
    missing: string[];
    density: number;
  }>(),
  reportUrl: text("report_url"),
  emailCaptured: boolean("email_captured").default(false),
  shareableSlug: text("shareable_slug").unique(),
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used
  createdAt: timestamp("created_at").defaultNow(),
});

// CareerCatalyst AI scans with payment verification and enhanced content
export const optimizerScans = pgTable("optimizer_scans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`), // This is the 'rid'
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  fileSize: integer("file_size").notNull(),
  originalFileData: text("original_file_data"), // Store original file as base64 encoded string
  extractedText: text("extracted_text"), // Store parsed resume content for enhanced generation
  enhancedText: text("enhanced_text"), // Store AI-enhanced resume content (protected)
  projectedScore: integer("projected_score"), // AI-generated score (0-100)
  paymentVerified: boolean("payment_verified").default(false), // Track payment status
  paymentIntentId: text("payment_intent_id"), // Stripe payment intent ID for verification
  // Contact extraction fields from original resume
  candidateName: text("candidate_name"), // Full name extracted from resume
  candidatePhone: text("candidate_phone"), // Normalized phone number (E.164 format)
  candidateCountryCode: text("candidate_country_code"), // Country code derived from resume location (e.g., +1, +91, +44)
  candidateLocation: text("candidate_location"), // Country/region detected from resume
  candidateEmails: jsonb("candidate_emails").$type<string[]>().default(sql`'[]'::jsonb`), // Array of email addresses
  candidateLinkedinUrl: text("candidate_linkedin_url"), // Canonical LinkedIn profile URL
  candidateJobTitle: text("candidate_job_title"), // Current or target job title from resume
  originalResumeFile: text("original_resume_file"), // Reference to original uploaded file
  // Career recommendations and structured analysis
  careerRecommendations: jsonb("career_recommendations").$type<{
    primaryCareerPath: string;
    alternativeCareerPaths: string[];
    strengthsAnalysis: {
      category: string;
      items: string[];
      score: number;
    }[];
    weaknessesAnalysis: {
      category: string;
      items: string[];
      priority: 'high' | 'medium' | 'low';
    }[];
    skillGapAnalysis: {
      missingSkills: string[];
      suggestedLearning: string[];
      timeToAcquire: string;
    };
    salaryProjection: {
      currentRole: string;
      projectedRange: string;
      factors: string[];
    };
    actionPlan: {
      immediate: string[];
      shortTerm: string[];
      longTerm: string[];
    };
  }>(),
  // Detailed scoring breakdown
  scoringBreakdown: jsonb("scoring_breakdown").$type<{
    impact: { score: number; feedback: string[]; };
    brevity: { score: number; feedback: string[]; };
    style: { score: number; feedback: string[]; };
    skills: { score: number; feedback: string[]; };
    overall: { score: number; confidence: number; };
  }>(),
  // Background extraction status tracking
  extractionStatus: text("extraction_status").default("pending"), // pending, processing, completed, failed
  extractionError: text("extraction_error"), // Error message if extraction fails
  extractionStartedAt: timestamp("extraction_started_at"), // When extraction began
  extractionCompletedAt: timestamp("extraction_completed_at"), // When extraction finished
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// AI-generated documents (resumes, cover letters)
export const aiDocuments = pgTable("ai_documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  type: text("type").notNull(), // resume, cover_letter
  name: text("name").notNull(),
  originalResumeId: varchar("original_resume_id").references(() => resumes.id),
  jobDescription: text("job_description"),
  content: jsonb("content").$type<{
    sections: { [key: string]: string };
    bullets: string[];
    variants?: string[];
  }>(),
  exports: jsonb("exports").$type<{
    pdf?: string;
    docx?: string;
    ats?: string;
  }>(),
  version: integer("version").default(1),
  parentId: varchar("parent_id"),
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// LinkedIn optimizations
export const linkedinOptimizations = pgTable("linkedin_optimizations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  originalContent: jsonb("original_content").$type<{
    headline?: string;
    about?: string;
    experience?: Array<{ title: string; company: string; description: string }>;
  }>(),
  optimizedContent: jsonb("optimized_content").$type<{
    headline?: string[];
    about?: string;
    experience?: Array<{ title: string; company: string; description: string }>;
    keywords?: { primary: string[]; secondary: string[] };
  }>(),
  contentPlanner: jsonb("content_planner").$type<Array<{
    day: number;
    type: 'post' | 'article' | 'story';
    hook: string;
    content: string;
    cta: string;
  }>>().default(sql`'[]'::jsonb`),
  version: integer("version").default(1),
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Interview sessions
export const interviewSessions = pgTable("interview_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  role: text("role").notNull(),
  seniority: text("seniority").notNull(), // entry, mid, senior
  questions: jsonb("questions").$type<Array<{
    id: string;
    question: string;
    type: 'technical' | 'behavioral' | 'situational';
    difficulty: 'easy' | 'medium' | 'hard';
  }>>().default(sql`'[]'::jsonb`),
  answers: jsonb("answers").$type<Array<{
    questionId: string;
    answer: string;
    feedback: string;
    score: number; // 1-5
    rubric: { [criterion: string]: number };
  }>>().default(sql`'[]'::jsonb`),
  overallScore: integer("overall_score"), // 1-5
  feedback: text("feedback"),
  status: text("status").notNull().default("started"), // started, completed, abandoned
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Skill assessments
export const skillAssessments = pgTable("skill_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  resumeId: varchar("resume_id").references(() => resumes.id),
  jobDescription: text("job_description"),
  currentSkills: jsonb("current_skills").$type<Array<{
    skill: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    experience: string;
  }>>().default(sql`'[]'::jsonb`),
  requiredSkills: jsonb("required_skills").$type<Array<{
    skill: string;
    importance: 'nice-to-have' | 'preferred' | 'required';
    gap: 'none' | 'minor' | 'major';
  }>>().default(sql`'[]'::jsonb`),
  recommendations: jsonb("recommendations").$type<Array<{
    skill: string;
    priority: 'low' | 'medium' | 'high';
    timeToLearn: string;
    impact: string;
    resources: string[];
  }>>().default(sql`'[]'::jsonb`),
  careerPaths: jsonb("career_paths").$type<Array<{
    title: string;
    match: number; // 0-100
    reasoning: string;
    nextSteps: string[];
  }>>().default(sql`'[]'::jsonb`),
  aiInputHash: text("ai_input_hash"), // SHA-256 hash of input for idempotency
  aiPromptVersion: text("ai_prompt_version"), // Version of AI prompt used
  createdAt: timestamp("created_at").defaultNow(),
});

// Subscriptions and billing
export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  stripeCustomerId: text("stripe_customer_id").notNull(),
  stripeSubscriptionId: text("stripe_subscription_id"),
  stripePriceId: text("stripe_price_id"),
  plan: text("plan").notNull(), // plus, premium
  status: text("status").notNull(), // active, canceled, past_due, incomplete
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Usage tracking
export const usageLog = pgTable("usage_log", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id),
  action: text("action").notNull(), // ats_scan, resume_generate, cover_letter, linkedin_optimize, interview
  creditsUsed: integer("credits_used").default(1),
  metadata: jsonb("metadata").$type<{ [key: string]: any }>(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertAdminSession = z.infer<typeof insertAdminSessionSchema>;
export type AdminSession = typeof adminSessions.$inferSelect;

export type InsertRefreshToken = z.infer<typeof insertRefreshTokenSchema>;
export type RefreshToken = typeof refreshTokens.$inferSelect;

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


// AI Career OS Relations
export const profilesRelations = relations(profiles, ({ many }) => ({
  sessions: many(sessions),
  resumes: many(resumes),
  atsScans: many(atsScans),
  aiDocuments: many(aiDocuments),
  linkedinOptimizations: many(linkedinOptimizations),
  interviewSessions: many(interviewSessions),
  skillAssessments: many(skillAssessments),
  subscriptions: many(subscriptions),
  usageLog: many(usageLog),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  profile: one(profiles, {
    fields: [sessions.profileId],
    references: [profiles.id],
  }),
}));

export const resumesRelations = relations(resumes, ({ one, many }) => ({
  profile: one(profiles, {
    fields: [resumes.profileId],
    references: [profiles.id],
  }),
  atsScans: many(atsScans),
  aiDocuments: many(aiDocuments),
  skillAssessments: many(skillAssessments),
}));

export const atsScanRelations = relations(atsScans, ({ one }) => ({
  profile: one(profiles, {
    fields: [atsScans.profileId],
    references: [profiles.id],
  }),
  resume: one(resumes, {
    fields: [atsScans.resumeId],
    references: [resumes.id],
  }),
}));

export const aiDocumentsRelations = relations(aiDocuments, ({ one }) => ({
  profile: one(profiles, {
    fields: [aiDocuments.profileId],
    references: [profiles.id],
  }),
  originalResume: one(resumes, {
    fields: [aiDocuments.originalResumeId],
    references: [resumes.id],
  }),
}));

export const linkedinOptimizationsRelations = relations(linkedinOptimizations, ({ one }) => ({
  profile: one(profiles, {
    fields: [linkedinOptimizations.profileId],
    references: [profiles.id],
  }),
}));

export const interviewSessionsRelations = relations(interviewSessions, ({ one }) => ({
  profile: one(profiles, {
    fields: [interviewSessions.profileId],
    references: [profiles.id],
  }),
}));

export const skillAssessmentsRelations = relations(skillAssessments, ({ one }) => ({
  profile: one(profiles, {
    fields: [skillAssessments.profileId],
    references: [profiles.id],
  }),
  resume: one(resumes, {
    fields: [skillAssessments.resumeId],
    references: [resumes.id],
  }),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  profile: one(profiles, {
    fields: [subscriptions.profileId],
    references: [profiles.id],
  }),
}));

export const usageLogRelations = relations(usageLog, ({ one }) => ({
  profile: one(profiles, {
    fields: [usageLog.profileId],
    references: [profiles.id],
  }),
}));

// AI Career OS Insert Schemas
export const insertProfileSchema = createInsertSchema(profiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAuthTokenSchema = createInsertSchema(authTokens).omit({
  id: true,
  createdAt: true,
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
  createdAt: true,
});

export const insertResumeSchema = createInsertSchema(resumes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).partial({
  profileId: true,
});

export const insertAtsScanSchema = createInsertSchema(atsScans).omit({
  id: true,
  createdAt: true,
}).partial({
  profileId: true,
});

export const insertAiDocumentSchema = createInsertSchema(aiDocuments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLinkedinOptimizationSchema = createInsertSchema(linkedinOptimizations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertInterviewSessionSchema = createInsertSchema(interviewSessions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSkillAssessmentSchema = createInsertSchema(skillAssessments).omit({
  id: true,
  createdAt: true,
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUsageLogSchema = createInsertSchema(usageLog).omit({
  id: true,
  createdAt: true,
});

export const insertOptimizerScanSchema = createInsertSchema(optimizerScans).omit({
  id: true,
  createdAt: true,
});

// Activity Logs table - Comprehensive admin activity tracking
export const activityLogs = pgTable("activity_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  entityType: text("entity_type").notNull(), // 'contact', 'enrollment', 'job', 'optimizer_scan', 'job_application', 'user'
  entityId: varchar("entity_id").notNull(),
  action: text("action").notNull(), // 'created', 'updated', 'status_changed', 'downloaded', 'viewed', 'deleted'
  actor: text("actor"), // admin username or 'system'
  metadata: jsonb("metadata").$type<{
    oldValue?: any;
    newValue?: any;
    userAgent?: string;
    ipAddress?: string;
    details?: string;
  }>().default(sql`'{}'::jsonb`),
  description: text("description"), // Human readable description
  createdAt: timestamp("created_at").defaultNow(),
});

// Create the activity logs insert schema
export const insertActivityLogSchema = createInsertSchema(activityLogs);

// AI Career OS Types
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Profile = typeof profiles.$inferSelect;

export type InsertAuthToken = z.infer<typeof insertAuthTokenSchema>;
export type AuthToken = typeof authTokens.$inferSelect;

export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessions.$inferSelect;

export type InsertResume = z.infer<typeof insertResumeSchema>;
export type Resume = typeof resumes.$inferSelect;

export type InsertAtsScan = z.infer<typeof insertAtsScanSchema>;
export type AtsScan = typeof atsScans.$inferSelect;

export type InsertAiDocument = z.infer<typeof insertAiDocumentSchema>;
export type AiDocument = typeof aiDocuments.$inferSelect;

export type InsertLinkedinOptimization = z.infer<typeof insertLinkedinOptimizationSchema>;
export type LinkedinOptimization = typeof linkedinOptimizations.$inferSelect;

export type InsertInterviewSession = z.infer<typeof insertInterviewSessionSchema>;
export type InterviewSession = typeof interviewSessions.$inferSelect;

export type InsertSkillAssessment = z.infer<typeof insertSkillAssessmentSchema>;
export type SkillAssessment = typeof skillAssessments.$inferSelect;

export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;

export type InsertUsageLog = z.infer<typeof insertUsageLogSchema>;
export type UsageLog = typeof usageLog.$inferSelect;

export type InsertOptimizerScan = z.infer<typeof insertOptimizerScanSchema>;
export type OptimizerScan = typeof optimizerScans.$inferSelect;

export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;
export type ActivityLog = typeof activityLogs.$inferSelect;
