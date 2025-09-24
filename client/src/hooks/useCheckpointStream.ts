import { useState, useEffect, useCallback } from 'react';

export interface CheckpointStep {
  index: number;
  label: string;
  status: 'pending' | 'running' | 'done';
}

export interface CheckpointStreamData {
  steps: CheckpointStep[];
  doneCount: number;
  isComplete: boolean;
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
  const [steps, setSteps] = useState<CheckpointStep[]>(() => 
    LOADING_STEPS.map((label, index) => ({
      index,
      label,
      status: 'pending' as const
    }))
  );

  const [doneCount, setDoneCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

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

    // Real SSE implementation for truthful progress tracking
    const eventSource = new EventSource(`/api/optimizer/progress/${rid}`);
    
    eventSource.addEventListener('checkpoint', (event) => {
      try {
        const data = JSON.parse(event.data);
        const { index, status } = data;
        
        if (typeof index === 'number' && index >= 0 && index < LOADING_STEPS.length) {
          // Add subtle animation delay for smooth UX (as specified: 120-180ms)
          setTimeout(() => {
            updateStep(index, status as 'running' | 'done');
          }, 150);
        }
      } catch (error) {
        console.error('Failed to parse checkpoint event:', error);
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
    isComplete
  };
}