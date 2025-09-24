import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Activity } from 'lucide-react';

// Resume analysis steps
const LOADING_STEPS = [
  "Loading your resume...",
  "Parsing your resume...", 
  "Identifying core sections...",
  "Identifying your work experiences...",
  "Identifying other experiences...",
  "Evaluating resume length...",
  "Identifying bullet points...",
  "Analyzing resume depth..."
];

type StepState = 'pending' | 'running' | 'done';

interface StepItemProps {
  label: string;
  state: StepState;
  index: number;
}

const StepItem = ({ label, state, index }: StepItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="flex items-center gap-3 p-3 bg-blue-50 rounded-full mb-2"
      data-testid={`step-item-${index}`}
    >
      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
        {state === 'done' && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
          >
            <Check className="w-4 h-4 text-white" />
          </motion.div>
        )}
        {state === 'running' && (
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center relative">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-2 h-2 bg-white rounded-full"
            />
            <motion.span
              className="absolute -right-6 text-blue-500 text-sm font-medium"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ...
            </motion.span>
          </div>
        )}
        {state === 'pending' && (
          <div className="w-6 h-6 bg-gray-300 rounded-full" />
        )}
      </div>
      <span className="text-gray-800 text-sm font-medium">{label}</span>
    </motion.div>
  );
};

interface StepperLoadingScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
  autoProgress?: boolean;
  progressInterval?: number;
}

export default function StepperLoadingScreen({ 
  isVisible, 
  onComplete, 
  autoProgress = true, 
  progressInterval = 1500 
}: StepperLoadingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepStates, setStepStates] = useState<StepState[]>(
    Array(LOADING_STEPS.length).fill('pending')
  );
  const [progress, setProgress] = useState(30);

  useEffect(() => {
    if (!isVisible || !autoProgress) return;

    const timer = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        
        // Mark current step as done and next as running
        setStepStates(prevStates => {
          const newStates = [...prevStates];
          if (prev < LOADING_STEPS.length) {
            newStates[prev] = 'done';
          }
          if (nextStep < LOADING_STEPS.length) {
            newStates[nextStep] = 'running';
          }
          return newStates;
        });

        // Update progress bar
        const progressPercentage = Math.min(100, ((nextStep + 1) / LOADING_STEPS.length) * 100);
        setProgress(progressPercentage);

        // Complete when all steps are done
        if (nextStep >= LOADING_STEPS.length) {
          setTimeout(() => {
            onComplete?.();
          }, 1000);
          return prev;
        }

        return nextStep;
      });
    }, progressInterval);

    // Set first step as running
    setStepStates(prev => {
      const newStates = [...prev];
      newStates[0] = 'running';
      return newStates;
    });

    return () => clearInterval(timer);
  }, [isVisible, autoProgress, progressInterval, onComplete]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        data-testid="stepper-loading-screen"
      >
        {/* Semi-transparent dark overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        
        {/* Centered white modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative bg-white rounded-lg shadow-2xl w-full max-w-md p-6"
          data-testid="loading-modal"
        >
          {/* Pulse icon at top */}
          <div className="flex justify-center mb-4">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center"
            >
              <Activity className="w-6 h-6 text-blue-500" />
            </motion.div>
          </div>

          {/* Thin horizontal progress bar */}
          <div className="mb-6">
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500 rounded-full"
                initial={{ width: "30%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
            Analyzing your resume
          </h2>

          {/* Step counter subtitle */}
          <p className="text-sm text-gray-500 text-center mb-6">
            Step {Math.min(currentStep + 1, LOADING_STEPS.length)} of {LOADING_STEPS.length}
          </p>

          {/* Steps list */}
          <div className="space-y-2">
            {LOADING_STEPS.map((step, index) => (
              <StepItem
                key={index}
                label={step}
                state={stepStates[index]}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}