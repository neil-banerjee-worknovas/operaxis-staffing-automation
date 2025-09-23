import { 
  users, services, specialties, logos, testimonials, caseStudies, jobs, 
  jobApplications, contacts, careerAdvisoryPurchases, careerAdvisoryEnrollments, successFeeInvoices, 
  candidateStories, blogPosts,
  // AI Career OS Tables
  profiles, authTokens, sessions, resumes, atsScans, aiDocuments, linkedinOptimizations,
  interviewSessions, skillAssessments, subscriptions, usageLog,
  type User, type InsertUser, type Service, type InsertService,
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
  type Subscription, type InsertSubscription, type UsageLog, type InsertUsageLog
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like, or, sql } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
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
  createJobApplication(application: InsertJobApplication): Promise<JobApplication>;
  updateJobApplicationStatus(id: string, status: string): Promise<JobApplication | undefined>;
  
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
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Service methods
  async getServices(): Promise<Service[]> {
    return await db.select().from(services).where(eq(services.active, true)).orderBy(desc(services.createdAt));
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values([insertService]).returning();
    return service;
  }

  // Specialty methods
  async getSpecialties(): Promise<Specialty[]> {
    return await db.select().from(specialties).where(eq(specialties.active, true)).orderBy(desc(specialties.createdAt));
  }

  async createSpecialty(insertSpecialty: InsertSpecialty): Promise<Specialty> {
    const [specialty] = await db.insert(specialties).values([insertSpecialty]).returning();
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
    const [caseStudy] = await db.insert(caseStudies).values([insertCaseStudy]).returning();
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
    const [job] = await db.insert(jobs).values([insertJob]).returning();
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

  async updateJobApplicationStatus(id: string, status: string): Promise<JobApplication | undefined> {
    const [application] = await db.update(jobApplications)
      .set({ status, updatedAt: sql`now()` })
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
    const [story] = await db.insert(candidateStories).values([insertStory]).returning();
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
    const [post] = await db.insert(blogPosts).values([insertPost]).returning();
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
}

export const storage = new DatabaseStorage();
