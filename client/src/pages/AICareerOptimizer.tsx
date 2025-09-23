import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Upload, X, FileText, Sparkles, CheckCircle, Activity } from "lucide-react";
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

// Analysis steps for step-by-step simulation (18 steps as specified)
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
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4"
      >
        {/* AI Brain Icon */}
        <motion.div
          className="w-16 h-16 mx-auto mb-6 bg-wn-blue/10 rounded-full flex items-center justify-center"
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
          <Activity className="w-8 h-8 text-wn-blue" />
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

        {/* Current Step Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              AI Career Optimizer
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {ANALYSIS_STEPS[currentStep] || "Processing..."}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Step Counter */}
        <div className="mt-4 text-center text-sm text-gray-500">
          Step {currentStep + 1} of {ANALYSIS_STEPS.length}
        </div>

        {/* Completed Steps Preview */}
        <div className="mt-6 space-y-2">
          {ANALYSIS_STEPS.slice(0, Math.min(currentStep + 1, 5)).map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-sm"
            >
              {index < currentStep ? (
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
              ) : index === currentStep ? (
                <motion.div
                  className="w-4 h-4 border-2 border-wn-blue border-t-transparent rounded-full flex-shrink-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0" />
              )}
              <span className={
                index < currentStep 
                  ? "text-green-600 dark:text-green-400" 
                  : index === currentStep 
                    ? "text-wn-blue font-medium" 
                    : "text-gray-400"
              }>
                {step}
              </span>
            </motion.div>
          ))}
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
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  // Simulate step-by-step analysis with realistic timing
  const simulateAnalysisSteps = async (): Promise<void> => {
    return new Promise((resolve) => {
      let stepIndex = 0;
      
      const nextStep = () => {
        if (stepIndex < ANALYSIS_STEPS.length) {
          setCurrentAnalysisStep(stepIndex);
          setAnalysisProgress((stepIndex / ANALYSIS_STEPS.length) * 100);
          
          // Variable timing: 1-2 seconds per step (consistent for all steps)
          const stepDuration = Math.random() * 1000 + 1000; // 1000-2000ms range
          
          setTimeout(() => {
            stepIndex++;
            if (stepIndex < ANALYSIS_STEPS.length) {
              nextStep();
            } else {
              // Final step - complete
              setAnalysisProgress(100);
              setTimeout(resolve, 500);
            }
          }, stepDuration);
        }
      };
      
      nextStep();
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
      // Start the step-by-step simulation
      const simulationPromise = simulateAnalysisSteps();
      
      // Start the actual API call
      const formData = new FormData();
      formData.append('file', selectedFile);

      const apiPromise = fetch('/api/optimizer/analyze', {
        method: 'POST',
        body: formData,
      });

      // Wait for both simulation and API call to complete
      // Ensure simulation runs for at least the minimum time
      const [, response] = await Promise.all([simulationPromise, apiPromise]);

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const result = await response.json();
      
      // Store results in sessionStorage for the results page to access
      sessionStorage.setItem(`optimizer_results_${result.rid}`, JSON.stringify(result));
      
      // Navigate to results page with the RID
      navigate(`/optimizer/results?rid=${result.rid}`);
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis Failed",
        description: "There was an error analyzing your resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setCurrentAnalysisStep(0);
      setAnalysisProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProgressTopBar isVisible={isLoading} />
      
      {/* Step-by-Step Loading Animation */}
      <AnimatePresence>
        {isLoading && (
          <StepByStepLoader
            currentStep={currentAnalysisStep}
            progress={analysisProgress}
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