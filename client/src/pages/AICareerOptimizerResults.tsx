import { useState, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/loading/LoadingScreen";
import { FloatingCompareOverlay } from "@/components/preview/FloatingCompareOverlay";
import { A4Page } from "@/components/preview/A4Page";
import { EnhancedContentTemplate } from "@/components/preview/EnhancedContentTemplate";
import { useCheckpointStream } from "@/hooks/useCheckpointStream";
import { useLocation, useParams } from "wouter";
import { Share2, RotateCcw, CheckCircle, AlertTriangle, Users, Star, BarChart3, FileText, Eye, Target, Lightbulb, TrendingUp, Copy, Edit3, Lock, CreditCard, Download, TrendingDown, Wand2, Loader2, Maximize2 } from "lucide-react";
import StripeCheckout from "@/components/StripeCheckout";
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

      {/* Line-by-Line Analysis with 4-Section Color System */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Line-by-Line Analysis</h3>
        <div className="space-y-6">
          {bullets.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-3"
            >
              {/* 1. Original Section - Neutral Gray */}
              <div className="border border-gray-300 bg-gray-50 text-gray-800 rounded-lg p-4">
                <span className="text-xs font-semibold text-gray-600 uppercase mb-2 block">Original</span>
                <span className="text-sm leading-6">
                  "{item.original}"
                </span>
              </div>

              {/* 2. Issues Section - Red */}
              {item.issues && item.issues.length > 0 && (
                <div className="border border-red-300 bg-red-50 text-red-700 rounded-lg p-4">
                  <span className="text-xs font-semibold text-red-800 uppercase mb-2 block">Issues</span>
                  <div className="space-y-1">
                    {item.issues.map((issue, issueIndex) => (
                      <div key={issueIndex} className="text-sm leading-6">
                        • {issue}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. AI Rewrite Section - Green */}
              <div className="border border-green-300 bg-green-50 text-green-800 rounded-lg p-4">
                <span className="text-xs font-semibold text-green-900 uppercase mb-2 block">AI Rewrite</span>
                <span className="text-sm leading-6">
                  "{item.rewrite}"
                </span>
              </div>

              {/* 4. Explanation Section - Yellow */}
              <div className="border border-yellow-300 bg-yellow-50 text-yellow-900 rounded-lg p-4">
                <span className="text-xs font-semibold text-yellow-900 uppercase mb-2 block">Explanation</span>
                <p className="text-sm leading-6">{item.explanation}</p>
              </div>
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
  const [enhancedResume, setEnhancedResume] = useState<string | null>(null);
  const [enhancedScore, setEnhancedScore] = useState<number | null>(null);
  const [originalText, setOriginalText] = useState<string | null>(null);
  const [comprehensiveResults, setComprehensiveResults] = useState<any>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [showFloatingPreview, setShowFloatingPreview] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(false);
  const { toast } = useToast();

  // Function to generate AI-enhanced resume with dark loading
  const generateEnhancedResume = async () => {
    setIsGenerating(true);
    setShowLoadingScreen(true);
    setEnhancedResume(null);
    setEnhancedScore(null);
    setOriginalText(null);
    setComprehensiveResults(null);
    
    try {
      // Get the rid from URL params for context
      const urlParams = new URLSearchParams(window.location.search);
      const rid = urlParams.get('rid');
      
      if (!rid) {
        throw new Error('No resume ID found');
      }

      const response = await fetch('/api/optimizer/enhance-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rid }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate enhanced resume');
      }

      const result = await response.json();
      setEnhancedResume(result.enhancedText);
      setEnhancedScore(result.projectedScore);
      setOriginalText(result.originalText);
      setComprehensiveResults(result);

      if (result.success) {
        toast({
          title: "Enhanced Resume Generated",
          description: `Score: ${result.projectedScore}/100 - Ready for preview!`,
        });
        
        // If no enhanced content returned (null), show paywall  
        if (!result.enhancedText || result.enhancedText === null) {
          setShowPaywall(true);
        }
      } else {
        toast({
          title: "Enhancement Completed",
          description: result.message || "Enhancement complete with current content",
          variant: "default",
        });
        setShowPaywall(true); // Still show paywall for download option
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
      setShowLoadingScreen(false);
    }
  };

  // Handler for loading screen completion
  const handleLoadingComplete = () => {
    setShowLoadingScreen(false);
  };

  // Handler for floating preview
  const handleShowPreview = () => {
    setShowFloatingPreview(true);
  };

  const handleClosePreview = () => {
    setShowFloatingPreview(false);
  };

  // Handle payment success with server-side verification and content fetching
  const handlePaymentSuccess = async (paymentIntentId: string) => {
    try {
      const response = await fetch(`/api/optimizer/check-payment/${rid}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ paymentIntentId }),
      });

      const result = await response.json();

      if (result.paid && result.downloadEnabled) {
        // Fetch the enhanced content now that payment is verified
        const contentResponse = await fetch(`/api/optimizer/download/${rid}`);
        if (contentResponse.ok) {
          const contentData = await contentResponse.json();
          if (contentData.success && contentData.enhancedText) {
            setEnhancedResume(contentData.enhancedText);
          }
        }

        setIsPaid(true);
        setShowPaywall(false);
        setPaymentProcessing(false);
        toast({
          title: "Payment Verified",
          description: "Your enhanced resume is now unlocked!",
        });
      } else {
        throw new Error('Payment verification failed');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      toast({
        title: "Payment Verification Failed",
        description: "Please contact support if you were charged.",
        variant: "destructive",
      });
    }
  };

  // Handle payment error
  const handlePaymentError = (error: string) => {
    setPaymentProcessing(false);
    toast({
      title: "Payment Failed",
      description: error,
      variant: "destructive",
    });
  };

  // Function to download PDF after payment verification
  const downloadPDF = async () => {
    if (!isPaid) {
      toast({
        title: "Payment Required",
        description: "Please complete payment to download your enhanced resume.",
        variant: "destructive",
      });
      return;
    }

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
      pdf.text(`Generated by WorkNovas AI Career Optimizer | Score: ${data.projectedScore}/100`, 20, 30);
      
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
      {/* Dark Loading Screen */}
      <AnimatePresence>
        {showLoadingScreen && (
          <LoadingScreen 
            rid={rid}
            onComplete={handleLoadingComplete}
            total={17}
          />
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
          <EnhancedContentTemplate content={enhancedResume || "Enhanced content protected - payment required"} />
        }
        originalTitle="Original Resume"
        enhancedTitle="AI-Enhanced Resume (90+ Target)"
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

      {/* Enhanced Resume Generation Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Target className="h-5 w-5 text-wn-green" />
              AI-Enhanced Resume Generator
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Generate an optimized version targeting 90+ score with ChatGPT recommendations
            </p>
          </div>
          <Button
            onClick={generateEnhancedResume}
            disabled={isGenerating}
            className="bg-wn-green hover:bg-wn-green/90 text-white"
            data-testid="button-generate-enhanced"
          >
            {isGenerating ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Generating...
              </>
            ) : (
              <>
                <TrendingUp className="h-4 w-4 mr-2" />
                Generate Enhanced Resume
              </>
            )}
          </Button>
        </div>

        {/* Split-Screen Preview with Paywall */}
        {enhancedResume && originalText ? (
          <div className="space-y-6">
            {/* Score Improvement Banner */}
            {enhancedScore && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-wn-green/10 to-wn-blue/10 border border-wn-green/20 rounded-lg p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-wn-green" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        Projected Score: {enhancedScore}/100
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        AI-Enhanced using GPT-4 targeting 90+ scores
                      </p>
                    </div>
                  </div>
                  {isPaid ? (
                    <Button
                      onClick={downloadPDF}
                      className="bg-wn-green hover:bg-wn-green/90 text-white"
                      data-testid="button-download-pdf"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  ) : (
                    <div className="flex items-center gap-2 text-amber-600">
                      <Lock className="h-4 w-4" />
                      <span className="text-sm font-medium">Payment Required</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Paywall Banner */}
            {showPaywall && !isPaid && (
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 border-2 border-blue-200 dark:border-blue-700 rounded-xl p-6"
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Star className="h-6 w-6 text-amber-500" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Unlock Enhanced Resume Download
                    </h3>
                    <Star className="h-6 w-6 text-amber-500" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-2xl mx-auto">
                    Your AI-enhanced resume is ready! Complete payment to download your optimized resume with 90+ score potential in PDF and DOCX formats.
                  </p>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
                    <StripeCheckout
                      rid={rid}
                      onPaymentSuccess={handlePaymentSuccess}
                      onPaymentError={handlePaymentError}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Split-Screen Comparison */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Original Resume */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-gray-500" />
                  Original Resume
                </h4>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 h-96 overflow-y-auto border border-gray-200 dark:border-gray-600">
                  <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
                    {originalText}
                  </pre>
                </div>
              </div>

              {/* Enhanced Resume */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Star className="h-5 w-5 text-wn-green" />
                  AI-Enhanced Resume
                  <span className="text-xs bg-wn-green text-white px-2 py-1 rounded-full">90+ Target</span>
                </h4>
                <div className="bg-gradient-to-br from-wn-green/5 to-wn-blue/5 border-2 border-wn-green/20 rounded-lg p-4 h-96 overflow-y-auto">
                  {isPaid && enhancedResume ? (
                    <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
                      {enhancedResume}
                    </pre>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          Enhanced Content Protected
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          Complete payment to access your AI-enhanced resume with 90+ score targeting
                        </p>
                        <div className="bg-wn-green/10 border border-wn-green/20 rounded-lg p-3">
                          <p className="text-sm text-wn-green font-medium">
                            🎯 Score: {enhancedScore}/100 | ✨ Professional Enhancement Applied
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Key Improvements Summary */}
            {comprehensiveResults?.changes && comprehensiveResults.changes.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-wn-blue" />
                  Key AI Enhancements
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {comprehensiveResults.changes.slice(0, 6).map((change: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-wn-blue/5 border border-wn-blue/20 rounded-lg"
                    >
                      <CheckCircle className="h-4 w-4 text-wn-blue mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-700 dark:text-gray-300">{change}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Initial state - no enhanced resume generated yet */
          <div className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <FileText className="h-12 w-12 text-gray-400" />
                <div className="absolute -top-1 -right-1 bg-wn-green rounded-full p-1">
                  <Star className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Generate AI-Enhanced Resume</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md mx-auto">
              Transform your resume with AI to target 90+ scores using GPT-4 enhancement technology
            </p>
            <div className="bg-gradient-to-r from-wn-blue/10 to-wn-green/10 border border-wn-blue/20 rounded-lg p-4 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Wand2 className="h-4 w-4 text-wn-blue" />
                <span className="text-sm font-medium text-wn-blue">AI-Powered Enhancement</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Uses advanced language models to optimize impact, brevity, style, and keywords
              </p>
            </div>
          </div>
        )}
      </div>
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
        title: 'My AI Career Optimizer Results',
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
              AI CareerOptimizer Result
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
                Weighted Score Breakdown
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Based on the Resume Worded scoring framework: Impact (40%), Brevity (20%), Style (20%), Skills & Keywords (20%)
              </p>
              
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