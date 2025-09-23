import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Upload, X, FileText, Sparkles, CheckCircle, Activity, XCircle } from "lucide-react";
import Button from "@/components/ui/button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";

// Motion preferences utility
const useReducedMotion = () => {
  const [reducedMotion, setReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  return reducedMotion;
};

const ParallaxHero = () => {
  return (
    <motion.div 
      className="relative min-h-[50vh] bg-brand-900 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Static subtle blue radial background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: "radial-gradient(circle at center, rgba(36, 107, 253, 0.15), transparent 70%)"
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-4 max-w-4xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            AI CareerOptimizer
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Ensure your resume passes Applicant Tracking Systems with dynamic AI evaluation
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
};

const AnimatedDropzone = ({ onFileSelect, selectedFile, onRemoveFile }: {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onRemoveFile: () => void;
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (isValidFileType(file)) {
        onFileSelect(file);
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const isValidFileType = (file: File): boolean => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    return allowedTypes.includes(file.type);
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="max-w-md mx-auto"
    >
      <motion.div
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300
          ${isDragOver 
            ? 'border-wn-blue bg-wn-mute' 
            : selectedFile 
              ? 'border-wn-blue bg-white'
              : 'border-wn-blue bg-white hover:bg-wn-mute/50'
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          onChange={handleFileInputChange}
          className="hidden"
          data-testid="input-file"
        />

        {selectedFile ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-center gap-3">
              <FileText className="h-8 w-8 text-wn-green" />
              <div className="text-left">
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onRemoveFile}
                className="ml-auto"
                data-testid="button-remove-file"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            className="space-y-4"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Upload className="h-12 w-12 mx-auto text-wn-blue" />
            </motion.div>
            
            <div>
              <p className="text-lg font-medium text-wn-text mb-2">
                Drag & drop your resume here
              </p>
              <p className="text-sm text-wn-subtle mb-4">
                Supports PDF, DOCX, and TXT files
              </p>
              
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary"
                data-testid="button-upload"
              >
                <Upload className="h-4 w-4 mr-2" />
                Choose File
              </Button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

const AnalyzeButton = ({ 
  onClick, 
  disabled, 
  isLoading 
}: { 
  onClick: () => void; 
  disabled: boolean; 
  isLoading: boolean; 
}) => {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="text-center mt-8"
    >
      <Button
        onClick={onClick}
        disabled={disabled || isLoading}
        size="lg"
        className="btn-primary px-8 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        data-testid="button-analyze"
      >
        {isLoading ? (
          <motion.div className="flex items-center gap-2">
            <motion.div
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <span>Analyzing...</span>
          </motion.div>
        ) : (
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles className="h-5 w-5" />
            <span>Analyze Resume</span>
          </motion.div>
        )}
      </Button>
    </motion.div>
  );
};

const ProgressTopBar = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: isVisible ? 1 : 0 }}
      className="fixed top-0 left-0 right-0 h-1 bg-wn-blue z-50 origin-left"
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  );
};

// Analysis steps for real-time progress tracking (17 steps as specified)
const ANALYSIS_STEPS = [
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

const StepByStepLoader = ({ currentStep, progress }: { 
  currentStep: number; 
  progress: number; 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
      role="alertdialog"
      aria-live="polite"
      aria-labelledby="analysis-title"
      aria-describedby="analysis-progress"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 max-w-lg w-full mx-4 max-h-[80vh]"
      >
        {/* AI Brain Icon */}
        <motion.div
          className="w-12 h-12 mx-auto mb-4 bg-wn-blue/10 rounded-full flex items-center justify-center"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Activity className="w-6 h-6 text-wn-blue" />
        </motion.div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <motion.div
            className="bg-wn-blue h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>

        {/* Analysis Title */}
        <h2 id="analysis-title" className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-2">
          Analyzing your resume
        </h2>

        {/* Step Counter */}
        <div id="analysis-progress" className="text-center text-sm text-gray-500 mb-4">
          Step {currentStep + 1} of {ANALYSIS_STEPS.length}
        </div>

        {/* Screen Reader Announcement */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Step {currentStep + 1} of {ANALYSIS_STEPS.length}: {ANALYSIS_STEPS[currentStep] || 'Processing...'}
        </div>

        {/* Scrolling Steps List */}
        <div className="h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          <div className="space-y-3 pr-2">
            {ANALYSIS_STEPS.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, x: -20 }}
                animate={{ 
                  opacity: index <= currentStep ? 1 : 0.3, 
                  y: 0, 
                  x: 0 
                }}
                transition={{ 
                  delay: index <= currentStep ? index * 0.08 : 0,
                  duration: 0.6,
                  ease: "easeInOut"
                }}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-500 ease-in-out ${
                  index <= currentStep 
                    ? 'bg-wn-blue/5 border border-wn-blue/20' 
                    : 'bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600'
                }`}
              >
                {index < currentStep ? (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, ease: "backOut" }}
                  >
                    <CheckCircle className="w-5 h-5 text-wn-green flex-shrink-0" />
                  </motion.div>
                ) : index === currentStep ? (
                  <motion.div
                    className="w-5 h-5 border-2 border-wn-blue border-t-transparent rounded-full flex-shrink-0"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-500 rounded-full flex-shrink-0" />
                )}
                <span className={`text-sm font-medium ${
                  index <= currentStep 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {step}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Honest Error Screen (no retry gimmicks, just server truth)
const AnalysisErrorScreen = ({ 
  errorMessage, 
  onClose, 
  onTryAgain 
}: { 
  errorMessage: string; 
  onClose: () => void; 
  onTryAgain: () => void; 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
      role="alertdialog"
      aria-live="polite"
      aria-labelledby="error-title"
      aria-describedby="error-message"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-lg w-full mx-4"
      >
        {/* Error Icon */}
        <div className="w-16 h-16 mx-auto mb-6 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center">
          <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>

        {/* Error Title */}
        <h2 id="error-title" className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-4">
          Analysis failed
        </h2>

        {/* Error Message */}
        <p id="error-message" className="text-gray-600 dark:text-gray-300 text-center mb-8 leading-relaxed">
          {errorMessage}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center">
          <Button 
            variant="outline" 
            onClick={onClose}
            data-testid="button-close-error"
          >
            Close
          </Button>
          <Button 
            onClick={onTryAgain}
            data-testid="button-try-again"
            className="bg-wn-blue hover:bg-wn-blue/90"
          >
            Try again
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function AICareerOptimizer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnalysisStep, setCurrentAnalysisStep] = useState(0);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [errorState, setErrorState] = useState<{
    hasError: boolean;
    message: string;
  }>({ hasError: false, message: '' });
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  // Error screen handlers
  const handleCloseError = () => {
    setErrorState({ hasError: false, message: '' });
    setIsLoading(false);
    setCurrentAnalysisStep(0);
    setAnalysisProgress(0);
  };

  const handleTryAgain = () => {
    setErrorState({ hasError: false, message: '' });
    setIsLoading(false);
    setCurrentAnalysisStep(0);
    setAnalysisProgress(0);
    // Re-trigger analysis if file is selected
    if (selectedFile) {
      handleAnalyze();
    }
  };

  // Real progress tracking via Server-Sent Events
  const trackAnalysisProgress = async (rid: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const eventSource = new EventSource(`/api/optimizer/stream?rid=${rid}`);
      let completedSteps = 0;
      const stepStates: { [key: number]: 'pending' | 'running' | 'done' | 'error' } = {};
      
      // Initialize all steps as pending
      for (let i = 0; i < ANALYSIS_STEPS.length; i++) {
        stepStates[i] = 'pending';
      }

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'connected') {
            console.log('SSE connected for RID:', data.rid);
            return;
          }

          const { index, status } = data;
          
          if (index >= 0 && index < ANALYSIS_STEPS.length) {
            stepStates[index] = status;
            
            if (status === 'running') {
              // Add smooth buffer time before showing step as running
              setTimeout(() => {
                setCurrentAnalysisStep(index);
              }, 200);
            } else if (status === 'done') {
              // Add smooth buffer time before updating progress
              setTimeout(() => {
                completedSteps = Object.values(stepStates).filter(s => s === 'done').length;
                setAnalysisProgress((completedSteps / ANALYSIS_STEPS.length) * 100);
                
                // If all steps are complete, resolve with a final buffer
                if (completedSteps === ANALYSIS_STEPS.length) {
                  setTimeout(() => {
                    eventSource.close();
                    resolve();
                  }, 500); // Final buffer before completion
                }
              }, 400);
            } else if (status === 'error') {
              eventSource.close();
              reject(new Error(data.message || 'Analysis step failed'));
            }
          }
        } catch (error) {
          console.error('Error parsing SSE data:', error);
        }
      };

      eventSource.onerror = (error) => {
        console.error('SSE connection error:', error);
        eventSource.close();
        reject(new Error('Connection to progress stream failed'));
      };

      // Timeout after 2 minutes if no progress
      setTimeout(() => {
        if (completedSteps < ANALYSIS_STEPS.length) {
          eventSource.close();
          reject(new Error('Analysis timeout - no progress received'));
        }
      }, 120000);
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast({
        title: "File Required",
        description: "Please select a file to analyze",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setCurrentAnalysisStep(0);
    setAnalysisProgress(0);

    try {
      // Phase 1: Upload file to get RID
      const formData = new FormData();
      formData.append('file', selectedFile);

      const uploadResponse = await fetch('/api/optimizer/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json().catch(() => ({ message: 'Upload failed' }));
        throw new Error(errorData.message || 'Upload failed');
      }

      const uploadResult = await uploadResponse.json();
      const rid = uploadResult.rid;

      if (!rid) {
        throw new Error('Upload failed: no RID returned');
      }

      // Phase 2: Start progress tracking via SSE
      const progressPromise = trackAnalysisProgress(rid);

      // Phase 3: Start analysis (this will send progress events)
      const analysisResponse = await fetch(`/api/optimizer/analyze/${rid}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobDescription: undefined // Add job description support later
        }),
      });

      if (!analysisResponse.ok) {
        const errorData = await analysisResponse.json().catch(() => ({ message: 'Analysis failed' }));
        throw new Error(errorData.message || 'Analysis failed');
      }

      const analysisResult = await analysisResponse.json();
      
      // Wait for progress tracking to complete
      await progressPromise;

      if (analysisResult.rid) {
        // Store results in sessionStorage for the results page to access
        sessionStorage.setItem(`optimizer_results_${analysisResult.rid}`, JSON.stringify(analysisResult));
        
        // Navigate to results page with the RID
        navigate(`/optimizer/results?rid=${analysisResult.rid}`);
      } else if (analysisResult.documentType === "other") {
        // Handle document rejection
        setErrorState({
          hasError: true,
          message: analysisResult.message || "Please upload a resume (PDF/DOCX/TXT)."
        });
        setIsLoading(false);
      } else {
        throw new Error('Invalid response from analysis');
      }
    } catch (error: any) {
      console.error('Analysis error:', error);
      
      // Show honest error screen with server message (no retry gimmicks)
      const errorMessage = error.message || "There was an error analyzing your resume. Please try again.";
      
      setErrorState({
        hasError: true,
        message: errorMessage
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProgressTopBar isVisible={isLoading} />
      
      {/* Step-by-Step Loading Animation */}
      <AnimatePresence>
        {isLoading && !errorState.hasError && (
          <StepByStepLoader
            currentStep={currentAnalysisStep}
            progress={analysisProgress}
          />
        )}
      </AnimatePresence>

      {/* Honest Error Screen */}
      <AnimatePresence>
        {errorState.hasError && (
          <AnalysisErrorScreen
            errorMessage={errorState.message}
            onClose={handleCloseError}
            onTryAgain={handleTryAgain}
          />
        )}
      </AnimatePresence>
      
      <ParallaxHero />
      
      <motion.main 
        className="container mx-auto px-4 py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Upload Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
            <AnimatedDropzone
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              onRemoveFile={handleRemoveFile}
            />
            
            {selectedFile && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 p-4 bg-wn-green/10 rounded-lg border border-wn-green/20"
              >
                <p className="text-sm text-wn-green text-center">
                  ✅ File ready for analysis
                </p>
              </motion.div>
            )}

            <AnalyzeButton
              onClick={handleAnalyze}
              disabled={!selectedFile}
              isLoading={isLoading}
            />
          </div>
        </motion.div>
      </motion.main>

      <Footer />
    </div>
  );
}