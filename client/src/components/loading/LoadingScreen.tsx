import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { useCheckpointStream } from '@/hooks/useCheckpointStream';

// Loading steps as specified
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

type StepState = 'pending' | 'running' | 'done';

interface StepRowProps {
  index: number;
  label: string;
  state: StepState;
}

const StepRow = ({ index, label, state }: StepRowProps) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: index * 0.02 }}
      className="flex items-center gap-4 py-2 px-1"
    >
      <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center relative">
        {state === 'pending' && (
          <div className="w-6 h-6 rounded-full border-2 border-white/20" />
        )}
        {state === 'running' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            className="w-6 h-6 rounded-full border-2 border-wn-blueSoft border-t-transparent"
          />
        )}
        {state === 'done' && (
          <motion.div
            initial={{ scale: 0.94 }}
            animate={{ scale: 1.0 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="w-6 h-6 rounded-full bg-wn-blue flex items-center justify-center shadow-wn-done"
          >
            <Check className="w-3.5 h-3.5 text-white" />
          </motion.div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white/90 tracking-wide leading-relaxed">
          {label}
          {state === 'running' && (
            <motion.span
              className="ml-1 inline-block w-3"
              animate={{ width: ["0.6em", "1.2em", "0em"] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            >
              ...
            </motion.span>
          )}
        </p>
      </div>
      
      {index < LOADING_STEPS.length - 1 && (
        <div className="absolute left-11 -bottom-2 w-full h-px bg-white/5" />
      )}
    </motion.li>
  );
};

interface ProgressBarProps {
  value: number;
  max: number;
}

const ProgressBar = ({ value, max, percent: actualPercent }: ProgressBarProps & { percent: number }) => {
  // Use actual SSE percent for truthful progress tracking
  const percentage = Math.min(100, actualPercent || (value / max) * 100);
  
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-white/60">Progress {Math.round(percentage)}% — Step {value} of {max}</span>
        <span className="text-sm text-white/60">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-wn-blueSoft to-wn-blue rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.42, ease: "cubic-bezier(.2,.8,.2,1)" }}
        />
      </div>
    </div>
  );
};

interface LoadingScreenProps {
  rid: string;
  onComplete?: () => void;
  onError?: (error: string) => void;
  total?: number;
}

export default function LoadingScreen({ rid, onComplete, onError, total = 17 }: LoadingScreenProps) {
  const { steps, doneCount, percent, isComplete, error, enhancedResult } = useCheckpointStream(rid);

  // Handle completion and errors
  useEffect(() => {
    if (error && onError) {
      onError(error);
      return;
    }

    if (isComplete && onComplete) {
      // Brief delay before calling onComplete for smooth UX
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isComplete, error, onComplete, onError]);


  return (
    <div className="min-h-screen relative overflow-hidden bg-wn-navy">
      {/* Radial spotlight background */}
      <div 
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(800px 500px at 50% 35%, rgba(96,165,250,.10), transparent)'
        }}
      />
      
      <div className="relative flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-8"
          role="status"
          aria-live="polite"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-2xl font-semibold text-white/90 mb-2">
                Analyzing Your Resume
              </h1>
              <p className="text-white/60">
                Our AI is carefully reviewing your resume using advanced algorithms
              </p>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <ProgressBar value={doneCount} max={total} percent={percent} />

          {/* Steps List */}
          <ul className="mt-8 space-y-1 relative">
            <AnimatePresence mode="sync">
              {steps.map((step, index) => (
                <StepRow
                  key={index}
                  index={index}
                  label={step.label}
                  state={step.status}
                />
              ))}
            </AnimatePresence>
          </ul>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 pt-6 border-t border-white/5 text-center"
          >
            <p className="text-xs text-white/40">
              This process typically takes 1-2 minutes
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}