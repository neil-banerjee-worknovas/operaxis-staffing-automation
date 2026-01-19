import { 
  users, services, specialties, logos, testimonials, caseStudies, jobs, 
  jobApplications, contacts, careerAdvisoryPurchases, careerAdvisoryEnrollments, successFeeInvoices, 
  candidateStories, blogPosts,
  // AI Career OS Tables
  profiles, authTokens, sessions, resumes, atsScans, aiDocuments, linkedinOptimizations,
  interviewSessions, skillAssessments, subscriptions, usageLog, optimizerScans, activityLogs, adminSessions, refreshTokens,
  type User, type InsertUser, type AdminSession, type InsertAdminSession, type RefreshToken, type InsertRefreshToken, type Service, type InsertService,
  type Specialty, type InsertSpecialty, type Logo, type InsertLogo,
  type Testimonial, type InsertTestimonial, type CaseStudy, type InsertCaseStudy,
  type Job, type InsertJob, type JobApplication, type InsertJobApplication,
  type Contact, type InsertContact, type CareerAdvisoryPurchase, type InsertCareerAdvisoryPurchase,
  type CareerAdvisoryEnrollment, type InsertCareerAdvisoryEnrollment,
  type SuccessFeeInvoice, type InsertSuccessFeeInvoice, type CandidateStory, type InsertCandidateStory,
  type BlogPost, type InsertBlogPost,
  // AI Career OS Types
  type Profile, type InsertProfile, type AuthToken, type InsertAuthToken,
  type Session, type InsertSession, type Resume, type InsertResume,
  type AtsScan, type InsertAtsScan, type AiDocument, type InsertAiDocument,
  type LinkedinOptimization, type InsertLinkedinOptimization,
  type InterviewSession, type InsertInterviewSession, type SkillAssessment, type InsertSkillAssessment,
  type Subscription, type InsertSubscription, type UsageLog, type InsertUsageLog,
  type OptimizerScan, type InsertOptimizerScan, type ActivityLog, type InsertActivityLog
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like, or, sql, isNotNull, isNull } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserById(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPassword(userId: string, hashedPassword: string): Promise<void>;
  updateUserTwoFactor(userId: string, secret: string | null, enabled: boolean): Promise<void>;
  updateUser(userId: string, updates: Partial<Omit<User, 'id' | 'createdAt' | 'password'>>): Promise<User | undefined>;
  
  // Service methods
  getServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  
  // Specialty methods
  getSpecialties(): Promise<Specialty[]>;
  createSpecialty(specialty: InsertSpecialty): Promise<Specialty>;
  
  // Logo methods
  getLogos(): Promise<Logo[]>;
  createLogo(logo: InsertLogo): Promise<Logo>;
  
  // Testimonial methods
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // Case study methods
  getCaseStudies(): Promise<CaseStudy[]>;
  createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy>;
  
  // Job methods
  getJobs(filters?: { category?: string; type?: string; experience?: string; remote?: boolean }): Promise<Job[]>;
  getJobById(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: Partial<InsertJob>): Promise<Job | undefined>;
  
  // Job application methods
  getJobApplications(jobId?: string): Promise<JobApplication[]>;
  getJobApplicationById(id: string): Promise<JobApplication | undefined>;
  createJobApplication(application: InsertJobApplication): Promise<JobApplication>;
  updateJobApplication(id: string, updates: Partial<JobApplication>): Promise<JobApplication | undefined>;
  updateJobApplicationStatus(id: string, status: string): Promise<JobApplication | undefined>;
  updateJobApplicationScore(id: string, score: number, breakdown: any, insights: string): Promise<JobApplication | undefined>;
  
  // Contact methods
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  updateContactStatus(id: string, status: string): Promise<Contact | undefined>;
  
  // Career advisory methods
  getCareerAdvisoryPurchases(): Promise<CareerAdvisoryPurchase[]>;
  createCareerAdvisoryPurchase(purchase: InsertCareerAdvisoryPurchase): Promise<CareerAdvisoryPurchase>;
  updateCareerAdvisoryPurchase(id: string, purchase: Partial<InsertCareerAdvisoryPurchase>): Promise<CareerAdvisoryPurchase | undefined>;
  
  // Career advisory enrollment methods
  getCareerAdvisoryEnrollments(): Promise<CareerAdvisoryEnrollment[]>;
  createCareerAdvisoryEnrollment(enrollment: InsertCareerAdvisoryEnrollment): Promise<CareerAdvisoryEnrollment>;
  updateCareerAdvisoryEnrollment(id: string, enrollment: Partial<InsertCareerAdvisoryEnrollment>): Promise<CareerAdvisoryEnrollment | undefined>;
  
  // Success fee invoice methods
  getSuccessFeeInvoices(): Promise<SuccessFeeInvoice[]>;
  createSuccessFeeInvoice(invoice: InsertSuccessFeeInvoice): Promise<SuccessFeeInvoice>;
  
  // Candidate story methods
  getCandidateStories(): Promise<CandidateStory[]>;
  createCandidateStory(story: InsertCandidateStory): Promise<CandidateStory>;
  
  // Blog post methods
  getBlogPosts(status?: string): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;

  // AI Career OS Profile methods
  getProfile(id: string): Promise<Profile | undefined>;
  getProfileByEmail(email: string): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  updateProfile(id: string, profile: Partial<InsertProfile>): Promise<Profile | undefined>;

  // AI Career OS Auth Token methods
  createAuthToken(token: InsertAuthToken): Promise<AuthToken>;
  getAuthTokenByHash(hashedToken: string): Promise<AuthToken | undefined>;
  markAuthTokenUsed(id: string): Promise<AuthToken | undefined>;
  cleanupExpiredAuthTokens(): Promise<void>;

  // AI Career OS Session methods
  createSession(session: InsertSession): Promise<Session>;
  getSessionByHash(hashedToken: string): Promise<Session | undefined>;
  updateSessionActivity(id: string): Promise<Session | undefined>;
  deleteSession(id: string): Promise<void>;
  cleanupExpiredSessions(): Promise<void>;

  // AI Career OS Resume methods
  createResume(resume: InsertResume): Promise<Resume>;
  getResume(id: string): Promise<Resume | undefined>;
  getResumesByProfile(profileId: string): Promise<Resume[]>;
  updateResume(id: string, resume: Partial<InsertResume>): Promise<Resume | undefined>;

  // AI Career OS ATS Scan methods
  createAtsScan(scan: InsertAtsScan): Promise<AtsScan>;
  getAtsScan(id: string): Promise<AtsScan | undefined>;
  getAtsScansByProfile(profileId: string): Promise<AtsScan[]>;
  getAtsScanBySlug(slug: string): Promise<AtsScan | undefined>;
  
  // AI Career Optimizer Scan methods
  createOptimizerScan(scan: InsertOptimizerScan): Promise<OptimizerScan>;
  getOptimizerScan(id: string): Promise<OptimizerScan | undefined>;
  updateOptimizerScan(id: string, updates: Partial<OptimizerScan>): Promise<OptimizerScan | undefined>;
  getAllOptimizerScans(options?: { limit?: number; offset?: number }): Promise<OptimizerScan[]>;
  updateContactExtraction(id: string, contactData: {
    candidateName?: string | null;
    candidatePhone?: string | null;
    candidateCountryCode?: string | null;
    candidateLocation?: string | null;
    candidateEmails?: string[];
    candidateLinkedinUrl?: string | null;
    candidateJobTitle?: string | null;
    originalResumeFile?: string | null;
  }): Promise<OptimizerScan | undefined>;
  
  // Background extraction methods
  updateExtractionStatus(id: string, status: 'pending' | 'processing' | 'completed' | 'failed', error?: string): Promise<OptimizerScan | undefined>;
  getScansForExtraction(limit?: number): Promise<OptimizerScan[]>;
  getStuckExtractions(timeoutMinutes?: number): Promise<OptimizerScan[]>;
  markExtractionStarted(id: string): Promise<OptimizerScan | undefined>;
  markExtractionCompleted(id: string, contactData: {
    candidateName?: string | null;
    candidatePhone?: string | null;
    candidateCountryCode?: string | null;
    candidateLocation?: string | null;
    candidateEmails?: string[];
    candidateLinkedinUrl?: string | null;
    candidateJobTitle?: string | null;
    originalResumeFile?: string | null;
  }): Promise<OptimizerScan | undefined>;
  
  // Payment verification methods for enhanced resumes
  storeEnhancedResume(rid: string, enhancedText: string, projectedScore: number): Promise<void>;
  verifyPaymentForDownload(rid: string): Promise<boolean>;
  markPaymentVerified(rid: string, paymentIntentId: string): Promise<boolean>;
  
  // Activity tracking methods
  createActivityLog(activity: InsertActivityLog): Promise<ActivityLog>;
  getActivityLogs(filters?: { 
    entityType?: string; 
    entityId?: string;
    action?: string;
    actor?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
  }): Promise<ActivityLog[]>;
  
  // Enhanced resume download methods
  getResumeFileData(resumeId: string): Promise<{ fileName: string; fileData: Buffer; mimeType: string } | undefined>;
  
  // Original file handling for optimizer scans
  storeOriginalFile(scanId: string, fileData: Buffer): Promise<boolean>;
  getOriginalFileData(scanId: string): Promise<{ fileName: string; fileData: Buffer; mimeType: string } | undefined>;
  
  // Admin session management methods
  createAdminSession(session: InsertAdminSession): Promise<AdminSession>;
  getAdminSessionByToken(token: string): Promise<AdminSession | undefined>;
  updateAdminSession(id: string, updates: Partial<AdminSession>): Promise<AdminSession | undefined>;
  deleteAdminSession(id: string): Promise<boolean>;
  cleanupExpiredAdminSessions(): Promise<number>;
  updateUserFailedLogins(userId: string, attempts: number, lockedUntil?: Date): Promise<void>;

  // Mobile refresh token methods
  createRefreshToken(token: InsertRefreshToken): Promise<RefreshToken>;
  getRefreshTokenByToken(token: string): Promise<RefreshToken | undefined>;
  updateRefreshTokenLastUsed(id: string): Promise<RefreshToken | undefined>;
  deleteRefreshToken(id: string): Promise<boolean>;
  deleteAllUserRefreshTokens(userId: string): Promise<number>;
  cleanupExpiredRefreshTokens(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    // Allow login with either username or email
    const [user] = await db.select().from(users).where(
      or(eq(users.username, username), eq(users.email, username))
    );
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async updateUserPassword(userId: string, hashedPassword: string): Promise<void> {
    await db
      .update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, userId));
  }

  async updateUserTwoFactor(userId: string, secret: string | null, enabled: boolean): Promise<void> {
    await db
      .update(users)
      .set({ 
        twoFactorSecret: secret,
        twoFactorEnabled: enabled 
      })
      .where(eq(users.id, userId));
  }

  async updateUser(userId: string, updates: Partial<Omit<User, 'id' | 'createdAt' | 'password'>>): Promise<User | undefined> {
    const [updated] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, userId))
      .returning();
    return updated;
  }

  // Service methods
  async getServices(): Promise<Service[]> {
    return await db.select().from(services).where(eq(services.active, true)).orderBy(desc(services.createdAt));
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(insertService).returning();
    return service;
  }

  // Specialty methods
  async getSpecialties(): Promise<Specialty[]> {
    return await db.select().from(specialties).where(eq(specialties.active, true)).orderBy(desc(specialties.createdAt));
  }

  async createSpecialty(insertSpecialty: InsertSpecialty): Promise<Specialty> {
    const [specialty] = await db.insert(specialties).values(insertSpecialty).returning();
    return specialty;
  }

  // Logo methods
  async getLogos(): Promise<Logo[]> {
    return await db.select().from(logos).where(eq(logos.active, true)).orderBy(desc(logos.createdAt));
  }

  async createLogo(insertLogo: InsertLogo): Promise<Logo> {
    const [logo] = await db.insert(logos).values(insertLogo).returning();
    return logo;
  }

  // Testimonial methods
  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials).where(eq(testimonials.active, true)).orderBy(desc(testimonials.createdAt));
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const [testimonial] = await db.insert(testimonials).values(insertTestimonial).returning();
    return testimonial;
  }

  // Case study methods
  async getCaseStudies(): Promise<CaseStudy[]> {
    return await db.select().from(caseStudies).where(eq(caseStudies.active, true)).orderBy(desc(caseStudies.createdAt));
  }

  async createCaseStudy(insertCaseStudy: InsertCaseStudy): Promise<CaseStudy> {
    const [caseStudy] = await db.insert(caseStudies).values(insertCaseStudy).returning();
    return caseStudy;
  }

  // Job methods
  async getJobs(filters?: { category?: string; type?: string; experience?: string; remote?: boolean }): Promise<Job[]> {
    let query = db.select().from(jobs).where(eq(jobs.active, true));
    
    if (filters) {
      const conditions = [eq(jobs.active, true)];
      
      if (filters.category) {
        conditions.push(eq(jobs.category, filters.category));
      }
      if (filters.type) {
        conditions.push(eq(jobs.type, filters.type));
      }
      if (filters.experience) {
        conditions.push(eq(jobs.experience, filters.experience));
      }
      if (filters.remote !== undefined) {
        conditions.push(eq(jobs.remote, filters.remote));
      }
      
      query = db.select().from(jobs).where(and(...conditions));
    }
    
    return await query.orderBy(desc(jobs.postedDate));
  }

  async getJobById(id: string): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(and(eq(jobs.id, id), eq(jobs.active, true)));
    return job || undefined;
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const [job] = await db.insert(jobs).values(insertJob).returning();
    return job;
  }

  async updateJob(id: string, updateJob: Partial<InsertJob>): Promise<Job | undefined> {
    const [job] = await db.update(jobs).set(updateJob).where(eq(jobs.id, id)).returning();
    return job || undefined;
  }

  // Job application methods
  async getJobApplications(jobId?: string): Promise<JobApplication[]> {
    let query = db.select().from(jobApplications);
    
    if (jobId) {
      query = query.where(eq(jobApplications.jobId, jobId));
    }
    
    return await query.orderBy(desc(jobApplications.createdAt));
  }

  async createJobApplication(insertApplication: InsertJobApplication): Promise<JobApplication> {
    const [application] = await db.insert(jobApplications).values(insertApplication).returning();
    return application;
  }

  async getJobApplicationById(id: string): Promise<JobApplication | undefined> {
    const [application] = await db.select()
      .from(jobApplications)
      .where(eq(jobApplications.id, id))
      .limit(1);
    return application || undefined;
  }

  async updateJobApplication(id: string, updates: Partial<JobApplication>): Promise<JobApplication | undefined> {
    const [application] = await db.update(jobApplications)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(jobApplications.id, id))
      .returning();
    return application || undefined;
  }

  async updateJobApplicationStatus(id: string, status: string): Promise<JobApplication | undefined> {
    const [application] = await db.update(jobApplications)
      .set({ status, updatedAt: sql`now()` })
      .where(eq(jobApplications.id, id))
      .returning();
    return application || undefined;
  }

  async updateJobApplicationScore(id: string, score: number, breakdown: any, insights: string): Promise<JobApplication | undefined> {
    const [application] = await db.update(jobApplications)
      .set({ 
        aiScore: score,
        aiScoreBreakdown: breakdown,
        aiInsights: insights,
        aiScoredAt: sql`now()`,
        updatedAt: sql`now()` 
      })
      .where(eq(jobApplications.id, id))
      .returning();
    return application || undefined;
  }

  // Contact methods
  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db.insert(contacts).values(insertContact).returning();
    return contact;
  }

  async updateContactStatus(id: string, status: string): Promise<Contact | undefined> {
    const [contact] = await db.update(contacts)
      .set({ status, updatedAt: sql`now()` })
      .where(eq(contacts.id, id))
      .returning();
    return contact || undefined;
  }

  // Career advisory methods
  async getCareerAdvisoryPurchases(): Promise<CareerAdvisoryPurchase[]> {
    return await db.select().from(careerAdvisoryPurchases).orderBy(desc(careerAdvisoryPurchases.createdAt));
  }

  async createCareerAdvisoryPurchase(insertPurchase: InsertCareerAdvisoryPurchase): Promise<CareerAdvisoryPurchase> {
    const [purchase] = await db.insert(careerAdvisoryPurchases).values(insertPurchase).returning();
    return purchase;
  }

  async updateCareerAdvisoryPurchase(id: string, updatePurchase: Partial<InsertCareerAdvisoryPurchase>): Promise<CareerAdvisoryPurchase | undefined> {
    const [purchase] = await db.update(careerAdvisoryPurchases)
      .set({ ...updatePurchase, updatedAt: sql`now()` })
      .where(eq(careerAdvisoryPurchases.id, id))
      .returning();
    return purchase || undefined;
  }

  // Career advisory enrollment methods
  async getCareerAdvisoryEnrollments(): Promise<CareerAdvisoryEnrollment[]> {
    return await db.select().from(careerAdvisoryEnrollments).orderBy(desc(careerAdvisoryEnrollments.createdAt));
  }

  async createCareerAdvisoryEnrollment(insertEnrollment: InsertCareerAdvisoryEnrollment): Promise<CareerAdvisoryEnrollment> {
    const [enrollment] = await db.insert(careerAdvisoryEnrollments).values(insertEnrollment).returning();
    return enrollment;
  }

  async updateCareerAdvisoryEnrollment(id: string, updateEnrollment: Partial<InsertCareerAdvisoryEnrollment>): Promise<CareerAdvisoryEnrollment | undefined> {
    const [enrollment] = await db.update(careerAdvisoryEnrollments)
      .set({ ...updateEnrollment, updatedAt: sql`now()` })
      .where(eq(careerAdvisoryEnrollments.id, id))
      .returning();
    return enrollment || undefined;
  }

  // Success fee invoice methods
  async getSuccessFeeInvoices(): Promise<SuccessFeeInvoice[]> {
    return await db.select().from(successFeeInvoices).orderBy(desc(successFeeInvoices.createdAt));
  }

  async createSuccessFeeInvoice(insertInvoice: InsertSuccessFeeInvoice): Promise<SuccessFeeInvoice> {
    const [invoice] = await db.insert(successFeeInvoices).values(insertInvoice).returning();
    return invoice;
  }

  // Candidate story methods
  async getCandidateStories(): Promise<CandidateStory[]> {
    return await db.select().from(candidateStories).where(eq(candidateStories.active, true)).orderBy(desc(candidateStories.createdAt));
  }

  async createCandidateStory(insertStory: InsertCandidateStory): Promise<CandidateStory> {
    const [story] = await db.insert(candidateStories).values(insertStory).returning();
    return story;
  }

  // Blog post methods
  async getBlogPosts(status?: string): Promise<BlogPost[]> {
    let query = db.select().from(blogPosts);
    
    if (status) {
      query = query.where(eq(blogPosts.status, status));
    }
    
    return await query.orderBy(desc(blogPosts.createdAt));
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const [post] = await db.insert(blogPosts).values(insertPost).returning();
    return post;
  }

  // AI Career OS Profile methods
  async getProfile(id: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.id, id));
    return profile || undefined;
  }

  async getProfileByEmail(email: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.email, email));
    return profile || undefined;
  }

  async createProfile(insertProfile: InsertProfile): Promise<Profile> {
    const [profile] = await db.insert(profiles).values(insertProfile).returning();
    return profile;
  }

  async updateProfile(id: string, updateProfile: Partial<InsertProfile>): Promise<Profile | undefined> {
    const [profile] = await db.update(profiles)
      .set({ ...updateProfile, updatedAt: sql`now()` })
      .where(eq(profiles.id, id))
      .returning();
    return profile || undefined;
  }

  // AI Career OS Auth Token methods
  async createAuthToken(insertToken: InsertAuthToken): Promise<AuthToken> {
    const [token] = await db.insert(authTokens).values(insertToken).returning();
    return token;
  }

  async getAuthTokenByHash(hashedToken: string): Promise<AuthToken | undefined> {
    const [token] = await db.select().from(authTokens)
      .where(and(
        eq(authTokens.hashedToken, hashedToken),
        eq(authTokens.used, false),
        sql`${authTokens.expiresAt} > now()`
      ));
    return token || undefined;
  }

  async markAuthTokenUsed(id: string): Promise<AuthToken | undefined> {
    const [token] = await db.update(authTokens)
      .set({ used: true, usedAt: sql`now()` })
      .where(eq(authTokens.id, id))
      .returning();
    return token || undefined;
  }

  async cleanupExpiredAuthTokens(): Promise<void> {
    await db.delete(authTokens).where(sql`${authTokens.expiresAt} < now()`);
  }

  // AI Career OS Session methods
  async createSession(insertSession: InsertSession): Promise<Session> {
    const [session] = await db.insert(sessions).values(insertSession).returning();
    return session;
  }

  async getSessionByHash(hashedToken: string): Promise<Session | undefined> {
    const [session] = await db.select().from(sessions)
      .where(and(
        eq(sessions.hashedToken, hashedToken),
        sql`${sessions.expiresAt} > now()`
      ));
    return session || undefined;
  }

  async updateSessionActivity(id: string): Promise<Session | undefined> {
    const [session] = await db.update(sessions)
      .set({ lastActive: sql`now()` })
      .where(eq(sessions.id, id))
      .returning();
    return session || undefined;
  }

  async deleteSession(id: string): Promise<void> {
    await db.delete(sessions).where(eq(sessions.id, id));
  }

  async cleanupExpiredSessions(): Promise<void> {
    await db.delete(sessions).where(sql`${sessions.expiresAt} < now()`);
  }

  // AI Career OS Resume methods
  async createResume(insertResume: InsertResume): Promise<Resume> {
    const [resume] = await db.insert(resumes).values(insertResume).returning();
    return resume;
  }

  async getResume(id: string): Promise<Resume | undefined> {
    const [resume] = await db.select().from(resumes).where(eq(resumes.id, id));
    return resume || undefined;
  }

  async getResumesByProfile(profileId: string): Promise<Resume[]> {
    return await db.select().from(resumes)
      .where(eq(resumes.profileId, profileId))
      .orderBy(desc(resumes.createdAt));
  }

  async updateResume(id: string, updateResume: Partial<InsertResume>): Promise<Resume | undefined> {
    const [resume] = await db.update(resumes)
      .set({ ...updateResume, updatedAt: sql`now()` })
      .where(eq(resumes.id, id))
      .returning();
    return resume || undefined;
  }

  // AI Career OS ATS Scan methods
  async createAtsScan(insertScan: InsertAtsScan): Promise<AtsScan> {
    const [scan] = await db.insert(atsScans).values(insertScan).returning();
    return scan;
  }

  async getAtsScan(id: string): Promise<AtsScan | undefined> {
    const [scan] = await db.select().from(atsScans).where(eq(atsScans.id, id));
    return scan || undefined;
  }

  async getAtsScansByProfile(profileId: string): Promise<AtsScan[]> {
    return await db.select().from(atsScans)
      .where(eq(atsScans.profileId, profileId))
      .orderBy(desc(atsScans.createdAt));
  }

  async getAtsScanBySlug(slug: string): Promise<AtsScan | undefined> {
    const [scan] = await db.select().from(atsScans)
      .where(eq(atsScans.shareableSlug, slug));
    return scan || undefined;
  }

  // AI Career Optimizer Scan methods
  async createOptimizerScan(insertScan: InsertOptimizerScan): Promise<OptimizerScan> {
    const [scan] = await db.insert(optimizerScans).values(insertScan).returning();
    return scan;
  }

  async getOptimizerScan(id: string): Promise<OptimizerScan | undefined> {
    const [scan] = await db.select().from(optimizerScans).where(eq(optimizerScans.id, id));
    return scan || undefined;
  }

  async updateOptimizerScan(id: string, updates: Partial<OptimizerScan>): Promise<OptimizerScan | undefined> {
    const [scan] = await db.update(optimizerScans)
      .set(updates)
      .where(eq(optimizerScans.id, id))
      .returning();
    return scan || undefined;
  }

  async getAllOptimizerScans(options?: { limit?: number; offset?: number }): Promise<OptimizerScan[]> {
    let query = db.select().from(optimizerScans).orderBy(desc(optimizerScans.createdAt));
    
    if (options?.limit) {
      query = query.limit(options.limit);
    }
    
    if (options?.offset) {
      query = query.offset(options.offset);
    }
    
    return await query;
  }

  // Payment verification methods for enhanced resumes
  async storeEnhancedResume(rid: string, enhancedText: string, projectedScore: number): Promise<void> {
    await this.updateOptimizerScan(rid, {
      enhancedText,
      projectedScore,
      updatedAt: sql`now()`
    });
  }

  async verifyPaymentForDownload(rid: string): Promise<boolean> {
    const scan = await this.getOptimizerScan(rid);
    return scan?.paymentVerified || false;
  }

  async markPaymentVerified(rid: string, paymentIntentId: string): Promise<boolean> {
    const result = await this.updateOptimizerScan(rid, {
      paymentVerified: true,
      paymentIntentId,
      updatedAt: sql`now()`
    });
    return !!result;
  }

  // Contact extraction method for optimizer scans
  async updateContactExtraction(id: string, contactData: {
    candidateName?: string | null;
    candidatePhone?: string | null;
    candidateCountryCode?: string | null;
    candidateLocation?: string | null;
    candidateEmails?: string[];
    candidateLinkedinUrl?: string | null;
    candidateJobTitle?: string | null;
    originalResumeFile?: string | null;
  }): Promise<OptimizerScan | undefined> {
    const [scan] = await db.update(optimizerScans)
      .set({
        candidateName: contactData.candidateName,
        candidatePhone: contactData.candidatePhone,
        candidateCountryCode: contactData.candidateCountryCode,
        candidateLocation: contactData.candidateLocation,
        candidateEmails: contactData.candidateEmails || [],
        candidateLinkedinUrl: contactData.candidateLinkedinUrl,
        candidateJobTitle: contactData.candidateJobTitle,
        originalResumeFile: contactData.originalResumeFile,
        updatedAt: sql`now()`
      })
      .where(eq(optimizerScans.id, id))
      .returning();
    return scan || undefined;
  }

  // Background extraction methods
  async updateExtractionStatus(id: string, status: 'pending' | 'processing' | 'completed' | 'failed', error?: string): Promise<OptimizerScan | undefined> {
    const [scan] = await db.update(optimizerScans)
      .set({
        extractionStatus: status,
        extractionError: error || null,
        extractionCompletedAt: status === 'completed' || status === 'failed' ? sql`now()` : null,
        updatedAt: sql`now()`
      })
      .where(eq(optimizerScans.id, id))
      .returning();
    return scan || undefined;
  }

  async getScansForExtraction(limit = 10): Promise<OptimizerScan[]> {
    const scans = await db.select()
      .from(optimizerScans)
      .where(
        and(
          eq(optimizerScans.extractionStatus, 'pending'),
          isNotNull(optimizerScans.extractedText),
          isNull(optimizerScans.candidateName)
        )
      )
      .orderBy(optimizerScans.createdAt)
      .limit(limit);
    return scans;
  }

  async getStuckExtractions(timeoutMinutes = 10): Promise<OptimizerScan[]> {
    const timeoutThreshold = new Date(Date.now() - timeoutMinutes * 60 * 1000);
    const scans = await db.select()
      .from(optimizerScans)
      .where(
        and(
          eq(optimizerScans.extractionStatus, 'processing'),
          sql`${optimizerScans.extractionStartedAt} < ${timeoutThreshold}`
        )
      )
      .orderBy(optimizerScans.extractionStartedAt);
    return scans;
  }

  async markExtractionStarted(id: string): Promise<OptimizerScan | undefined> {
    const [scan] = await db.update(optimizerScans)
      .set({
        extractionStatus: 'processing',
        extractionStartedAt: sql`now()`,
        updatedAt: sql`now()`
      })
      .where(eq(optimizerScans.id, id))
      .returning();
    return scan || undefined;
  }

  async markExtractionCompleted(id: string, contactData: {
    candidateName?: string | null;
    candidatePhone?: string | null;
    candidateCountryCode?: string | null;
    candidateLocation?: string | null;
    candidateEmails?: string[];
    candidateLinkedinUrl?: string | null;
    candidateJobTitle?: string | null;
    originalResumeFile?: string | null;
  }): Promise<OptimizerScan | undefined> {
    const [scan] = await db.update(optimizerScans)
      .set({
        extractionStatus: 'completed',
        extractionCompletedAt: sql`now()`,
        candidateName: contactData.candidateName,
        candidatePhone: contactData.candidatePhone,
        candidateCountryCode: contactData.candidateCountryCode,
        candidateLocation: contactData.candidateLocation,
        candidateEmails: contactData.candidateEmails || [],
        candidateLinkedinUrl: contactData.candidateLinkedinUrl,
        originalResumeFile: contactData.originalResumeFile,
        updatedAt: sql`now()`
      })
      .where(eq(optimizerScans.id, id))
      .returning();
    return scan || undefined;
  }

  // Original file handling for optimizer scans
  async storeOriginalFile(scanId: string, fileData: Buffer): Promise<boolean> {
    try {
      // Convert buffer to base64 string for database storage
      const base64Data = fileData.toString('base64');
      
      await db.update(optimizerScans).set({
        originalFileData: base64Data,
        updatedAt: sql`now()`
      }).where(eq(optimizerScans.id, scanId));
      
      return true;
    } catch (error) {
      console.error('Error storing original file:', error);
      return false;
    }
  }

  async getOriginalFileData(scanId: string): Promise<{ fileName: string; fileData: Buffer; mimeType: string } | undefined> {
    try {
      const scan = await this.getOptimizerScan(scanId);
      if (!scan || !scan.originalFileData) {
        return undefined;
      }
      
      // Convert base64 string back to buffer
      const fileData = Buffer.from(scan.originalFileData, 'base64');
      
      return {
        fileName: scan.filename,
        fileData,
        mimeType: scan.mimeType
      };
    } catch (error) {
      console.error('Error retrieving original file:', error);
      return undefined;
    }
  }

  // Activity tracking methods
  async createActivityLog(insertActivity: InsertActivityLog): Promise<ActivityLog> {
    const [activity] = await db.insert(activityLogs).values(insertActivity).returning();
    return activity;
  }

  async getActivityLogs(filters?: { 
    entityType?: string; 
    entityId?: string;
    action?: string;
    actor?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
  }): Promise<ActivityLog[]> {
    let query = db.select().from(activityLogs);
    
    if (filters) {
      const conditions = [];
      
      if (filters.entityType) {
        conditions.push(eq(activityLogs.entityType, filters.entityType));
      }
      if (filters.entityId) {
        conditions.push(eq(activityLogs.entityId, filters.entityId));
      }
      if (filters.action) {
        conditions.push(eq(activityLogs.action, filters.action));
      }
      if (filters.actor) {
        conditions.push(eq(activityLogs.actor, filters.actor));
      }
      if (filters.startDate) {
        conditions.push(sql`${activityLogs.createdAt} >= ${filters.startDate}`);
      }
      if (filters.endDate) {
        conditions.push(sql`${activityLogs.createdAt} <= ${filters.endDate}`);
      }
      
      if (conditions.length > 0) {
        query = query.where(and(...conditions));
      }
    }
    
    const limit = filters?.limit || 100;
    const offset = filters?.offset || 0;
    
    return await query
      .orderBy(desc(activityLogs.createdAt))
      .limit(limit)
      .offset(offset);
  }

  // Enhanced resume download methods
  async getResumeFileData(resumeId: string): Promise<{ fileName: string; fileData: Buffer; mimeType: string } | undefined> {
    // Note: This is a placeholder - actual file storage would depend on implementation
    // Files could be stored in database as BYTEA, filesystem, or cloud storage
    const resume = await this.getResume(resumeId);
    if (!resume || !resume.fileName) {
      return undefined;
    }
    
    // For now, return a placeholder implementation
    // In real implementation, you'd fetch the actual file data
    return {
      fileName: resume.fileName,
      fileData: Buffer.from('Resume file content would be here'),
      mimeType: resume.mimeType || 'application/pdf'
    };
  }

  // Admin session management methods
  async createAdminSession(insertSession: InsertAdminSession): Promise<AdminSession> {
    const [session] = await db.insert(adminSessions).values(insertSession).returning();
    return session;
  }

  async getAdminSessionByToken(token: string): Promise<AdminSession | undefined> {
    const [session] = await db
      .select()
      .from(adminSessions)
      .where(and(
        eq(adminSessions.token, token),
        eq(adminSessions.isActive, true),
        sql`${adminSessions.expiresAt} > now()`
      ));
    return session;
  }

  async updateAdminSession(id: string, updates: Partial<AdminSession>): Promise<AdminSession | undefined> {
    const [updated] = await db
      .update(adminSessions)
      .set(updates)
      .where(eq(adminSessions.id, id))
      .returning();
    return updated;
  }

  async deleteAdminSession(id: string): Promise<boolean> {
    const result = await db
      .update(adminSessions)
      .set({ isActive: false })
      .where(eq(adminSessions.id, id));
    return result.rowCount > 0;
  }

  async cleanupExpiredAdminSessions(): Promise<number> {
    const result = await db
      .update(adminSessions)
      .set({ isActive: false })
      .where(sql`${adminSessions.expiresAt} <= now()`);
    return result.rowCount;
  }

  async updateUserFailedLogins(userId: string, attempts: number, lockedUntil?: Date): Promise<void> {
    await db
      .update(users)
      .set({ 
        failedLoginAttempts: attempts,
        lockedUntil: lockedUntil 
      })
      .where(eq(users.id, userId));
  }

  // Mobile refresh token methods
  async createRefreshToken(insertToken: InsertRefreshToken): Promise<RefreshToken> {
    const [token] = await db.insert(refreshTokens).values(insertToken).returning();
    return token;
  }

  async getRefreshTokenByToken(token: string): Promise<RefreshToken | undefined> {
    const [refreshToken] = await db
      .select()
      .from(refreshTokens)
      .where(and(
        eq(refreshTokens.token, token),
        eq(refreshTokens.isActive, true),
        sql`${refreshTokens.expiresAt} > now()`
      ));
    return refreshToken;
  }

  async updateRefreshTokenLastUsed(id: string): Promise<RefreshToken | undefined> {
    const [updated] = await db
      .update(refreshTokens)
      .set({ lastUsed: new Date() })
      .where(eq(refreshTokens.id, id))
      .returning();
    return updated;
  }

  async deleteRefreshToken(id: string): Promise<boolean> {
    const result = await db
      .update(refreshTokens)
      .set({ isActive: false })
      .where(eq(refreshTokens.id, id));
    return result.rowCount > 0;
  }

  async deleteAllUserRefreshTokens(userId: string): Promise<number> {
    const result = await db
      .update(refreshTokens)
      .set({ isActive: false })
      .where(eq(refreshTokens.userId, userId));
    return result.rowCount;
  }

  async cleanupExpiredRefreshTokens(): Promise<number> {
    const result = await db
      .update(refreshTokens)
      .set({ isActive: false })
      .where(sql`${refreshTokens.expiresAt} <= now()`);
    return result.rowCount;
  }
}

export const storage = new DatabaseStorage();
