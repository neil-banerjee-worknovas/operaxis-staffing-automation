import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Target,
  Star,
  TrendingUp,
  Search,
  ArrowLeft,
  Share,
  AlertCircle
} from "lucide-react";
import { useLocation } from "wouter";

interface ATSAnalysis {
  overallScore: number;
  scores: {
    formatting: number;
    keywords: number;
    experience: number;
    education: number;
    skills: number;
    contact: number;
  };
  strengths: string[];
  improvements: string[];
  keywords: {
    found: string[];
    missing: string[];
    recommendations: string[];
  };
  recommendations: Array<{
    category: string;
    priority: string;
    suggestion: string;
    impact: string;
  }>;
}

interface ScanResult {
  scanId: string;
  shareableSlug: string;
  createdAt: string;
  analysis: ATSAnalysis;
}

export default function ATSReport() {
  const [match, params] = useRoute("/ats-report/:slug");
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (match && params?.slug) {
      fetchScanResult(params.slug);
    }
  }, [match, params?.slug]);

  const fetchScanResult = async (slug: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/ats/scan/${slug}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("ATS scan report not found");
        }
        throw new Error("Failed to load scan results");
      }
      
      const data = await response.json();
      setScanResult(data);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreVariant = (score: number) => {
    if (score >= 80) return "default";
    if (score >= 60) return "secondary";
    return "destructive";
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const shareResult = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl);
    // You could show a toast here
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading ATS scan report...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !scanResult) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error || "ATS scan report not found"}
          </AlertDescription>
        </Alert>
        <div className="mt-6 text-center">
          <Button onClick={() => setLocation("/ats-scanner")} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Try ATS Scanner
          </Button>
        </div>
      </div>
    );
  }

  const { analysis } = scanResult;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">ATS Resume Analysis Report</h1>
            <p className="text-muted-foreground">
              Scanned on {new Date(scanResult.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={shareResult} variant="outline" size="sm" data-testid="button-share-report">
              <Share className="w-4 h-4 mr-2" />
              Share Report
            </Button>
            <Button onClick={() => setLocation("/ats-scanner")} variant="outline" size="sm" data-testid="button-new-scan">
              <FileText className="w-4 h-4 mr-2" />
              Scan New Resume
            </Button>
          </div>
        </div>
      </div>

      {/* Overall Score */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(analysis.overallScore)}`} data-testid="text-overall-score">
                {analysis.overallScore}
              </div>
              <p className="text-lg text-muted-foreground">Overall ATS Score</p>
              <Badge variant={getScoreVariant(analysis.overallScore)} className="mt-2">
                {analysis.overallScore >= 80 ? 'Excellent' : 
                 analysis.overallScore >= 60 ? 'Good' : 'Needs Improvement'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Scores */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Detailed Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {Object.entries(analysis.scores).map(([category, score]) => (
              <div key={category}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium capitalize">{category}</span>
                  <span className={`text-sm font-bold ${getScoreColor(score)}`}>{score}%</span>
                </div>
                <Progress value={score} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tabs for detailed analysis */}
      <Tabs defaultValue="strengths" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="strengths">Strengths</TabsTrigger>
          <TabsTrigger value="improvements">Improvements</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="strengths">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-600">
                <CheckCircle className="w-5 h-5 mr-2" />
                Resume Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analysis.strengths.map((strength, index) => (
                  <div key={index} className="flex items-start">
                    <Star className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{strength}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="improvements">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-600">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Areas for Improvement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analysis.improvements.map((improvement, index) => (
                  <div key={index} className="flex items-start">
                    <TrendingUp className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{improvement}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keywords">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Keywords Found</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.found.map((keyword, index) => (
                    <Badge key={index} variant="default" className="bg-green-100 text-green-800">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Missing Keywords</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.missing.map((keyword, index) => (
                    <Badge key={index} variant="destructive" className="bg-red-100 text-red-800">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Keyword Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {analysis.keywords.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start">
                      <Search className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{rec}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recommendations">
          <div className="space-y-4">
            {analysis.recommendations.map((rec, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{rec.category}</Badge>
                      <Badge variant={getPriorityColor(rec.priority)}>
                        {rec.priority} priority
                      </Badge>
                    </div>
                  </div>
                  <h4 className="font-semibold mb-2">{rec.suggestion}</h4>
                  <p className="text-sm text-muted-foreground">{rec.impact}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* CTA Section */}
      <Card className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Want to improve your resume further?</h3>
            <p className="text-muted-foreground mb-4">
              Get AI-powered resume writing, cover letter generation, and LinkedIn optimization
            </p>
            <Button onClick={() => setLocation("/signup")} size="lg" data-testid="button-upgrade-cta">
              Upgrade with AI Career Tools
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}