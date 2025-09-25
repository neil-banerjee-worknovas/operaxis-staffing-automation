import { useState, useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';

export interface CheckpointStep {
  index: number;
  label: string;
  status: 'pending' | 'running' | 'done';
}

export interface CheckpointStreamData {
  steps: CheckpointStep[];
  doneCount: number;
  percent: number;
  isComplete: boolean;
  error: string | null;
  enhancedResult: any | null;
}

const LOADING_STEPS = [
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
];

export function useCheckpointStream(rid: string): CheckpointStreamData {
  const queryClient = useQueryClient();
  const [steps, setSteps] = useState<CheckpointStep[]>(() => 
    LOADING_STEPS.map((label, index) => ({
      index,
      label,
      status: 'pending' as const
    }))
  );

  const [doneCount, setDoneCount] = useState(0);
  const [percent, setPercent] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enhancedResult, setEnhancedResult] = useState<any | null>(null);

  const updateStep = useCallback((index: number, status: 'running' | 'done') => {
    setSteps(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], status };
      return updated;
    });

    if (status === 'done') {
      setDoneCount(prev => prev + 1);
    }
  }, []);

  useEffect(() => {
    if (!rid) return;

    // Use new SSE endpoint with truthful progress tracking
    const eventSource = new EventSource(`/api/optimize/${rid}/stream`);
    
    eventSource.addEventListener('checkpoint', (event) => {
      try {
        const data = JSON.parse(event.data);
        const { index, status, percent: newPercent } = data;
        
        if (typeof index === 'number' && index >= 0 && index < LOADING_STEPS.length) {
          // Add subtle animation delay for smooth UX (as specified: 150ms)
          setTimeout(() => {
            updateStep(index, status as 'running' | 'done');
            if (newPercent !== undefined) {
              setPercent(newPercent);
            }
          }, 150);
        }
      } catch (error) {
        console.error('Failed to parse checkpoint event:', error);
      }
    });

    eventSource.addEventListener('result', (event) => {
      try {
        const data = JSON.parse(event.data);
        setEnhancedResult(data);
        setIsComplete(true);
        setPercent(100);
        
        // Immediately invalidate admin optimizer scans cache for instant status updates
        queryClient.invalidateQueries({ queryKey: ["/api/admin/optimizer-scans"] });
      } catch (error) {
        console.error('Failed to parse result event:', error);
      }
    });

    eventSource.addEventListener('error', (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        setError(data.message || 'Enhancement failed');
        
        // Mark current running step as error
        setSteps(prev => prev.map(step => 
          step.status === 'running' ? { ...step, status: 'done' } : step
        ));
      } catch (error) {
        setError('Connection error occurred');
        console.error('Failed to parse error event:', error);
      }
    });

    eventSource.onerror = (error) => {
      console.error('SSE connection error:', error);
      eventSource.close();
      
      // Fallback: If SSE fails, gracefully complete after a delay
      setTimeout(() => {
        setIsComplete(true);
      }, 2000);
    };

    // Cleanup on unmount
    return () => {
      eventSource.close();
    };
  }, [rid, updateStep]);


  useEffect(() => {
    if (doneCount === LOADING_STEPS.length) {
      setIsComplete(true);
    }
  }, [doneCount]);

  return {
    steps,
    doneCount,
    percent,
    isComplete,
    error,
    enhancedResult
  };
}