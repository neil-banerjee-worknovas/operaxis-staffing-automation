import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  FileText, 
  Search, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle,
  Target,
  Star,
  Share,
  Download
} from "lucide-react";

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
  analysis: ATSAnalysis;
}

export default function ATSScanner() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [, setLocation] = useLocation();

  const scanMutation = useMutation({
    mutationFn: async (data: { resumeText: string; jobDescription?: string; fileName?: string }) => {
      const response = await apiRequest('POST', '/api/ats/scan-resume', data);
      return await response.json();
    },
    onSuccess: (result) => {
      setScanResult(result);
    }
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setResumeText(text);
    };
    reader.readAsText(file);
  };

  const handleScan = () => {
    if (!resumeText.trim()) return;
    
    scanMutation.mutate({
      resumeText: resumeText.trim(),
      jobDescription: jobDescription.trim() || undefined,
      fileName: fileName || undefined
    });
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
    if (scanResult) {
      const shareUrl = `${window.location.origin}/ats-report/${scanResult.shareableSlug}`;
      navigator.clipboard.writeText(shareUrl);
      // You could show a toast here
    }
  };

  if (scanResult) {
    const { analysis } = scanResult;

    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">ATS Resume Analysis Results</h1>
              <p className="text-muted-foreground">
                Your resume has been analyzed for ATS compatibility
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={shareResult} variant="outline" size="sm">
                <Share className="w-4 h-4 mr-2" />
                Share Report
              </Button>
              <Button onClick={() => {setScanResult(null); setResumeText(""); setJobDescription("");}} variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                New Scan
              </Button>
            </div>
          </div>
        </div>

        {/* Overall Score */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className={`text-6xl font-bold mb-2 ${getScoreColor(analysis.overallScore)}`}>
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
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Free ATS Resume Scanner</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Get instant AI-powered analysis of how well your resume performs with 
          Applicant Tracking Systems (ATS)
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Upload Your Resume
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="file-upload">Upload Resume File (optional)</Label>
            <Input
              id="file-upload"
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              className="mt-2"
              data-testid="input-resume-file"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Supported formats: .txt files only
            </p>
          </div>

          <div>
            <Label htmlFor="resume-text">
              Or Paste Resume Text <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="resume-text"
              placeholder="Copy and paste your resume text here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="min-h-[200px] mt-2"
              data-testid="input-resume-text"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Copy your resume content from any document and paste it here
            </p>
          </div>

          <div>
            <Label htmlFor="job-description">
              Job Description (optional)
            </Label>
            <Textarea
              id="job-description"
              placeholder="Paste the job description you're applying for to get targeted keyword analysis..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="min-h-[120px] mt-2"
              data-testid="input-job-description"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Adding a job description will provide more specific keyword recommendations
            </p>
          </div>

          {scanMutation.error && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                {scanMutation.error.message || "An error occurred while analyzing your resume"}
              </AlertDescription>
            </Alert>
          )}

          <Button 
            onClick={handleScan}
            disabled={!resumeText.trim() || scanMutation.isPending}
            className="w-full"
            size="lg"
            data-testid="button-scan-resume"
          >
            {scanMutation.isPending ? (
              <>
                <Search className="w-4 h-4 mr-2 animate-spin" />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Scan Resume for ATS Compatibility
              </>
            )}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            <p>✓ 100% Free • ✓ No Sign-up Required • ✓ Instant Results</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}