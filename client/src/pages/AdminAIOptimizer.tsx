import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Brain, 
  Search, 
  Filter, 
  MoreHorizontal,
  FileText,
  Target,
  TrendingUp,
  Download,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  BarChart,
  Eye
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Mock data structure for AI Optimizer scans
interface AIOptimizerScan {
  id: string;
  profileId?: string;
  fileName: string;
  originalScore: number;
  optimizedScore: number;
  improvementPercentage: number;
  status: 'pending' | 'analyzing' | 'completed' | 'failed';
  scanDate: Date;
  completedAt?: Date;
  issues: Array<{
    type: 'keyword' | 'format' | 'content' | 'structure';
    severity: 'low' | 'medium' | 'high' | 'critical';
    title: string;
    description: string;
    suggestion: string;
  }>;
  optimizations: Array<{
    category: string;
    applied: boolean;
    impact: number;
    description: string;
  }>;
  userEmail?: string;
  downloadCount: number;
}

// Mock data for demonstration
const mockScans: AIOptimizerScan[] = [
  {
    id: "1",
    profileId: "user1",
    fileName: "john_doe_resume.pdf",
    originalScore: 72,
    optimizedScore: 91,
    improvementPercentage: 26.4,
    status: "completed",
    scanDate: new Date("2024-01-15"),
    completedAt: new Date("2024-01-15"),
    userEmail: "john.doe@email.com",
    downloadCount: 3,
    issues: [
      {
        type: "keyword",
        severity: "high",
        title: "Missing Industry Keywords",
        description: "Your resume lacks key industry-specific terms",
        suggestion: "Add relevant technical keywords like 'React', 'Node.js', 'AWS'"
      },
      {
        type: "format",
        severity: "medium", 
        title: "Inconsistent Formatting",
        description: "Date formats and bullet points are inconsistent",
        suggestion: "Standardize all date formats and use consistent bullet styles"
      }
    ],
    optimizations: [
      {
        category: "Keywords",
        applied: true,
        impact: 15,
        description: "Added industry-specific keywords and technical terms"
      },
      {
        category: "Structure",
        applied: true,
        impact: 8,
        description: "Reorganized sections for better ATS parsing"
      }
    ]
  },
  {
    id: "2",
    profileId: "user2",
    fileName: "sarah_smith_cv.pdf",
    originalScore: 68,
    optimizedScore: 85,
    improvementPercentage: 25.0,
    status: "completed",
    scanDate: new Date("2024-01-14"),
    completedAt: new Date("2024-01-14"),
    userEmail: "sarah.smith@email.com",
    downloadCount: 1,
    issues: [
      {
        type: "content",
        severity: "high",
        title: "Weak Achievement Descriptions",
        description: "Accomplishments lack quantifiable metrics",
        suggestion: "Add specific numbers, percentages, and measurable outcomes"
      }
    ],
    optimizations: [
      {
        category: "Content Enhancement",
        applied: true,
        impact: 12,
        description: "Enhanced achievement descriptions with quantifiable metrics"
      }
    ]
  },
  {
    id: "3",
    profileId: "user3",
    fileName: "mike_johnson_resume.docx",
    originalScore: 45,
    optimizedScore: 78,
    improvementPercentage: 73.3,
    status: "analyzing",
    scanDate: new Date("2024-01-16"),
    userEmail: "mike.johnson@email.com",
    downloadCount: 0,
    issues: [],
    optimizations: []
  }
];

const statusColors = {
  pending: "bg-gray-100 text-gray-800",
  analyzing: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800"
};

const statusIcons = {
  pending: Clock,
  analyzing: Zap,
  completed: CheckCircle,
  failed: AlertTriangle
};

const severityColors = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800"
};

const ScanDetailsDialog = ({ scan }: { scan: AIOptimizerScan }) => {
  return (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI Optimization Report: {scan.fileName}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Score Improvement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-500">{scan.originalScore}</div>
              <div className="text-xs text-muted-foreground">Original Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-500">{scan.optimizedScore}</div>
              <div className="text-xs text-muted-foreground">Optimized Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">+{scan.improvementPercentage}%</div>
              <div className="text-xs text-muted-foreground">Improvement</div>
            </CardContent>
          </Card>
        </div>

        {/* User Information */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Scan Information</h3>
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">User Email:</span>
                <span className="ml-2 font-medium">{scan.userEmail}</span>
              </div>
              <div>
                <span className="text-muted-foreground">File:</span>
                <span className="ml-2 font-medium">{scan.fileName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Scan Date:</span>
                <span className="ml-2">{scan.scanDate.toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Downloads:</span>
                <span className="ml-2">{scan.downloadCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Score Progress</span>
            <span className="text-sm text-muted-foreground">
              {scan.originalScore} → {scan.optimizedScore}
            </span>
          </div>
          <Progress value={(scan.optimizedScore / 100) * 100} className="h-3" />
        </div>

        {/* Issues Found */}
        {scan.issues.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-3">Issues Identified</h3>
            <div className="space-y-3">
              {scan.issues.map((issue, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-sm">{issue.title}</h4>
                      <Badge className={severityColors[issue.severity]}>
                        {issue.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {issue.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                  <div className="text-sm bg-blue-50 dark:bg-blue-900/20 p-2 rounded border-l-4 border-blue-400">
                    <span className="font-medium text-blue-700 dark:text-blue-300">Suggestion: </span>
                    {issue.suggestion}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Applied Optimizations */}
        {scan.optimizations.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-3">Applied Optimizations</h3>
            <div className="space-y-2">
              {scan.optimizations.map((opt, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <div>
                      <div className="text-sm font-medium">{opt.category}</div>
                      <div className="text-xs text-muted-foreground">{opt.description}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">+{opt.impact} pts</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Status:</span>
            <Badge className={statusColors[scan.status]}>
              {scan.status.toUpperCase()}
            </Badge>
          </div>
          {scan.status === 'completed' && (
            <Button size="sm" variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
          )}
        </div>
      </div>
    </DialogContent>
  );
};

export default function AdminAIOptimizer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Using mock data for demonstration
  const scans = mockScans;

  // Filter scans
  const filteredScans = scans.filter(scan => {
    const matchesSearch = !searchTerm || 
      scan.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scan.userEmail?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || scan.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const statusCounts = scans.reduce((acc, scan) => {
    acc[scan.status] = (acc[scan.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Calculate averages
  const completedScans = scans.filter(s => s.status === 'completed');
  const avgOriginalScore = completedScans.length > 0 
    ? completedScans.reduce((sum, s) => sum + s.originalScore, 0) / completedScans.length
    : 0;
  const avgOptimizedScore = completedScans.length > 0
    ? completedScans.reduce((sum, s) => sum + s.optimizedScore, 0) / completedScans.length 
    : 0;
  const avgImprovement = completedScans.length > 0
    ? completedScans.reduce((sum, s) => sum + s.improvementPercentage, 0) / completedScans.length
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-ink flex items-center gap-2">
                <Brain className="w-8 h-8 text-primary" />
                AI Career Optimizer
              </h1>
              <p className="text-muted-foreground mt-1">
                Monitor AI resume optimization scans and performance metrics
              </p>
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-primary" />
                <div className="text-2xl font-bold">{scans.length}</div>
              </div>
              <div className="text-xs text-muted-foreground">Total Scans</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Target className="w-4 h-4 text-blue-500" />
                <div className="text-2xl font-bold">{avgOriginalScore.toFixed(0)}</div>
              </div>
              <div className="text-xs text-muted-foreground">Avg Original Score</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <BarChart className="w-4 h-4 text-green-500" />
                <div className="text-2xl font-bold">{avgOptimizedScore.toFixed(0)}</div>
              </div>
              <div className="text-xs text-muted-foreground">Avg Optimized Score</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-primary" />
                <div className="text-2xl font-bold">+{avgImprovement.toFixed(1)}%</div>
              </div>
              <div className="text-xs text-muted-foreground">Avg Improvement</div>
            </CardContent>
          </Card>
        </div>

        {/* Status Breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {Object.entries(statusCounts).map(([status, count]) => {
            const StatusIcon = statusIcons[status as keyof typeof statusIcons];
            return (
              <Card key={status} className="text-center">
                <CardContent className="p-4">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <StatusIcon className="w-4 h-4" />
                    <div className="text-2xl font-bold">{count}</div>
                  </div>
                  <div className="text-xs text-muted-foreground capitalize">{status}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by filename or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="search-scans"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="analyzing">Analyzing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Scans Table */}
        <Card>
          <CardHeader>
            <CardTitle>AI Optimization Scans ({filteredScans.length})</CardTitle>
            <CardDescription>
              Click on any scan to view detailed optimization report
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Original Score</TableHead>
                  <TableHead>Optimized Score</TableHead>
                  <TableHead>Improvement</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Scan Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredScans.map((scan) => {
                  const StatusIcon = statusIcons[scan.status];
                  
                  return (
                    <TableRow key={scan.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium text-sm">{scan.fileName}</div>
                            {scan.downloadCount > 0 && (
                              <div className="text-xs text-muted-foreground">
                                Downloaded {scan.downloadCount} times
                              </div>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{scan.userEmail}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`text-sm font-medium ${scan.originalScore < 60 ? 'text-red-500' : scan.originalScore < 80 ? 'text-yellow-500' : 'text-green-500'}`}>
                            {scan.originalScore}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`text-sm font-medium ${scan.optimizedScore < 60 ? 'text-red-500' : scan.optimizedScore < 80 ? 'text-yellow-500' : 'text-green-500'}`}>
                            {scan.optimizedScore}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium text-green-600">
                            +{scan.improvementPercentage}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <Badge className={statusColors[scan.status]}>
                            {scan.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {scan.scanDate.toLocaleDateString()}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            data-testid={`download-scan-${scan.id}`}
                            onClick={() => {
                              // Create and trigger download for optimized resume
                              const element = document.createElement('a');
                              element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(`Optimized Resume for ${scan.userEmail}\nOriginal Score: ${scan.originalScore}\nOptimized Score: ${scan.optimizedScore}\nImprovement: +${scan.improvementPercentage}%\n\nOptimized on: ${scan.scanDate.toLocaleDateString()}`)}`);
                              element.setAttribute('download', `${scan.fileName.replace('.pdf', '')}_optimized.txt`);
                              element.style.display = 'none';
                              document.body.appendChild(element);
                              element.click();
                              document.body.removeChild(element);
                            }}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" data-testid={`view-scan-${scan.id}`}>
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <ScanDetailsDialog scan={scan} />
                          </Dialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {filteredScans.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Brain className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No AI optimization scans found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}