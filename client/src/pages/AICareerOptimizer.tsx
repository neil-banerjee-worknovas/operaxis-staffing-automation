import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Upload, X, FileText, Sparkles } from "lucide-react";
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
  const reducedMotion = useReducedMotion();
  
  return (
    <motion.div 
      className="relative min-h-[50vh] bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.3 : 1 }}
    >
      {/* Animated background particles - disabled for reduced motion */}
      {!reducedMotion && (
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      {/* Gradient overlay - simplified for reduced motion */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20"
        animate={!reducedMotion ? {
          background: [
            "linear-gradient(45deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2))",
            "linear-gradient(225deg, rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2))",
            "linear-gradient(45deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2))"
          ]
        } : {}}
        transition={!reducedMotion ? { duration: 8, repeat: Infinity } : {}}
      />

      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            AI Career 
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 ml-4"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Optimizer
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Upload your resume to get an animated, AI-powered readiness check.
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
          relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300
          ${isDragOver 
            ? 'bg-blue-50 dark:bg-blue-900/20' 
            : selectedFile 
              ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
              : 'hover:bg-white dark:bg-gray-800'
          }
        `}
        style={{
          borderColor: isDragOver || selectedFile ? (selectedFile ? '#4ade80' : '#246BFD') : '#246BFD'
        }}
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
              <FileText className="h-8 w-8 text-green-500" />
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
              <Upload className="h-12 w-12 mx-auto" style={{ color: '#246BFD' }} />
            </motion.div>
            
            <div>
              <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Drag & drop your resume here
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Supports PDF, DOCX, and TXT files
              </p>
              
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="text-white"
                style={{ backgroundColor: '#246BFD' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1E5AE8'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#246BFD'}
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
        className="text-white disabled:bg-gray-400 px-8 py-4 text-lg font-semibold"
        style={{ backgroundColor: disabled || isLoading ? '#9CA3AF' : '#246BFD' }}
        onMouseEnter={(e) => {
          if (!disabled && !isLoading) {
            e.currentTarget.style.backgroundColor = '#1E5AE8';
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled && !isLoading) {
            e.currentTarget.style.backgroundColor = '#246BFD';
          }
        }}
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
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
      style={{ backgroundColor: '#246BFD' }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  );
};

export default function AICareerOptimizer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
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

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch('/api/optimizer/analyze', {
        method: 'POST',
        body: formData,
      });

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
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProgressTopBar isVisible={isLoading} />
      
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
                className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800"
              >
                <p className="text-sm text-green-700 dark:text-green-300 text-center">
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