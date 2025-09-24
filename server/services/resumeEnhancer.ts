import { z } from 'zod';
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Helper function to call OpenAI with proper error handling
async function callOpenAI(params: {
  model: string;
  messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[];
  temperature?: number;
  max_tokens?: number;
}): Promise<string> {
  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const completion = await openai.chat.completions.create({
      model: "gpt-4", // Use GPT-4 as GPT-5 requires org verification
      messages: params.messages,
      max_tokens: params.max_tokens || 2000,
      temperature: params.temperature || 0.1
      // Note: response_format json_object not supported with GPT-4, only GPT-5
    });

    return completion.choices[0]?.message?.content || '';
  } catch (error) {
    throw new Error(`OpenAI API error: ${error}`);
  }
}

// Schema for structured resume data
export const ResumeDataSchema = z.object({
  header: z.object({
    name: z.string(),
    location: z.string().optional(),
    phone: z.string(),
    email: z.string(),
    linkedin: z.string().optional()
  }),
  summary: z.string().max(550, "Summary must be ≤550 characters"),
  skills: z.array(z.string()).max(15, "Skills must be ≤15 items"),
  experience: z.array(z.object({
    company: z.string(),
    location: z.string().optional(),
    title: z.string(),
    dates: z.string(),
    bullets: z.array(z.string()).min(3).max(6)
  })),
  education: z.array(z.object({
    school: z.string(),
    degree: z.string().optional(),
    year: z.string().optional()
  })),
  certifications: z.array(z.string()).optional()
});

export type ResumeData = z.infer<typeof ResumeDataSchema>;

const SYSTEM_PROMPT = `You are a resume optimization engine for WorkNovas. 
Goal: Produce a clean, ATS-friendly, high-impact resume that fits the WorkNovas template exactly and scores ≥90 on Impact(40)/Brevity(20)/Style(20)/Keywords(20).

Hard rules:
- Do NOT invent employers, dates, titles, or metrics that are not implied by the original.
- Prefer outcomes, scope, scale, speed, reliability, quality. Use numbers only when present or strongly implied.
- Keep bullets ≤ two lines at ~90 characters/line. Start with strong verbs. Use active voice.
- Current role: present tense. Past roles: past tense. Avoid weak openers ("responsible for", "helped").
- Skills: ≤ 15, grouped for the role's domain. No buzzword stuffing.
- Summary: 3–4 lines max, outcome-led (who you are, what you've done, what you bring).

Output ONLY valid JSON in this schema:

{
  "header": {
    "name": "string",
    "location": "string",
    "phone": "string", 
    "email": "string",
    "linkedin": "string (optional)"
  },
  "summary": "string (<= 550 chars, 3–4 lines at render)",
  "skills": ["string", "... (<= 15 items)"],
  "experience": [
    {
      "company": "string",
      "location": "string (optional)",
      "title": "string", 
      "dates": "string",
      "bullets": [
        "string (<= 2 lines at ~90 chars, strong verb, outcome/metric/scope)",
        "... (3–6 bullets)"
      ]
    }
  ],
  "education": [
    {"school":"string", "degree":"string (optional)", "year":"string (optional)"}
  ],
  "certifications": ["string", "... (optional)"]
}

Rendering constraints:
- Keep plain text only (no markdown, no emojis, no ASCII art).
- Do not include headings like "Experience" inside bullets; the renderer supplies section titles.
- Use en dashes (–) for ranges inside strings, not hyphen spam.`;

export async function generateStructuredResume(originalText: string): Promise<ResumeData> {
  const userPrompt = `Please enhance this resume into the structured JSON format:

${originalText}

Remember to follow all the rules: no fabricated data, strong verbs, outcome-focused bullets, ≤15 skills, ≤550 char summary.`;

  const response = await callOpenAI({
    model: "gpt-4",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    temperature: 0.3,
    max_tokens: 2000
  });

  let parsedData;
  try {
    // Clean the response to ensure it's valid JSON
    const cleanedResponse = response.trim().replace(/```json\n?/, '').replace(/```\n?$/, '');
    parsedData = JSON.parse(cleanedResponse);
  } catch (error) {
    throw new Error(`Failed to parse AI response as JSON: ${error}`);
  }

  // Validate against schema
  try {
    return ResumeDataSchema.parse(parsedData);
  } catch (error) {
    throw new Error(`Generated resume doesn't match required schema: ${error}`);
  }
}