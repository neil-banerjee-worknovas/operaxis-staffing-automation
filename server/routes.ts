import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import crypto from "crypto";
import { storage } from "./storage";
import { 
  insertProfileSchema, insertAuthTokenSchema, insertSessionSchema,
  insertResumeSchema, insertAtsScanSchema, insertOptimizerScanSchema
} from "@shared/schema";
import { OpenAI } from 'openai';
import multer from 'multer';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-08-27.basil",
});

// Initialize OpenAI (lazy for optimizer route)
let openai: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('Missing required OpenAI API key: OPENAI_API_KEY');
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
}

// Authentication utilities
function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function generateRandomToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

function generateSecureSessionToken(): string {
  // Generate cryptographically random session token
  return crypto.randomBytes(32).toString('hex');
}

function generateSlug(): string {
  // Generate URL-safe slug for shareable ATS scan reports
  return crypto.randomBytes(16).toString('hex');
}

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOCX, and TXT files are allowed.'));
    }
  }
});

// File parsing utilities with lazy imports
async function parseFile(file: Express.Multer.File): Promise<string> {
  try {
    switch (file.mimetype) {
      case 'application/pdf':
        try {
          const pdfParse = (await import('pdf-parse')).default;
          const pdfData = await pdfParse(file.buffer);
          return pdfData.text;
        } catch (pdfError) {
          console.error('PDF parsing error:', pdfError);
          // Fallback: return placeholder text for demo
          return `PDF content extracted from ${file.originalname}. This would contain the actual PDF text in production.`;
        }
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        try {
          const mammoth = await import('mammoth');
          const docxResult = await mammoth.extractRawText({ buffer: file.buffer });
          return docxResult.value;
        } catch (docxError) {
          console.error('DOCX parsing error:', docxError);
          // Fallback: return placeholder text for demo
          return `DOCX content extracted from ${file.originalname}. This would contain the actual document text in production.`;
        }
      case 'text/plain':
        return file.buffer.toString('utf-8');
      default:
        throw new Error('Unsupported file type');
    }
  } catch (error) {
    console.error('File parsing error:', error);
    throw new Error('Failed to parse file content');
  }
}

// Authentication middleware
async function authenticateUser(req: any, res: any, next: any) {
  try {
    // Check for session cookie first, then fallback to Bearer token
    let token = req.cookies?.session;
    
    if (!token) {
      const authHeader = req.headers.authorization;
      token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    }
    
    if (!token) {
      return res.status(401).json({ message: "Authentication required" });
    }

    // Verify session exists and is valid
    const hashedToken = hashToken(token);
    const session = await storage.getSessionByHash(hashedToken);
    if (!session) {
      return res.status(401).json({ message: "Session not found or expired" });
    }

    // Update session activity
    await storage.updateSessionActivity(session.id);

    // Add profile to request
    const profile = await storage.getProfile(session.profileId);
    if (!profile) {
      return res.status(401).json({ message: "Profile not found" });
    }

    req.user = profile;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(500).json({ message: "Authentication error" });
  }
}

// Mock email service
async function sendMagicLinkEmail(email: string, magicLink: string) {
  // In production, integrate with SendGrid, AWS SES, or similar
  console.log(`[MOCK EMAIL] Magic link for ${email}: ${magicLink}`);
  return true;
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // AI Career OS Authentication Routes
  
  // Request magic link
  app.post("/api/auth/request-magic-link", async (req, res) => {
    try {
      const { email } = req.body;

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "Valid email is required" });
      }

      // Check if profile exists, create if not
      let profile = await storage.getProfileByEmail(email);
      if (!profile) {
        const profileData = insertProfileSchema.parse({
          email,
          firstName: "",
          lastName: "",
          plan: "free",
          credits: 5
        });
        profile = await storage.createProfile(profileData);
      }

      // Generate magic link token
      const rawToken = generateRandomToken();
      const hashedToken = hashToken(rawToken);
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

      // Store auth token
      const tokenData = insertAuthTokenSchema.parse({
        email,
        hashedToken,
        expiresAt,
        used: false,
        userAgent: req.headers['user-agent'] || null,
        ipAddress: req.ip || null
      });
      
      await storage.createAuthToken(tokenData);

      // Send magic link (mock email)
      const magicLink = `${req.protocol}://${req.get('host')}/login?token=${rawToken}`;
      await sendMagicLinkEmail(email, magicLink);

      res.json({ 
        message: "Magic link sent to your email",
        email: email
      });

    } catch (error: any) {
      console.error("Magic link request error:", error);
      res.status(500).json({ 
        message: "Error sending magic link",
        error: error.message 
      });
    }
  });

  // Verify magic link and login
  app.post("/api/auth/verify-magic-link", async (req, res) => {
    try {
      const { token } = req.body;

      if (!token) {
        return res.status(400).json({ message: "Token is required" });
      }

      // Find and verify auth token
      const hashedToken = hashToken(token);
      const authToken = await storage.getAuthTokenByHash(hashedToken);
      
      if (!authToken) {
        return res.status(400).json({ message: "Invalid or expired magic link" });
      }

      // Explicit checks for token validity (additional security layer)
      if (authToken.used) {
        return res.status(400).json({ message: "Magic link has already been used" });
      }

      if (new Date() > authToken.expiresAt) {
        return res.status(400).json({ message: "Magic link has expired" });
      }

      // Mark token as used
      await storage.markAuthTokenUsed(authToken.id);

      // Get profile
      const profile = await storage.getProfileByEmail(authToken.email);
      if (!profile) {
        return res.status(400).json({ message: "Profile not found" });
      }

      // Create session
      const sessionToken = generateSecureSessionToken();
      const hashedSessionToken = hashToken(sessionToken);
      const sessionExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

      const sessionData = insertSessionSchema.parse({
        profileId: profile.id,
        hashedToken: hashedSessionToken,
        expiresAt: sessionExpiresAt,
        userAgent: req.headers['user-agent'] || null,
        ipAddress: req.ip || null
      });

      await storage.createSession(sessionData);

      // Cleanup expired tokens and sessions
      await storage.cleanupExpiredAuthTokens();
      await storage.cleanupExpiredSessions();

      // Set secure HTTP-only cookie
      res.cookie('session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      res.json({
        message: "Login successful",
        profile: {
          id: profile.id,
          email: profile.email,
          firstName: profile.firstName,
          lastName: profile.lastName,
          plan: profile.plan,
          credits: profile.credits
        }
      });

    } catch (error: any) {
      console.error("Magic link verification error:", error);
      res.status(500).json({ 
        message: "Error verifying magic link",
        error: error.message 
      });
    }
  });

  // Get current user
  app.get("/api/auth/me", authenticateUser, async (req: any, res) => {
    try {
      const profile = req.user;
      res.json({
        profile: {
          id: profile.id,
          email: profile.email,
          firstName: profile.firstName,
          lastName: profile.lastName,
          plan: profile.plan,
          credits: profile.credits
        }
      });
    } catch (error: any) {
      console.error("Get current user error:", error);
      res.status(500).json({ 
        message: "Error getting user profile",
        error: error.message 
      });
    }
  });

  // Logout
  app.post("/api/auth/logout", authenticateUser, async (req: any, res) => {
    try {
      // Get token from cookie or Bearer header (same logic as middleware)
      let token = req.cookies?.session;
      if (!token) {
        const authHeader = req.headers.authorization;
        token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
      }
      
      if (token) {
        const hashedToken = hashToken(token);
        const session = await storage.getSessionByHash(hashedToken);
        if (session) {
          await storage.deleteSession(session.id);
        }
      }

      // Clear session cookie
      res.clearCookie('session', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
      });

      res.json({ message: "Logged out successfully" });
    } catch (error: any) {
      console.error("Logout error:", error);
      res.status(500).json({ 
        message: "Error logging out",
        error: error.message 
      });
    }
  });

  // AI Career OS - ATS Resume Scanner Routes

  // Upload and analyze resume
  app.post("/api/ats/scan-resume", async (req, res) => {
    try {
      const { 
        resumeText, 
        jobDescription,
        fileName,
        profileId // Optional - for authenticated users
      } = req.body;

      if (!resumeText || !resumeText.trim()) {
        return res.status(400).json({ message: "Resume text is required" });
      }


      // Generate shareable slug
      const shareableSlug = generateSlug();

      // Analyze resume with OpenAI
      const analysisPrompt = `Analyze this resume for ATS (Applicant Tracking System) compatibility and provide a comprehensive score and recommendations.

Resume Content:
${resumeText}

${jobDescription ? `Job Description for context:\n${jobDescription}\n` : ''}

Provide your analysis in the following JSON format:
{
  "overallScore": 85,
  "scores": {
    "formatting": 90,
    "keywords": 80,
    "experience": 85,
    "education": 95,
    "skills": 75,
    "contact": 100
  },
  "strengths": [
    "Clear formatting with consistent headers",
    "Strong technical skills section",
    "Quantified achievements"
  ],
  "improvements": [
    "Add more industry-specific keywords",
    "Include specific software/tools experience",
    "Optimize bullet points for impact"
  ],
  "keywords": {
    "found": ["JavaScript", "React", "Node.js", "SQL"],
    "missing": ["TypeScript", "GraphQL", "Docker", "AWS"],
    "recommendations": ["Add cloud platform experience", "Include testing frameworks"]
  },
  "recommendations": [
    {
      "category": "Keywords",
      "priority": "high",
      "suggestion": "Add TypeScript to skills section",
      "impact": "Improves keyword matching for modern JS roles"
    },
    {
      "category": "Formatting", 
      "priority": "medium",
      "suggestion": "Use bullet points consistently",
      "impact": "Better ATS parsing of achievements"
    }
  ]
}

Make sure the response is valid JSON only.`;

      const completion = await getOpenAI().chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert ATS resume analyst. Provide detailed, actionable feedback to help job seekers optimize their resumes for applicant tracking systems. Always respond with valid JSON only."
          },
          {
            role: "user", 
            content: analysisPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      });

      let analysisResult;
      try {
        let content = completion.choices[0].message.content || "{}";
        
        // Remove markdown code blocks if present
        content = content.replace(/^```json\s*/g, '').replace(/```\s*$/g, '').trim();
        
        analysisResult = JSON.parse(content);
      } catch (parseError) {
        console.error("Failed to parse OpenAI response:", completion.choices[0].message.content);
        throw new Error("Failed to parse AI analysis results");
      }

      // Create resume record first
      const resumeData = insertResumeSchema.parse({
        profileId: profileId || undefined,
        name: fileName || "Uploaded Resume",
        fileName: fileName || "resume.txt",
        fileSize: resumeText.length,
        mimeType: "text/plain",
        extractedText: resumeText,
        sections: {},
        skills: [],
        metadata: { wordCount: resumeText.split(' ').length }
      });

      const resume = await storage.createResume(resumeData);

      // Store ATS scan results  
      const scanData = insertAtsScanSchema.parse({
        profileId: profileId || undefined,
        resumeId: resume.id,
        jobDescription: jobDescription || null,
        atsScore: analysisResult.overallScore || 0,
        fitScore: null,
        issues: (analysisResult.improvements || []).map((improvement: string) => ({
          type: "improvement",
          severity: "medium" as const,
          title: "Improvement Needed",
          description: improvement,
          suggestion: improvement
        })),
        keywordMatches: {
          matched: analysisResult.keywords?.found || [],
          missing: analysisResult.keywords?.missing || [],
          density: 0
        },
        reportUrl: null,
        emailCaptured: false,
        shareableSlug
      });

      const atsScan = await storage.createAtsScan(scanData);

      res.json({
        success: true,
        scanId: atsScan.id,
        shareableSlug: atsScan.shareableSlug,
        analysis: {
          overallScore: analysisResult.overallScore || 0,
          scores: analysisResult.scores || {},
          strengths: analysisResult.strengths || [],
          improvements: analysisResult.improvements || [],
          keywords: analysisResult.keywords || {},
          recommendations: analysisResult.recommendations || []
        }
      });

    } catch (error: any) {
      console.error("ATS scan error:", error);
      res.status(500).json({ 
        message: "Error analyzing resume",
        error: error.message 
      });
    }
  });

  // Document type detection functions
  function detectResumeSignals(text: string): { signals: number; reasonCodes: string[] } {
    const reasonCodes: string[] = [];
    let signals = 0;
    
    // 1. Resume section headers (≥2 required)
    const resumeHeaders = [
      /\b(experience|work\s+history|employment)\b/i,
      /\b(education)\b/i,
      /\b(skills)\b/i,
      /\b(projects)\b/i,
      /\b(summary|profile)\b/i,
      /\b(certifications?)\b/i
    ];
    
    const foundHeaders = resumeHeaders.filter(regex => regex.test(text)).length;
    if (foundHeaders >= 2) {
      signals++;
    } else {
      reasonCodes.push('INSUFFICIENT_SECTIONS');
    }
    
    // 2. Contact cues (≥2 required)
    const contactPatterns = [
      /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/, // email
      /\b\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}\b/, // phone
      /\b(linkedin\.com|github\.com|portfolio)\b/i, // professional links
      /\b([A-Z][a-z]+,\s*[A-Z]{2}|[A-Z][a-z]+\s+[A-Z][a-z]+)\b/ // city, state or country
    ];
    
    const foundContacts = contactPatterns.filter(regex => regex.test(text)).length;
    if (foundContacts >= 2) {
      signals++;
    } else {
      reasonCodes.push('INSUFFICIENT_CONTACT');
    }
    
    // 3. Date patterns (≥2 required)
    const datePatterns = [
      /\b(20\d{2})\s*[-–—]\s*(20\d{2}|present)\b/i, // YYYY-YYYY or YYYY-Present
      /\b(0?[1-9]|1[0-2])\/(20\d{2})\s*[-–—]\s*(present|0?[1-9]|1[0-2]\/(20\d{2}))\b/i // MM/YYYY-Present
    ];
    
    const foundDates = datePatterns.filter(regex => regex.test(text)).length;
    if (foundDates >= 2) {
      signals++;
    } else {
      reasonCodes.push('INSUFFICIENT_DATES');
    }
    
    // 4. Bullet lines OR quantified statements
    const bulletLines = (text.match(/^\s*[•·*-]\s+/gm) || []).length;
    const quantifiedStatements = (text.match(/\b\d+(%|\$|yrs?|months?|mo)\b/gi) || []).length;
    
    if (bulletLines >= 5 || quantifiedStatements >= 3) {
      signals++;
    } else {
      reasonCodes.push('INSUFFICIENT_BULLETS');
    }
    
    // 5. Check for non-resume indicators (any 2 → reject)
    const formTerms = [
      /\b(form|application|payment)\b/gi,
      /\b(entity\s+file\s*#|type\s+of\s+document|date\s+of\s+receipt)\b/i,
      /\b(submitter|applicant|office\s+use\s+only)\b/i,
      /\b(check|money\s+order)\b/i
    ];
    
    const foundFormTerms = formTerms.filter(regex => regex.test(text)).length;
    if (foundFormTerms >= 2) {
      reasonCodes.push('FORM_TERMS');
      signals = 0; // Override - definitely not a resume
    }
    
    // Check for person name/contact in first 20 lines
    const firstLines = text.split('\n').slice(0, 20).join('\n');
    const hasPersonalInfo = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/.test(firstLines) ||
                          /\b\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}\b/.test(firstLines);
    
    if (!hasPersonalInfo) {
      reasonCodes.push('NO_PERSONAL_INFO');
    }
    
    return { signals, reasonCodes };
  }
  
  function analyzeResume(text: string): any {
    // Dynamic scoring algorithms
    const breakdown = {
      formatting: calculateFormattingScore(text),
      keywords: calculateKeywordScore(text),
      experience: calculateExperienceScore(text),
      education: calculateEducationScore(text),
      skills: calculateSkillsScore(text),
      contact: calculateContactScore(text)
    };
    
    // Weighted overall score
    const overall = Math.round(
      breakdown.formatting * 0.2 +
      breakdown.keywords * 0.2 +
      breakdown.experience * 0.2 +
      breakdown.education * 0.15 +
      breakdown.skills * 0.15 +
      breakdown.contact * 0.1
    );
    
    return {
      overall,
      breakdown,
      strengths: generateStrengths(text, breakdown),
      improvements: generateImprovements(text, breakdown),
      keywords: analyzeKeywords(text),
      documentType: "resume"
    };
  }
  
  function calculateFormattingScore(text: string): number {
    let score = 100;
    
    // Check for consistent headers
    const headers = text.match(/^[A-Z][A-Z\s]+$/gm) || [];
    if (headers.length < 3) score -= 15;
    
    // Check bullet point consistency
    const bullets = text.match(/^\s*[•·*-]\s+/gm) || [];
    const bulletRatio = bullets.length / text.split('\n').length;
    if (bulletRatio < 0.3) score -= 20;
    
    // Length check (penalize if too long)
    const wordCount = text.split(/\s+/).length;
    if (wordCount > 800) score -= 15; // More than ~2 pages
    
    return Math.max(score, 0);
  }
  
  function calculateKeywordScore(text: string): number {
    const commonSkills = [
      'javascript', 'python', 'react', 'node', 'aws', 'docker', 'kubernetes',
      'typescript', 'sql', 'git', 'agile', 'scrum', 'leadership', 'management'
    ];
    
    const textLower = text.toLowerCase();
    const foundSkills = commonSkills.filter(skill => textLower.includes(skill));
    
    return Math.min(foundSkills.length * 8, 100); // Max 100
  }
  
  function calculateExperienceScore(text: string): number {
    let score = 0;
    
    // Look for job roles/companies
    const jobTitles = text.match(/\b(engineer|developer|manager|analyst|consultant|director)\b/gi) || [];
    score += Math.min(jobTitles.length * 15, 60);
    
    // Look for quantified achievements
    const quantified = text.match(/\b\d+(%|\$|users?|million|thousand)\b/gi) || [];
    score += Math.min(quantified.length * 10, 40);
    
    return Math.min(score, 100);
  }
  
  function calculateEducationScore(text: string): number {
    const educationTerms = [
      /\b(bachelor|master|phd|degree|university|college)\b/i,
      /\b(certification|certified|aws|google|microsoft)\b/i
    ];
    
    const foundTerms = educationTerms.filter(regex => regex.test(text)).length;
    return foundTerms > 0 ? Math.min(foundTerms * 40, 100) : 30;
  }
  
  function calculateSkillsScore(text: string): number {
    const skillSections = text.match(/skills?[\s\S]{0,200}/i);
    if (!skillSections) return 40;
    
    const skills = skillSections[0].match(/\b[a-zA-Z]+\b/g) || [];
    return Math.min(skills.length * 5, 100);
  }
  
  function calculateContactScore(text: string): number {
    let score = 0;
    
    if (/\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/.test(text)) score += 40;
    if (/\b\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}\b/.test(text)) score += 30;
    if (/\b(linkedin|github|portfolio)\b/i.test(text)) score += 30;
    
    return score;
  }
  
  function generateStrengths(text: string, breakdown: any): string[] {
    const strengths = [];
    
    if (breakdown.formatting > 80) strengths.push("Consistent professional formatting");
    if (breakdown.contact > 80) strengths.push("Complete contact information");
    if (breakdown.experience > 80) strengths.push("Strong experience presentation");
    if (breakdown.keywords > 70) strengths.push("Good use of industry terminology");
    
    return strengths.length > 0 ? strengths : ["Professional document structure"];
  }
  
  function generateImprovements(text: string, breakdown: any): string[] {
    const improvements = [];
    
    if (breakdown.keywords < 60) improvements.push("Add more industry-specific keywords");
    if (breakdown.formatting < 70) improvements.push("Improve formatting consistency");
    if (breakdown.experience < 70) improvements.push("Add more quantified achievements");
    if (breakdown.skills < 60) improvements.push("Expand skills section with relevant technologies");
    
    return improvements.length > 0 ? improvements : ["Consider adding trending technologies"];
  }
  
  function analyzeKeywords(text: string): any {
    const commonTechKeywords = ['JavaScript', 'Python', 'React', 'AWS', 'Docker', 'Kubernetes'];
    const textUpper = text.toUpperCase();
    
    const present = commonTechKeywords.filter(keyword => textUpper.includes(keyword.toUpperCase()));
    const missing = commonTechKeywords.filter(keyword => !textUpper.includes(keyword.toUpperCase()));
    
    return { present, missing };
  }

  // AI Career Optimizer endpoint with document type detection and dynamic scoring
  app.post("/api/optimizer/analyze", upload.single('file'), async (req, res) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }

      // Parse the uploaded file
      const extractedText = await parseFile(file);
      
      if (!extractedText || !extractedText.trim()) {
        return res.status(400).json({ message: "Could not extract text from file" });
      }

      // Store the file record in database
      const optimizerScanData = insertOptimizerScanSchema.parse({
        filename: file.originalname,
        mimeType: file.mimetype,
        fileSize: file.size
      });

      const optimizerScan = await storage.createOptimizerScan(optimizerScanData);

      // Document type detection
      const detection = detectResumeSignals(extractedText);
      
      // Check if document is a resume (≥3 signals required)
      if (detection.signals < 3) {
        // Not a resume - return rejection response
        const analysisResult = {
          rid: optimizerScan.id,
          documentType: "other",
          message: "We only score resumes. Please upload a resume (PDF/DOCX/TXT).",
          reasonCodes: detection.reasonCodes
        };
        
        console.log(`optimizer_not_resume: ${file.originalname} - signals: ${detection.signals}, reasons: ${detection.reasonCodes.join(', ')}`);
        return res.json(analysisResult);
      }
      
      // Analyze resume and compute dynamic scores
      const analysis = analyzeResume(extractedText);
      
      const analysisResult = {
        rid: optimizerScan.id,
        overall: analysis.overall,
        breakdown: analysis.breakdown,
        strengths: analysis.strengths,
        improvements: analysis.improvements,
        keywords: analysis.keywords,
        documentType: analysis.documentType,
        recommendations: [
          {
            category: "Keywords",
            priority: "high",
            suggestion: "Add trending industry keywords to skills section",
            impact: "Improves visibility in candidate searches"
          },
          {
            category: "Achievements",
            priority: "medium", 
            suggestion: "Quantify accomplishments with specific metrics",
            impact: "Demonstrates measurable impact and results"
          },
          {
            category: "Format",
            priority: "low",
            suggestion: "Ensure consistent formatting throughout",
            impact: "Enhances readability and professional appearance"
          }
        ]
      };
      
      console.log(`optimizer_scored: ${file.originalname} - overall: ${analysis.overall}`);
      res.json(analysisResult);
      
    } catch (error: any) {
      console.error("Optimizer error:", error);
      res.status(500).json({ 
        message: "Error analyzing file",
        error: error.message 
      });
    }
  });

  // Get optimizer scan results by RID
  app.get("/api/optimizer/results/:rid", async (req, res) => {
    try {
      const { rid } = req.params;
      
      const optimizerScan = await storage.getOptimizerScan(rid);
      
      if (!optimizerScan) {
        return res.status(404).json({ message: "Optimizer scan not found" });
      }
      
      // Since we don't store analysis results, we need to re-parse and analyze
      // For now, return a success indicator that the scan exists
      res.json({
        rid: optimizerScan.id,
        filename: optimizerScan.filename,
        createdAt: optimizerScan.createdAt,
        exists: true
      });
      
    } catch (error: any) {
      console.error("Get optimizer scan error:", error);
      res.status(500).json({ 
        message: "Error retrieving optimizer results",
        error: error.message 
      });
    }
  });

  // Get ATS scan results
  app.get("/api/ats/scan/:identifier", async (req, res) => {
    try {
      const { identifier } = req.params;
      
      // Try to find by ID first, then by slug
      let atsScan = await storage.getAtsScan(identifier);
      if (!atsScan) {
        atsScan = await storage.getAtsScanBySlug(identifier);
      }

      if (!atsScan) {
        return res.status(404).json({ message: "ATS scan not found" });
      }

      res.json({
        scanId: atsScan.id,
        shareableSlug: atsScan.shareableSlug,
        createdAt: atsScan.createdAt,
        analysis: {
          overallScore: atsScan.overallScore,
          scores: atsScan.scores,
          strengths: atsScan.strengths,
          improvements: atsScan.improvements,
          keywords: atsScan.keywords,
          recommendations: atsScan.recommendations
        }
      });

    } catch (error: any) {
      console.error("Get ATS scan error:", error);
      res.status(500).json({ 
        message: "Error retrieving scan results",
        error: error.message 
      });
    }
  });

  // Get user's ATS scan history (authenticated)
  app.get("/api/ats/my-scans", authenticateUser, async (req: any, res) => {
    try {
      const profile = req.user;
      const scans = await storage.getAtsScansByProfile(profile.id);

      const scanHistory = scans.map(scan => ({
        scanId: scan.id,
        shareableSlug: scan.shareableSlug,
        overallScore: scan.overallScore,
        status: scan.status,
        createdAt: scan.createdAt,
        hasJobDescription: !!scan.jobDescription
      }));

      res.json({
        scans: scanHistory,
        totalScans: scans.length
      });

    } catch (error: any) {
      console.error("Get scan history error:", error);
      res.status(500).json({ 
        message: "Error retrieving scan history",
        error: error.message 
      });
    }
  });

  // WorkNovas Routes (existing functionality)
  
  // Stripe payment intent for Career Advisory program
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { planId, successFee } = req.body;
      
      // Server-side price validation - prevent client tampering
      const planPrices = {
        "full": 1500,
        "2x": 750, 
        "3x": 500
      };
      
      if (!planId || !planPrices[planId as keyof typeof planPrices]) {
        return res.status(400).json({ message: "Valid plan ID is required" });
      }
      
      const amount = planPrices[planId as keyof typeof planPrices];
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100, // Convert to cents
        currency: "usd",
        metadata: {
          planId,
          successFee: successFee || "15",
          service: "career_advisory"
        },
        automatic_payment_methods: {
          enabled: true,
        },
      });

      // Always return the client secret for frontend
      res.json({ clientSecret: paymentIntent.client_secret });
      
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ 
        message: "Error creating payment intent",
        error: error.message 
      });
    }
  });

  // Upload resume endpoint
  app.post("/api/upload-resume", async (req, res) => {
    try {
      const { originalName, mimeType, size } = req.body;
      
      // Store resume metadata (in real app, would handle actual file upload)
      // For now, just return a mock resume ID
      const resumeId = `resume_${Date.now()}`;
      
      res.json({ 
        resumeId,
        message: "Resume uploaded successfully"
      });
    } catch (error: any) {
      console.error("Error uploading resume:", error);
      res.status(500).json({ 
        message: "Error uploading resume",
        error: error.message 
      });
    }
  });

  // Create enrollment after payment confirmation
  app.post("/api/create-enrollment", async (req, res) => {
    try {
      const { 
        firstName,
        lastName,
        email,
        phone,
        planId,
        successFee,
        paymentIntentId,
        resumeId
      } = req.body;
      
      // Server-side price validation
      const planPrices = {
        "full": 1500,
        "2x": 750, 
        "3x": 500
      };
      
      if (!planId || !planPrices[planId as keyof typeof planPrices]) {
        return res.status(400).json({ message: "Invalid plan ID" });
      }
      
      const expectedAmount = planPrices[planId as keyof typeof planPrices];
      
      // Check for existing enrollment (idempotency guard)
      const existingEnrollments = await storage.getCareerAdvisoryEnrollments();
      const existingEnrollment = existingEnrollments.find(e => e.stripePaymentIntentId === paymentIntentId);
      
      if (existingEnrollment) {
        return res.json({ 
          enrollmentId: existingEnrollment.id,
          message: "Enrollment already exists for this payment"
        });
      }

      // CRITICAL: Verify payment with Stripe before creating enrollment
      try {
        const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
        
        // Verify payment status
        if (paymentIntent.status !== "succeeded") {
          return res.status(400).json({ 
            message: "Payment not confirmed",
            paymentStatus: paymentIntent.status 
          });
        }
        
        // Verify currency
        if (paymentIntent.currency !== "usd") {
          return res.status(400).json({ 
            message: "Invalid payment currency" 
          });
        }
        
        // Verify amount matches plan
        if (paymentIntent.amount !== expectedAmount * 100) {
          return res.status(400).json({ 
            message: "Payment amount mismatch" 
          });
        }
        
        // Verify metadata
        if (paymentIntent.metadata?.service !== "career_advisory" || 
            paymentIntent.metadata?.planId !== planId) {
          return res.status(400).json({ 
            message: "Payment metadata mismatch" 
          });
        }
        
      } catch (stripeError: any) {
        console.error("Stripe verification failed:", stripeError);
        return res.status(400).json({ 
          message: "Payment verification failed",
          error: stripeError.message 
        });
      }
      
      // Create verified enrollment
      const enrollment = await storage.createCareerAdvisoryEnrollment({
        firstName,
        lastName,
        email,
        phone: phone || null,
        planId,
        successFee,
        resumeId: resumeId || null,
        stripePaymentIntentId: paymentIntentId,
        totalAmount: expectedAmount.toString(),
        paidAmount: expectedAmount.toString(),
        paymentType: planId === "full" ? "full" : "installment",
        status: "confirmed"
      });
      
      res.json({ 
        enrollmentId: enrollment.id,
        message: "Enrollment created successfully"
      });
    } catch (error: any) {
      console.error("Error creating enrollment:", error);
      res.status(500).json({ 
        message: "Error creating enrollment",
        error: error.message 
      });
    }
  });

  // Success fee invoice request
  app.post("/api/success-fee-invoice", async (req, res) => {
    try {
      const { 
        firstName, 
        lastName, 
        email, 
        company, 
        jobTitle, 
        annualSalary, 
        successFeeAmount,
        startDate,
        notes 
      } = req.body;

      // In a real application, you would:
      // 1. Store this in a database
      // 2. Generate an invoice 
      // 3. Send email notification
      // 4. Integrate with accounting system

      console.log("Invoice request received:", {
        name: `${firstName} ${lastName}`,
        email,
        company,
        jobTitle,
        annualSalary,
        successFeeAmount,
        startDate,
        notes
      });

      res.json({ 
        message: "Invoice request submitted successfully",
        invoiceId: `INV-${Date.now()}`,
        expectedDelivery: "1-2 business days"
      });
    } catch (error: any) {
      console.error("Invoice request failed:", error);
      res.status(500).json({ 
        message: "Error processing invoice request",
        error: error.message 
      });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { 
        firstName, 
        lastName, 
        email, 
        phone, 
        company, 
        jobTitle, 
        inquiryType, 
        subject, 
        message, 
        preferredContact 
      } = req.body;

      // Store contact submission in database
      const contact = await storage.createContact({
        firstName,
        lastName,
        email,
        phone: phone || null,
        company: company || null,
        jobTitle: jobTitle || null,
        inquiryType,
        subject,
        message,
        preferredContact: preferredContact || null,
        status: "new"
      });

      console.log("Contact form stored:", contact);

      res.json({ 
        message: "Contact form submitted successfully",
        ticketId: contact.id,
        expectedResponse: "24 hours"
      });
    } catch (error: any) {
      console.error("Contact form submission failed:", error);
      res.status(500).json({ 
        message: "Error submitting contact form",
        error: error.message 
      });
    }
  });

  // API endpoints for JSON data
  // Get logos from JSON (fallback for now)
  app.get("/api/logos", async (req, res) => {
    try {
      const logos = await import("../client/src/data/logos.json");
      res.json(logos.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading logos data" });
    }
  });

  // Get testimonials from JSON (fallback for now)
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await import("../client/src/data/testimonials.json");
      res.json(testimonials.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading testimonials data" });
    }
  });

  // Get candidate stories from JSON (fallback for now)
  app.get("/api/candidate-stories", async (req, res) => {
    try {
      const stories = await import("../client/src/data/candidateStories.json");
      res.json(stories.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading candidate stories data" });
    }
  });

  // Get case studies from JSON (fallback for now)
  app.get("/api/case-studies", async (req, res) => {
    try {
      const caseStudies = await import("../client/src/data/caseStudies.json");
      res.json(caseStudies.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading case studies data" });
    }
  });

  // Get jobs from JSON (fallback for now)
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await import("../client/src/data/jobs.json");
      res.json(jobs.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading jobs data" });
    }
  });

  // Get services from JSON (fallback for now)
  app.get("/api/services", async (req, res) => {
    try {
      const services = await import("../client/src/data/services.json");
      res.json(services.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading services data" });
    }
  });

  // Get specialties from JSON (fallback for now)
  app.get("/api/specialties", async (req, res) => {
    try {
      const specialties = await import("../client/src/data/specialties.json");
      res.json(specialties.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading specialties data" });
    }
  });

  // Stripe webhook endpoint for handling payment events
  app.post("/api/stripe/webhook", async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    let event;

    try {
      // In production, you should verify the webhook signature
      event = stripe.webhooks.constructEvent(
        req.body, 
        sig, 
        process.env.STRIPE_WEBHOOK_SECRET || ""
      );
    } catch (err: any) {
      console.error(`Webhook signature verification failed:`, err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        console.log('Payment succeeded:', paymentIntent.id);
        // Update your database with successful payment
        break;
      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object;
        console.log('Payment failed:', failedPayment.id);
        // Handle failed payment
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}
