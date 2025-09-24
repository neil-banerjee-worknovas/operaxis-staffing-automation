import express from 'express';

export function createSSE(res: express.Response) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Cache-Control');
  res.flushHeaders();

  const send = (event: string, data: any) => {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  return { send, end: () => res.end() };
}

// The 17 predefined progress steps
export const PROGRESS_STEPS = [
  "Loading your resume...",
  "Parsing your resume...",
  "Identifying core sections...",
  "Identifying your work experiences...",
  "Identifying other experiences...",
  "Evaluating resume length...",
  "Identifying bullet points...",
  "Analyzing resume depth...",
  "Evaluating impact...",
  "Analyzing writing style...",
  "Identifying weak verbs...",
  "Identifying fillers...",
  "Generating suggested lines...",
  "Generating relevant metrics...",
  "Calculating scores...",
  "Personalising recommendations...",
  "Preparing report..."
] as const;

export const TOTAL_STEPS = PROGRESS_STEPS.length;

export type StepStatus = 'pending' | 'running' | 'done' | 'error';

export interface ProgressUpdate {
  index: number;
  label: string;
  status: StepStatus;
  percent: number;
}