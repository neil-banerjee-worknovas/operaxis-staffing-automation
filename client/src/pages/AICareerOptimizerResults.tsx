import { useState, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { FloatingCompareOverlay } from "@/components/preview/FloatingCompareOverlay";
import { A4Page } from "@/components/preview/A4Page";
import { EnhancedContentTemplate } from "@/components/preview/EnhancedContentTemplate";
import { useCheckpointStream } from "@/hooks/useCheckpointStream";
import { useLocation, useParams } from "wouter";
import { Share2, RotateCcw, CheckCircle, AlertTriangle, Users, Star, BarChart3, FileText, Eye, Target, Lightbulb, TrendingUp, Copy, Edit3, Lock, CreditCard, Download, TrendingDown, Wand2, Loader2, Maximize2 } from "lucide-react";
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

// Animated score counter component
const ScoreCounter = ({ value, duration = 2, reducedMotion = false }: { value: number; duration?: number; reducedMotion?: boolean }) => {
  const [displayValue, setDisplayValue] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      
      // Spring easing function
      const easeOutElastic = (t: number) => {
        if (t === 0) return 0;
        if (t === 1) return 1;
        const p = 0.3;
        return Math.pow(2, -10 * t) * Math.sin((t - p / 4) * (2 * Math.PI) / p) + 1;
      };
      
      setDisplayValue(Math.round(value * easeOutElastic(progress)));
      
      if (progress >= 1) {
        setDisplayValue(value);
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration, reducedMotion]);

  return <span>{displayValue}</span>;
};

// Animated progress bar component
const ProgressBar = ({ percentage, label, delay = 0 }: { percentage: number; label: string; delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-wn-text">{label}</span>
        <span className="text-sm font-semibold text-wn-text">{percentage}%</span>
      </div>
      <div className="w-full bg-wn-mute rounded-full h-3">
        <motion.div
          className="h-3 rounded-full bg-wn-blue"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};


// Enhanced tab content components

// Overview Tab with charts and visual score breakdown
const OverviewTab = ({ breakdown, overall, atsScore, recruiterReadability, careerInsights }: {
  breakdown?: any;
  overall?: number;
  atsScore?: number;
  recruiterReadability?: number;
  careerInsights?: string[];
}) => {
  const defaultBreakdown = {
    impact: 32,
    brevity: 16,
    style: 18,
    skills: 16
  };

  const scores = breakdown || defaultBreakdown;
  const maxScores = { impact: 40, brevity: 20, style: 20, skills: 20 };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Score Breakdown Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Main Score Metrics */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Core Metrics</h3>
          <div className="space-y-4">
            <ProgressBar
              percentage={Math.round((scores.impact / maxScores.impact) * 100)}
              label="Impact (40%)"
              delay={0}
            />
            <ProgressBar
              percentage={Math.round((scores.brevity / maxScores.brevity) * 100)}
              label="Brevity (20%)"
              delay={0.1}
            />
            <ProgressBar
              percentage={Math.round((scores.style / maxScores.style) * 100)}
              label="Style (20%)"
              delay={0.2}
            />
            <ProgressBar
              percentage={Math.round((scores.skills / maxScores.skills) * 100)}
              label="Keywords (20%)"
              delay={0.3}
            />
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Additional Insights</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">ATS Score</span>
              <span className="text-lg font-bold text-wn-blue">{atsScore || 85}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Recruiter Readability</span>
              <span className="text-lg font-bold text-wn-blue">{recruiterReadability || 78}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Overall Score</span>
              <span className="text-lg font-bold text-wn-blue">{overall || 82}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Career Insights */}
      {careerInsights && careerInsights.length > 0 && (
        <div className="bg-wn-blue/5 dark:bg-wn-blue/10 rounded-xl p-6 border border-wn-blue/20">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-wn-blue" />
            Career Insights
          </h3>
          <div className="space-y-3">
            {careerInsights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <Lightbulb className="h-4 w-4 text-wn-blue mt-1 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{insight}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

// Detailed Report Tab with bullet-point analysis and line-by-line feedback
const DetailedReportTab = ({ bulletAnalysis, microPenalties, topFixes }: {
  bulletAnalysis?: Array<{ original: string; strength: string; issues: string[]; rewrite: string; explanation: string }>;
  microPenalties?: number;
  topFixes?: string[];
}) => {
  const defaultBulletAnalysis = [
    {
      original: "Managed team of 15 engineers",
      strength: "strong",
      issues: [],
      rewrite: "Led cross-functional team of 15 engineers, delivering 3 major projects 25% ahead of schedule",
      explanation: "Added leadership context and quantified outcomes"
    },
    {
      original: "Worked on various projects",
      strength: "weak",
      issues: ["Weak verb", "Lacks specificity", "No quantification"],
      rewrite: "Developed and delivered 8 high-impact software projects, improving system performance by 40%",
      explanation: "Stronger verb, specific count, and measurable impact"
    }
  ];

  const bullets = bulletAnalysis && bulletAnalysis.length > 0 ? bulletAnalysis : defaultBulletAnalysis;

  // Remove old color functions - implementing new 4-section system

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Micro-penalties Summary */}
      {microPenalties !== undefined && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700 dark:text-gray-300">Total Micro-penalties</span>
            <span className="text-lg font-bold text-red-600">-{microPenalties} points</span>
          </div>
        </div>
      )}

      {/* Top Fixes */}
      {topFixes && topFixes.length > 0 && (
        <div className="bg-wn-blue/5 dark:bg-wn-blue/10 rounded-xl p-6 border border-wn-blue/20">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <Edit3 className="h-5 w-5 text-wn-blue" />
            Top Priority Fixes
          </h3>
          <div className="space-y-2">
            {topFixes.map((fix, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg"
              >
                <span className="text-wn-blue font-bold">{index + 1}.</span>
                <span className="text-gray-700 dark:text-gray-300">{fix}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Line-by-Line Analysis */}
      <div className="bg-gradient-to-br from-white via-gray-50 to-blue-50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold bg-gradient-to-r from-wn-blue to-wn-green bg-clip-text text-transparent flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              🔍
            </motion.div>
            Line-by-Line AI Analysis
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span className="bg-wn-blue/10 px-3 py-1 rounded-full font-medium">
              {bullets.length} improvements found
            </span>
          </div>
        </div>
        
        <div className="space-y-8">
          {bullets.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Enhancement Badge */}
              <motion.div 
                className="absolute -top-3 -right-3 bg-gradient-to-r from-wn-green to-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.15 + 0.5, type: "spring", stiffness: 300 }}
              >
                {index + 1}
              </motion.div>

              <div className="grid gap-4">
                {/* 1. Original Section - Enhanced */}
                <motion.div 
                  className="group/original relative overflow-hidden bg-gradient-to-r from-slate-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 border-l-4 border-slate-400 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Original Text</span>
                    </div>
                    <motion.button
                      className="opacity-0 group-hover/original:opacity-100 text-slate-500 hover:text-slate-700 p-1 rounded"
                      onClick={() => navigator.clipboard.writeText(item.original)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      📋
                    </motion.button>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 italic">
                    "{item.original}"
                  </p>
                </motion.div>

                {/* 2. Issues Section - Enhanced */}
                {item.issues && item.issues.length > 0 && (
                  <motion.div 
                    className="group/issues relative overflow-hidden bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border-l-4 border-red-400 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="text-red-500"
                        >
                          ⚠️
                        </motion.div>
                        <span className="text-xs font-bold text-red-700 dark:text-red-300 uppercase tracking-wider">Issues Found</span>
                        <span className="bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200 px-2 py-0.5 rounded-full text-xs font-medium">
                          {item.issues.length}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {item.issues.map((issue, issueIndex) => (
                        <motion.div
                          key={issueIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: issueIndex * 0.1 }}
                          className="flex items-start gap-3 p-2 bg-white/50 dark:bg-gray-800/50 rounded-md hover:bg-white dark:hover:bg-gray-800 transition-colors duration-200"
                        >
                          <span className="text-red-500 font-bold text-xs mt-1">▸</span>
                          <span className="text-sm text-red-700 dark:text-red-300 leading-relaxed">{issue}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 3. AI Rewrite Section - Enhanced */}
                <motion.div 
                  className="group/rewrite relative overflow-hidden bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-l-4 border-green-400 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="text-green-500"
                      >
                        ✨
                      </motion.div>
                      <span className="text-xs font-bold text-green-700 dark:text-green-300 uppercase tracking-wider">AI Enhancement</span>
                      <span className="bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200 px-2 py-0.5 rounded-full text-xs font-medium">
                        Improved
                      </span>
                    </div>
                    <motion.button
                      className="opacity-0 group-hover/rewrite:opacity-100 text-green-500 hover:text-green-700 p-1 rounded"
                      onClick={() => navigator.clipboard.writeText(item.rewrite)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      📋
                    </motion.button>
                  </div>
                  <p className="text-sm leading-relaxed text-green-800 dark:text-green-200 font-medium">
                    "{item.rewrite}"
                  </p>
                  
                  {/* Impact Indicator */}
                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <div className="flex items-center gap-1">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1 }}
                        className="w-2 h-2 bg-green-500 rounded-full"
                      ></motion.div>
                      <span className="text-green-600 dark:text-green-400 font-medium">Impact Score: High</span>
                    </div>
                  </div>
                </motion.div>

                {/* 4. Explanation Section - Enhanced */}
                <motion.div 
                  className="group/explanation relative overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-l-4 border-blue-400 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-blue-500"
                    >
                      💡
                    </motion.div>
                    <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">Why This Works</span>
                  </div>
                  <p className="text-sm leading-relaxed text-blue-800 dark:text-blue-200 bg-white/50 dark:bg-gray-800/50 rounded-md p-3">
                    {item.explanation}
                  </p>
                </motion.div>
              </div>

              {/* Interactive Comparison Toggle */}
              <motion.div 
                className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.15 + 0.8 }}
              >
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                  <span>Before → After Comparison</span>
                  <div className="flex items-center gap-1">
                    <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                      <motion.div 
                        className="h-1 bg-gradient-to-r from-red-400 to-green-400 rounded-full"
                        initial={{ width: "20%" }}
                        animate={{ width: "85%" }}
                        transition={{ delay: index * 0.15 + 1, duration: 1 }}
                      ></motion.div>
                    </div>
                    <span className="font-medium">+65%</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Complete Resume Preview with Dark Loading and A4 Floating Preview
const ResumePreviewTab = ({ oneClickRewrites, rid }: { oneClickRewrites?: any; rid: string }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [enhancementProgress, setEnhancementProgress] = useState(0);
  const [enhancedResume, setEnhancedResume] = useState<string | null>(null);
  const [enhancedScore, setEnhancedScore] = useState<number | null>(null);
  const [originalText, setOriginalText] = useState<string | null>(null);
  const [comprehensiveResults, setComprehensiveResults] = useState<any>(null);
  const [showFloatingPreview, setShowFloatingPreview] = useState(false);

  // Get progress message based on percentage
  const getProgressMessage = (progress: number) => {
    if (progress < 10) return "Initializing AI enhancement...";
    if (progress < 25) return "Analyzing resume structure...";
    if (progress < 45) return "Generating professional summary...";
    if (progress < 65) return "Optimizing core skills section...";
    if (progress < 85) return "Enhancing professional experience...";
    if (progress < 95) return "Applying final improvements...";
    return "Finalizing enhanced resume...";
  };
  const [showEnhancementModal, setShowEnhancementModal] = useState(false);
  const { toast } = useToast();

  // Function to generate AI-enhanced resume with popup and progress tracking
  const generateEnhancedResume = async () => {
    setIsGenerating(true);
    setShowEnhancementModal(true);
    setEnhancementProgress(0);
    setEnhancedResume(null);
    setEnhancedScore(null);
    setOriginalText(null);
    setComprehensiveResults(null);
    
    // Progress tracking with realistic timings
    const updateProgress = (progress: number) => {
      setEnhancementProgress(progress);
    };

    try {
      // Phase 1: Initialize (0-15%)
      updateProgress(5);
      await new Promise(resolve => setTimeout(resolve, 300));
      
      updateProgress(10);
      
      // Get the rid from URL params for context
      const urlParams = new URLSearchParams(window.location.search);
      const rid = urlParams.get('rid');
      
      if (!rid) {
        throw new Error('No resume ID found');
      }

      updateProgress(15);
      await new Promise(resolve => setTimeout(resolve, 500));

      // Phase 2: Send request and start enhancement (15-40%)
      updateProgress(25);
      
      const response = await fetch('/api/optimizer/enhance-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rid }),
      });

      updateProgress(40);

      if (!response.ok) {
        throw new Error('Failed to generate enhanced resume');
      }

      // Phase 3: Processing response (40-80%)
      updateProgress(60);
      const result = await response.json();
      
      updateProgress(75);
      
      setEnhancedResume(result.enhancedText);
      setEnhancedScore(result.projectedScore);
      setOriginalText(result.originalText);
      setComprehensiveResults(result);

      // Phase 4: Finalizing (80-100%)
      updateProgress(90);
      await new Promise(resolve => setTimeout(resolve, 400));
      
      updateProgress(100);
      await new Promise(resolve => setTimeout(resolve, 300));

      if (result.success) {
        toast({
          title: "Enhanced Resume Generated",
          description: `Score: ${result.projectedScore}/100 - Ready for preview!`,
        });
      } else {
        toast({
          title: "Enhancement Completed",
          description: result.message || "Enhancement complete with current content",
          variant: "default",
        });
      }
    } catch (error) {
      console.error('Enhancement error:', error);
      toast({
        title: "Generation Failed",
        description: "Unable to generate enhanced resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
      setShowEnhancementModal(false);
      setEnhancementProgress(0);
    }
  };

  // Handler for floating preview
  const handleShowPreview = () => {
    setShowFloatingPreview(true);
  };

  const handleClosePreview = () => {
    setShowFloatingPreview(false);
  };

  // Function to download PDF
  const downloadPDF = async () => {

    try {
      // Fetch the protected enhanced resume content
      const response = await fetch(`/api/optimizer/download/${rid}`);
      
      if (!response.ok) {
        if (response.status === 403) {
          throw new Error('Payment verification failed');
        }
        throw new Error('Failed to fetch enhanced resume');
      }

      const data = await response.json();
      
      if (!data.success || !data.enhancedText) {
        throw new Error('Enhanced resume content not available');
      }

      // Import jsPDF dynamically
      const { jsPDF } = await import('jspdf');
      
      // Create new PDF document
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Set font and basic formatting
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(12);
      
      // Add title
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text('AI-Enhanced Resume', 20, 20);
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Generated by WorkNovas AI CareerCatalyst | Score: ${data.projectedScore}/100`, 20, 30);
      
      // Add content
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      
      // Split text into lines and add to PDF
      const lines = pdf.splitTextToSize(data.enhancedText, 170); // 170mm width for A4 with margins
      pdf.text(lines, 20, 45);
      
      // Download the PDF
      pdf.save(`${data.filename}-enhanced.pdf`);

      toast({
        title: "PDF Downloaded",
        description: "Your enhanced resume has been downloaded successfully.",
      });
    } catch (error) {
      console.error('Download error:', error);
      toast({
        title: "Download Failed",
        description: error instanceof Error ? error.message : "Unable to download enhanced resume.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      {/* Enhancement Processing Modal */}
      <AnimatePresence>
        {showEnhancementModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-md mx-4 text-center shadow-2xl"
            >
              <div className="flex justify-center mb-4">
                <motion.div
                  className="w-12 h-12 border-4 border-wn-blue border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Enhancing Your Resume
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our AI is analyzing and improving your resume to target higher scores...
              </p>
              
              {/* Progress Bar with Percentage */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
                <motion.div
                  className="bg-wn-green h-3 rounded-full flex items-center justify-end pr-2"
                  initial={{ width: "0%" }}
                  animate={{ width: `${enhancementProgress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {enhancementProgress > 15 && (
                    <span className="text-xs text-white font-medium">
                      {Math.round(enhancementProgress)}%
                    </span>
                  )}
                </motion.div>
              </div>
              
              {/* Progress Text */}
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                {getProgressMessage(enhancementProgress)}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating A4 Preview Overlay */}
      <FloatingCompareOverlay
        isOpen={showFloatingPreview}
        onClose={handleClosePreview}
        originalContent={
          <EnhancedContentTemplate content={originalText || "No original content available"} />
        }
        enhancedContent={
          <EnhancedContentTemplate content={enhancedResume || "Enhanced content is being processed..."} />
        }
        originalTitle="Original Resume"
        enhancedTitle="AI-Enhanced Resume"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* AI-Enhanced Suggestions - moved to top */}
        {oneClickRewrites && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <Edit3 className="h-5 w-5 text-wn-blue" />
            AI-Enhanced Suggestions
          </h3>
          {oneClickRewrites.summary && (
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Enhanced Summary:</span>
              <p className="mt-1 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">{oneClickRewrites.summary}</p>
            </div>
          )}
          {oneClickRewrites.weakBullets && oneClickRewrites.weakBullets.length > 0 && (
            <div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Improved Bullet Points:</span>
              <div className="mt-2 space-y-2">
                {oneClickRewrites.weakBullets.map((bullet: string, index: number) => (
                  <div key={index} className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
                    <p className="text-sm">{bullet}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

    </motion.div>
    </>
  );
};

// ATS Match Tab
const ATSMatchTab = ({ keywords, atsScore, recruiterReadability, jobAlignment }: {
  keywords?: { present?: string[]; missing?: string[]; density?: number };
  atsScore?: number;
  recruiterReadability?: number;
  jobAlignment?: any;
}) => {
  const defaultKeywords = {
    present: ["Experience", "Skills", "Education", "Professional"],
    missing: ["Cloud Computing", "Agile", "Analytics", "Leadership"],
    density: 3.2
  };

  const displayKeywords = keywords || defaultKeywords;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* ATS Metrics */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
          <Target className="h-8 w-8 text-wn-blue mx-auto mb-2" />
          <div className="text-2xl font-bold text-wn-blue">{atsScore || 85}%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">ATS Score</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
          <Eye className="h-8 w-8 text-wn-blue mx-auto mb-2" />
          <div className="text-2xl font-bold text-wn-blue">{recruiterReadability || 78}%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Readability</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
          <BarChart3 className="h-8 w-8 text-wn-blue mx-auto mb-2" />
          <div className="text-2xl font-bold text-wn-blue">{displayKeywords.density?.toFixed(1) || "3.2"}%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Keyword Density</div>
        </div>
      </div>

      {/* Job Alignment (if available) */}
      {jobAlignment && (
        <div className="bg-wn-blue/5 dark:bg-wn-blue/10 rounded-xl p-6 border border-wn-blue/20">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <Target className="h-5 w-5 text-wn-blue" />
            Job Alignment Score: {jobAlignment.fitScore || 75}%
          </h3>
          
          {jobAlignment.matchedRequirements && jobAlignment.matchedRequirements.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium mb-2 text-green-700 dark:text-green-300">Matched Requirements:</h4>
              <div className="flex flex-wrap gap-2">
                {jobAlignment.matchedRequirements.map((req: string, index: number) => (
                  <span key={index} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm">
                    {req}
                  </span>
                ))}
              </div>
            </div>
          )}

          {jobAlignment.missingRequirements && jobAlignment.missingRequirements.length > 0 && (
            <div>
              <h4 className="font-medium mb-2 text-red-700 dark:text-red-300">Missing Requirements:</h4>
              <div className="flex flex-wrap gap-2">
                {jobAlignment.missingRequirements.map((req: string, index: number) => (
                  <span key={index} className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm">
                    {req}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Keywords Analysis */}
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Found Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {displayKeywords.present?.map((keyword, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="px-3 py-1 bg-wn-green/20 text-wn-green rounded-full text-sm font-medium"
              >
                {keyword}
              </motion.span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Missing Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {displayKeywords.missing?.map((keyword, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm font-medium"
              >
                {keyword}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Legacy tab components (keeping for backward compatibility)
const StrengthsTab = ({ strengths }: { strengths?: string[] }) => {
  const defaultStrengths = [
    "Well-structured professional format",
    "Strong experience presentation", 
    "Clear contact information",
    "Good use of industry terminology"
  ];
  
  const displayStrengths = strengths || defaultStrengths;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      {displayStrengths.map((strength, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-start gap-3 p-3 bg-wn-green/10 rounded-lg border border-wn-green/20"
        >
          <CheckCircle className="h-5 w-5 text-wn-green mt-0.5 flex-shrink-0" />
          <span className="text-wn-green">{strength}</span>
        </motion.div>
      ))}
    </motion.div>
  );
};

const ImprovementsTab = ({ improvements }: { improvements?: string[] }) => {
  const defaultImprovements = [
    "Consider adding more quantified achievements",
    "Include additional relevant keywords",
    "Optimize for specific ATS compatibility",
    "Enhance skills section with trending technologies"
  ];
  
  const displayImprovements = improvements || defaultImprovements;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      {displayImprovements.map((improvement, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800"
        >
          <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
          <span className="text-amber-700 dark:text-amber-300">{improvement}</span>
        </motion.div>
      ))}
    </motion.div>
  );
};

const KeywordsTab = ({ keywords }: { keywords?: { present?: string[]; missing?: string[] } }) => {
  const defaultKeywords = {
    present: ["Experience", "Skills", "Education", "Professional"],
    missing: ["Cloud Computing", "Agile", "Analytics", "Leadership"]
  };
  
  const displayKeywords = {
    present: keywords?.present || defaultKeywords.present,
    missing: keywords?.missing || defaultKeywords.missing
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Found Keywords</h4>
        <div className="flex flex-wrap gap-2">
          {displayKeywords.present.map((keyword, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="px-3 py-1 bg-wn-green/20 text-wn-green rounded-full text-sm font-medium"
            >
              {keyword}
            </motion.span>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Missing Keywords</h4>
        <div className="flex flex-wrap gap-2">
          {displayKeywords.missing.map((keyword, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.4 }}
              className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm font-medium"
            >
              {keyword}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const RecommendationsTab = ({ recommendations }: { recommendations?: Array<{ category: string; priority: string; suggestion: string; impact: string }> }) => {
  const defaultRecommendations = [
    {
      category: "Keywords",
      priority: "high",
      suggestion: "Add trending industry keywords to skills section",
      impact: "Improves visibility in candidate searches"
    },
    {
      category: "Achievements",
      priority: "medium",
      suggestion: "Quantify accomplishments with specific metrics", 
      impact: "Demonstrates measurable impact and results"
    },
    {
      category: "Format",
      priority: "low",
      suggestion: "Ensure consistent formatting throughout",
      impact: "Enhances readability and professional appearance"
    }
  ];
  
  const displayRecommendations = recommendations || defaultRecommendations;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 border-red-200 dark:bg-red-900/30 dark:border-red-800';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200 dark:bg-yellow-900/30 dark:border-yellow-800';
      case 'low': return 'text-blue-600 bg-blue-100 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getPriorityCapsuleStyle = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-white/50 border border-red-600';
      case 'medium': return 'text-yellow-600 bg-white/50 border border-yellow-600';
      case 'low': return 'text-blue-600 bg-white/50 border border-blue-600';
      default: return 'text-gray-600 bg-white/50 border border-gray-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {displayRecommendations.map((rec, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`p-4 rounded-lg border ${getPriorityColor(rec.priority)}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">{rec.category}</span>
            <span className={`text-xs px-2 py-1 rounded-full ${getPriorityCapsuleStyle(rec.priority)}`}>{rec.priority} priority</span>
          </div>
          <h4 className="font-semibold mb-1">{rec.suggestion}</h4>
          <p className="text-sm opacity-80">{rec.impact}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default function AICareerOptimizerResults() {
  const [activeTab, setActiveTab] = useState('overview');
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const reducedMotion = useReducedMotion();

  // Extract RID from URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const rid = urlParams.get('rid');

  useEffect(() => {
    // Get results from sessionStorage
    const storedResults = sessionStorage.getItem(`optimizer_results_${rid}`);
    if (storedResults) {
      const results = JSON.parse(storedResults);
      setAnalysisResults(results);
      
    } else {
      // Redirect back to optimizer if no results found
      navigate('/optimizer');
    }
  }, [rid, reducedMotion, navigate]);

  // Return loading state while results are being loaded
  if (!analysisResults) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your results...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Use dynamic breakdown if available, fallback to demo values using new framework
  const breakdown = analysisResults.breakdown || {
    impact: 32,    // 40% weight - out of 40 points
    brevity: 16,   // 20% weight - out of 20 points
    style: 18,     // 20% weight - out of 20 points
    skills: 16     // 20% weight - out of 20 points
  };

  // Get readiness level with badge colors following exact 5-tier specification
  const getReadinessLevel = (score: number) => {
    if (score >= 90) return { 
      label: 'Outstanding - Top 10%', 
      textColor: 'text-white', 
      bgColor: 'bg-green-800',
      borderColor: 'border-green-800'
    }; // 🟩 Dark Green (90-100)
    if (score >= 75) return { 
      label: 'Strong - Recruiter Ready', 
      textColor: 'text-white', 
      bgColor: 'bg-green-600',
      borderColor: 'border-green-600'
    }; // 🟢 Light Green (75-89)
    if (score >= 60) return { 
      label: 'Fair - Review Possible', 
      textColor: 'text-white', 
      bgColor: 'bg-yellow-600',
      borderColor: 'border-yellow-600'
    }; // 🟡 Yellow (60-74)
    if (score >= 40) return { 
      label: 'Below Average', 
      textColor: 'text-white', 
      bgColor: 'bg-orange-600',
      borderColor: 'border-orange-600'
    }; // 🟠 Orange (40-59)
    return { 
      label: 'Needs Major Improvement', 
      textColor: 'text-white', 
      bgColor: 'bg-red-600',
      borderColor: 'border-red-600'
    }; // 🔴 Red (0-39)
  };

  // Get main score color following exact 5-tier specification
  const getMainScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-800';   // 🟩 Dark Green: Outstanding (90-100)
    if (score >= 75) return 'text-green-600';   // 🟢 Light Green: Strong (75-89)
    if (score >= 60) return 'text-yellow-600';  // 🟡 Yellow: Fair (60-74)
    if (score >= 40) return 'text-orange-600';  // 🟠 Orange: Below Average (40-59)
    return 'text-red-600';                      // 🔴 Red: Needs Major Improvement (0-39)
  };

  const readinessLevel = getReadinessLevel(analysisResults.overall || 82);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'detailed', label: 'Detailed Report', icon: FileText },
    { id: 'ats', label: 'ATS Match', icon: Target },
    { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
    { id: 'preview', label: 'Resume Preview', icon: Eye }
  ];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My AI CareerCatalyst Results',
        text: 'Check out my resume analysis results!',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Share link copied to clipboard",
      });
    }
  };

  const handleNewScan = () => {
    navigate('/optimizer');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              AI CareerCatalyst Result
            </h1>
            
            {/* Conditional Content Based on Document Type */}
            {analysisResults.documentType === 'other' ? (
              // Not a Resume Case
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl p-8 max-w-2xl mx-auto"
              >
                <div className="text-center">
                  <AlertTriangle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-4">
                    Document Type: Not a resume
                  </h2>
                  <p className="text-lg text-orange-700 dark:text-orange-300 mb-6">
                    {analysisResults.message}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={handleNewScan}
                      className="btn-primary"
                      data-testid="button-new-upload"
                    >
                      New Upload
                    </Button>
                    <Button 
                      variant="secondary"
                      onClick={() => navigate('/optimizer')}
                      data-testid="button-back-optimizer"
                    >
                      Back to Optimizer
                    </Button>
                  </div>
                </div>
              </motion.div>
            ) : (
              // Valid Resume Case - Overall Score
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative inline-block"
              >
                <div className={`text-8xl font-bold mb-2 ${getMainScoreColor(analysisResults.overall || 88)}`}>
                  <ScoreCounter value={analysisResults.overall || 88} reducedMotion={reducedMotion} />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 2 }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${readinessLevel.bgColor} ${readinessLevel.textColor} ${readinessLevel.borderColor} border`}
                >
                  <CheckCircle className="h-5 w-5" />
                  {readinessLevel.label}
                </motion.div>
              </motion.div>
            )}

          </motion.div>

          {/* Detailed Breakdown - Only show for valid resumes */}
          {analysisResults.documentType === 'resume' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8"
            >
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                {(() => {
                  // Extract first name from candidate name for personalization
                  if (analysisResults.candidateName) {
                    const firstName = analysisResults.candidateName.trim().split(' ')[0];
                    return `Hi ${firstName}, Your weighted score breakdown.`;
                  }
                  return 'Your Weighted Score Breakdown';
                })()}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div>
                    <ProgressBar 
                      percentage={Math.round((breakdown.impact / 40) * 100)} 
                      label="Impact (40%)" 
                      delay={0.1} 
                    />
                    <p className="text-xs text-gray-500 mt-1 ml-1">
                      {breakdown.impact}/40 pts - Quantified achievements, strong action verbs
                    </p>
                  </div>
                  <div>
                    <ProgressBar 
                      percentage={Math.round((breakdown.brevity / 20) * 100)} 
                      label="Brevity (20%)" 
                      delay={0.2} 
                    />
                    <p className="text-xs text-gray-500 mt-1 ml-1">
                      {breakdown.brevity}/20 pts - Concise bullets, optimal length
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <ProgressBar 
                      percentage={Math.round((breakdown.style / 20) * 100)} 
                      label="Style (20%)" 
                      delay={0.3} 
                    />
                    <p className="text-xs text-gray-500 mt-1 ml-1">
                      {breakdown.style}/20 pts - Professional language, consistency
                    </p>
                  </div>
                  <div>
                    <ProgressBar 
                      percentage={Math.round((breakdown.skills / 20) * 100)} 
                      label="Skills & Keywords (20%)" 
                      delay={0.4} 
                    />
                    <p className="text-xs text-gray-500 mt-1 ml-1">
                      {breakdown.skills}/20 pts - ATS optimization, relevant skills
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tabs Section - Only show for valid resumes */}
          {analysisResults.documentType === 'resume' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8"
            >
            {/* Tab Navigation */}
            <div className="flex gap-6 border-b border-wn-border mb-8">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 font-medium transition-colors duration-200 relative ${
                      activeTab === tab.id
                        ? 'text-wn-text'
                        : 'text-wn-text/80 hover:text-wn-text'
                    }`}
                    data-testid={`tab-${tab.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <IconComponent className="h-4 w-4" />
                      {tab.label}
                    </div>
                    {activeTab === tab.id && (
                      <span className="absolute left-0 -bottom-[1px] h-[2px] w-full bg-wn-border"></span>
                    )}
                  </button>
                );
              })}
            </div>

              {/* Enhanced Tab Content */}
              <div className="min-h-[300px]">
                {activeTab === 'overview' && (
                  <OverviewTab
                    breakdown={analysisResults.breakdown}
                    overall={analysisResults.overall}
                    atsScore={analysisResults.atsScore}
                    recruiterReadability={analysisResults.recruiterReadability}
                    careerInsights={analysisResults.careerInsights}
                  />
                )}
                {activeTab === 'detailed' && (
                  <DetailedReportTab
                    bulletAnalysis={analysisResults.bulletAnalysis}
                    microPenalties={analysisResults.microPenalties}
                    topFixes={analysisResults.topFixes}
                  />
                )}
                {activeTab === 'preview' && (
                  <ResumePreviewTab
                    oneClickRewrites={analysisResults.oneClickRewrites}
                    rid={rid!}
                  />
                )}
                {activeTab === 'ats' && (
                  <ATSMatchTab
                    keywords={analysisResults.keywords}
                    atsScore={analysisResults.atsScore}
                    recruiterReadability={analysisResults.recruiterReadability}
                    jobAlignment={analysisResults.jobAlignment}
                  />
                )}
                {activeTab === 'recommendations' && (
                  <RecommendationsTab recommendations={analysisResults.recommendations} />
                )}
              </div>
            </motion.div>
          )}

          {/* Action Buttons - Show for both cases but different for non-resumes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={handleNewScan}
              size="lg"
              className="btn-primary flex items-center gap-2"
              data-testid="button-new-scan"
            >
              <RotateCcw className="h-5 w-5" />
              {analysisResults.documentType === 'resume' ? 'New Scan' : 'Upload Resume'}
            </Button>
            
            {analysisResults.documentType === 'resume' && (
              <Button
                onClick={handleShare}
                variant="secondary"
                size="lg"
                className="flex items-center gap-2 border-wn-border text-wn-text hover:bg-wn-mute"
                data-testid="button-share"
              >
                <Share2 className="h-5 w-5" />
                Share Results
              </Button>
            )}
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}