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

  // Get readiness level based on score
  const getReadinessLevel = (score: number) => {
    if (score >= 100) return { label: 'Perfect', color: 'text-green-600' };
    if (score >= 90) return { label: 'Excellent', color: 'text-green-600' };
    if (score >= 75) return { label: 'Job-Ready', color: 'text-blue-600' };
    return { label: 'Needs Improvement', color: 'text-orange-600' };
  };

  const readinessLevel = getReadinessLevel(analysisResults.overall || 82);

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
                <div className="text-8xl font-bold text-wn-blue mb-2">
                  <ScoreCounter value={analysisResults.overall || 88} reducedMotion={reducedMotion} />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-wn-green text-white rounded-full font-semibold"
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