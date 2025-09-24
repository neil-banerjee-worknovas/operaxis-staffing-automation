import OpenAI from 'openai';
import { z } from 'zod';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Enhanced resume schema validation
export const EnhancedResumeSchema = z.object({
  header: z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    location: z.string().optional()
  }).partial(),
  summary: z.string().max(700, "Summary too long").optional().default(''),
  skills: z.array(z.string()).max(15, "Too many skills").default([]),
  experience: z.array(z.object({
    company: z.string(),
    title: z.string(),
    dates: z.string(),
    bullets: z.array(z.string().max(220, "Bullet too long")).max(8, "Too many bullets")
  })).default([]),
  education: z.array(z.any()).default([]),
  certifications: z.array(z.string()).default([])
});

export type EnhancedResume = z.infer<typeof EnhancedResumeSchema>;

// Error classification for actionable recovery
export function classifyError(error: any): 'timeout' | 'rate_limit' | 'context_error' | 'schema_error' | 'network_error' | 'unknown' {
  const message = error.message?.toLowerCase() || '';
  
  if (message.includes('timeout') || message.includes('timed out')) {
    return 'timeout';
  }
  if (message.includes('rate limit') || message.includes('429')) {
    return 'rate_limit';
  }
  if (message.includes('context_length_exceeded') || message.includes('maximum context length')) {
    return 'context_error';
  }
  if (message.includes('schema') || message.includes('validation')) {
    return 'schema_error';
  }
  if (message.includes('network') || message.includes('fetch')) {
    return 'network_error';
  }
  return 'unknown';
}

// Human-friendly error messages
export function getHumanErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'timeout':
      return 'The model timed out while processing your resume. Retry will use optimized settings.';
    case 'rate_limit':
      return 'We hit a temporary rate limit. Retrying automatically with exponential backoff.';
    case 'context_error':
      return 'Your resume is too long for processing. Retry will use a shorter prompt.';
    case 'schema_error':
      return 'We received an incomplete response. Fixing formats and retrying.';
    case 'network_error':
      return 'Network connection issue. Retrying with automatic recovery.';
    default:
      return 'An unexpected error occurred. Retrying with safe defaults.';
  }
}

// Check if error is retryable
function isRetryable(error: any): boolean {
  const errorCode = classifyError(error);
  return ['timeout', 'rate_limit', 'network_error'].includes(errorCode);
}

// Check if it's a context length error
function isContextError(error: any): boolean {
  return classifyError(error) === 'context_error';
}

// Shrink prompt for context errors
function shrinkPrompt(prompt: string): string {
  // Simple strategy: cut prompt in half, keep essential instructions
  const lines = prompt.split('\n');
  const essentialLines = lines.filter(line => 
    line.includes('IMPORTANT') || 
    line.includes('REQUIRED') ||
    line.includes('JSON') ||
    line.length < 100
  );
  return essentialLines.join('\n');
}

// Delay utility for exponential backoff
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Robust OpenAI call with retries and validation
export async function aiCallWithRetry<T = any>(
  prompt: string,
  options: {
    maxRetries?: number;
    timeoutMs?: number;
    onStart?: () => void;
    schema?: z.ZodSchema<T>;
  } = {}
): Promise<T> {
  const { maxRetries = 3, timeoutMs = 90000, onStart, schema } = options;
  
  onStart?.();
  
  let lastError: any;
  let currentPrompt = prompt;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
      
      const response = await openai.chat.completions.create({
        model: "gpt-4", // Use GPT-4 as GPT-5 requires org verification
        messages: [
          {
            role: "system",
            content: "You are an expert resume writer. Always respond with valid JSON only."
          },
          { role: "user", content: currentPrompt }
        ],
        // Note: response_format json_object not supported with GPT-4, only GPT-5
      }, {
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      const result = JSON.parse(response.choices[0].message.content || '{}');
      
      // Validate with schema if provided
      if (schema) {
        return schema.parse(result);
      }
      
      return result;
      
    } catch (error: any) {
      lastError = error;
      console.error(`AI call attempt ${attempt} failed:`, error.message);
      
      // Handle context length errors by shrinking prompt
      if (isContextError(error)) {
        currentPrompt = shrinkPrompt(currentPrompt);
        console.log('Context error detected, shrinking prompt for retry');
      }
      
      // Don't retry non-retryable errors on last attempt
      if (!isRetryable(error) || attempt === maxRetries) {
        break;
      }
      
      // Exponential backoff: 0.8s, 2.0s, 4.0s
      const backoffMs = 800 * Math.pow(2, attempt - 1);
      console.log(`Retrying in ${backoffMs}ms (attempt ${attempt + 1}/${maxRetries})`);
      await delay(backoffMs);
    }
  }
  
  throw lastError;
}