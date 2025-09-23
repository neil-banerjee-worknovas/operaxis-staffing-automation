import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useLocation } from "wouter";
import { Share2, RotateCcw, CheckCircle, AlertTriangle, Users, Star } from "lucide-react";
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
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className="text-sm font-semibold text-gray-900 dark:text-white">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
        <motion.div
          className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};

// Confetti animation - disabled for reduced motion
const Confetti = ({ reducedMotion = false }: { reducedMotion?: boolean }) => {
  if (reducedMotion) return null;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981'][i % 4],
            left: `${20 + Math.random() * 60}%`,
            top: '20%',
          }}
          initial={{ y: 0, opacity: 1, scale: 0 }}
          animate={{
            y: [0, -50, 200],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: Math.random() * 360,
          }}
          transition={{
            duration: 3,
            delay: i * 0.1,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
};

// Tab content components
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
          className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800"
        >
          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
          <span className="text-green-700 dark:text-green-300">{strength}</span>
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
              className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium"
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
            <span className="text-xs px-2 py-1 rounded-full bg-white/50">{rec.priority} priority</span>
          </div>
          <h4 className="font-semibold mb-1">{rec.suggestion}</h4>
          <p className="text-sm opacity-80">{rec.impact}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default function AICareerOptimizerResults() {
  const [activeTab, setActiveTab] = useState('strengths');
  const [showConfetti, setShowConfetti] = useState(false);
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
      
      // Trigger confetti animation after score animation (disabled for reduced motion and non-resumes)
      if (!reducedMotion && results.documentType === 'resume') {
        const timer = setTimeout(() => setShowConfetti(true), 2500);
        return () => clearTimeout(timer);
      }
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

  // Use dynamic breakdown if available, fallback to demo values
  const breakdown = analysisResults.breakdown || {
    formatting: 90,
    keywords: 80,
    experience: 85,
    education: 95,
    skills: 80,
    contact: 100
  };

  const tabs = [
    { id: 'strengths', label: 'Strengths', icon: CheckCircle },
    { id: 'improvements', label: 'Improvements', icon: AlertTriangle },
    { id: 'keywords', label: 'Keywords', icon: Star },
    { id: 'recommendations', label: 'Recommendations', icon: Users }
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
      {showConfetti && <Confetti reducedMotion={reducedMotion} />}
      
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
              ATS Resume Analysis Results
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
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      data-testid="button-new-upload"
                    >
                      New Upload
                    </Button>
                    <Button 
                      variant="outline"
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
                <div className="text-8xl font-bold text-blue-600 mb-2">
                  <ScoreCounter value={analysisResults.overall || 88} reducedMotion={reducedMotion} />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full font-semibold"
                >
                  <CheckCircle className="h-5 w-5" />
                  {analysisResults.overall >= 80 ? 'Excellent' : analysisResults.overall >= 60 ? 'Good' : 'Needs Work'}
                </motion.div>
              </motion.div>
            )}

            {/* Radial gauge background effect */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.1 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              <div className="w-64 h-64 border-8 border-purple-200 rounded-full" />
            </motion.div>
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
                Detailed Breakdown
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <ProgressBar percentage={breakdown.formatting} label="Formatting" delay={0.1} />
                  <ProgressBar percentage={breakdown.keywords} label="Keywords" delay={0.2} />
                  <ProgressBar percentage={breakdown.experience} label="Experience" delay={0.3} />
                </div>
                <div className="space-y-4">
                  <ProgressBar percentage={breakdown.education} label="Education" delay={0.4} />
                  <ProgressBar percentage={breakdown.skills} label="Skills" delay={0.5} />
                  <ProgressBar percentage={breakdown.contact} label="Contact" delay={0.6} />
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
            <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200 dark:border-gray-700">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-t-lg font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                    }`}
                    data-testid={`tab-${tab.id}`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

              {/* Tab Content */}
              <div className="min-h-[300px]">
                {activeTab === 'strengths' && <StrengthsTab strengths={analysisResults.strengths} />}
                {activeTab === 'improvements' && <ImprovementsTab improvements={analysisResults.improvements} />}
                {activeTab === 'keywords' && <KeywordsTab keywords={analysisResults.keywords} />}
                {activeTab === 'recommendations' && <RecommendationsTab recommendations={analysisResults.recommendations} />}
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
              className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
              data-testid="button-new-scan"
            >
              <RotateCcw className="h-5 w-5" />
              {analysisResults.documentType === 'resume' ? 'New Scan' : 'Upload Resume'}
            </Button>
            
            {analysisResults.documentType === 'resume' && (
              <Button
                onClick={handleShare}
                variant="outline"
                size="lg"
                className="flex items-center gap-2"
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