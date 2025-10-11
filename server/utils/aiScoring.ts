import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ScoringBreakdown {
  technicalSkills: { score: number; maxScore: number; feedback: string };
  experienceLevel: { score: number; maxScore: number; feedback: string };
  requirementsCoverage: { score: number; maxScore: number; feedback: string };
  jobTypeCompatibility: { score: number; maxScore: number; feedback: string };
  industryFit: { score: number; maxScore: number; feedback: string };
}

interface ScoringResult {
  overallScore: number;
  breakdown: ScoringBreakdown;
  insights: string;
}

export async function scoreCandidate(
  resumeText: string,
  jobDescription: string,
  jobRequirements: string[],
  jobIndustry?: string
): Promise<ScoringResult> {
  try {
    const industryContext = jobIndustry 
      ? `\n\nIndustry Context: This is a ${jobIndustry} position. Consider industry-specific skills, certifications, compliance knowledge, and domain expertise relevant to ${jobIndustry} when scoring.` 
      : '';

    const prompt = `You are an expert ATS (Applicant Tracking System) and recruitment specialist. Analyze the candidate's resume against the job description and provide a detailed scoring.

**Job Description:**
${jobDescription}

**Key Requirements:**
${jobRequirements.map((req, i) => `${i + 1}. ${req}`).join('\n')}
${industryContext}

**Candidate Resume:**
${resumeText}

**Scoring Criteria:**
1. Technical Skills Match (40 points max) - How well do their technical skills align with the role?
2. Experience Level (25 points max) - Does their experience level and years match the seniority required?
3. Requirements Coverage (20 points max) - How many key requirements do they meet?
4. Job Type Compatibility (10 points max) - Are they suitable for the job type (remote/hybrid/onsite, contract/full-time)?
5. Industry Fit (5 points max) - Do they have relevant industry experience and domain knowledge?

Provide your analysis in JSON format with this exact structure:
{
  "overallScore": <number 0-100>,
  "breakdown": {
    "technicalSkills": {
      "score": <number 0-40>,
      "maxScore": 40,
      "feedback": "<detailed analysis of their technical skills match>"
    },
    "experienceLevel": {
      "score": <number 0-25>,
      "maxScore": 25,
      "feedback": "<analysis of experience level and years>"
    },
    "requirementsCoverage": {
      "score": <number 0-20>,
      "maxScore": 20,
      "feedback": "<which requirements they meet/miss>"
    },
    "jobTypeCompatibility": {
      "score": <number 0-10>,
      "maxScore": 10,
      "feedback": "<suitability for the job type>"
    },
    "industryFit": {
      "score": <number 0-5>,
      "maxScore": 5,
      "feedback": "<industry experience and domain knowledge>"
    }
  },
  "insights": "<A comprehensive 2-3 sentence summary with hiring recommendation. If industry-specific, highlight relevant domain expertise, certifications, or compliance knowledge.>"
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert ATS and recruitment specialist. Analyze candidates objectively and provide detailed, actionable insights. Always respond with valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    // Validate and return the result
    return {
      overallScore: Math.min(100, Math.max(0, result.overallScore || 0)),
      breakdown: result.breakdown || {
        technicalSkills: { score: 0, maxScore: 40, feedback: "Unable to analyze" },
        experienceLevel: { score: 0, maxScore: 25, feedback: "Unable to analyze" },
        requirementsCoverage: { score: 0, maxScore: 20, feedback: "Unable to analyze" },
        jobTypeCompatibility: { score: 0, maxScore: 10, feedback: "Unable to analyze" },
        industryFit: { score: 0, maxScore: 5, feedback: "Unable to analyze" }
      },
      insights: result.insights || "Unable to generate insights for this candidate."
    };
  } catch (error: any) {
    console.error("Error scoring candidate:", error);
    throw new Error(`AI scoring failed: ${error.message}`);
  }
}
