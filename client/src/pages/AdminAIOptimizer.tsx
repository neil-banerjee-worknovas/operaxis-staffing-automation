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

// Real data structure matching database schema
interface OptimizerScan {
  id: string; // This is the 'rid'
  filename: string;
  mimeType: string;
  fileSize: number;
  extractedText?: string;
  enhancedText?: string;
  projectedScore?: number; // 0-100
  paymentVerified: boolean;
  paymentIntentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Helper functions for processing data
const getStatusFromScan = (scan: OptimizerScan): 'pending' | 'analyzing' | 'completed' | 'failed' => {
  if (scan.enhancedText) return 'completed';
  if (scan.extractedText) return 'analyzing';
  return 'pending';
};

const getDisplayScore = (score?: number): number => {
  return score || 0;
};

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const statusColors = {
  pending: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  analyzing: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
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

const ScanDetailsDialog = ({ scan }: { scan: OptimizerScan }) => {
  const status = getStatusFromScan(scan);
  const score = getDisplayScore(scan.projectedScore);
  
  return (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI Optimizer Scan: {scan.filename}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Scan Information */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Scan Details</h3>
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">File:</span>
                <span className="ml-2 font-medium">{scan.filename}</span>
              </div>
              <div>
                <span className="text-muted-foreground">File Size:</span>
                <span className="ml-2">{formatFileSize(scan.fileSize)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Upload Date:</span>
                <span className="ml-2">{new Date(scan.createdAt).toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Payment Status:</span>
                <span className="ml-2">
                  <Badge className={scan.paymentVerified ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                    {scan.paymentVerified ? "Verified" : "Pending"}
                  </Badge>
                </span>
              </div>
              {scan.projectedScore && (
                <div>
                  <span className="text-muted-foreground">Projected Score:</span>
                  <span className="ml-2 font-medium text-primary">{scan.projectedScore}/100</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Processing Status */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Processing Status</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                scan.extractedText ? 'bg-green-500' : 'bg-gray-300'
              }`} />
              <span className="text-sm">Text Extraction</span>
              {scan.extractedText && <CheckCircle className="w-4 h-4 text-green-500" />}
            </div>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                scan.enhancedText ? 'bg-green-500' : scan.extractedText ? 'bg-yellow-500' : 'bg-gray-300'
              }`} />
              <span className="text-sm">AI Enhancement</span>
              {scan.enhancedText && <CheckCircle className="w-4 h-4 text-green-500" />}
            </div>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                scan.paymentVerified ? 'bg-green-500' : 'bg-yellow-500'
              }`} />
              <span className="text-sm">Payment Verification</span>
              {scan.paymentVerified && <CheckCircle className="w-4 h-4 text-green-500" />}
            </div>
          </div>
        </div>

        {/* Content Preview */}
        {scan.extractedText && (
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Extracted Content Preview</h3>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg max-h-40 overflow-y-auto">
              <pre className="text-xs whitespace-pre-wrap text-muted-foreground">
                {scan.extractedText.substring(0, 500)}{scan.extractedText.length > 500 ? '...' : ''}
              </pre>
            </div>
          </div>
        )}

        {/* Status */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Status:</span>
            <Badge className={statusColors[status]}>
              {status.toUpperCase()}
            </Badge>
          </div>
          {scan.enhancedText && scan.paymentVerified && (
            <Button size="sm" variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Download Enhanced Resume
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

  // Fetch real optimizer scans data
  const { data: scans, isLoading, error } = useQuery<OptimizerScan[]>({
    queryKey: ["/api/admin/optimizer-scans"],
    refetchInterval: 2 * 60 * 1000, // Refresh every 2 minutes to reduce server load
  });

  // Handle loading and error states
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span>Error Loading Scans</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Unable to load optimizer scans. Please try again later.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const scanList = scans || [];

  // Filter scans
  const filteredScans = scanList.filter(scan => {
    const matchesSearch = !searchTerm || 
      scan.filename.toLowerCase().includes(searchTerm.toLowerCase());
    
    const scanStatus = getStatusFromScan(scan);
    const matchesStatus = statusFilter === "all" || scanStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate status counts
  const statusCounts = scanList.reduce((acc, scan) => {
    const status = getStatusFromScan(scan);
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Calculate averages from scans with projected scores
  const scansWithScores = scanList.filter(s => s.projectedScore && s.projectedScore > 0);
  const avgProjectedScore = scansWithScores.length > 0
    ? scansWithScores.reduce((sum, s) => sum + (s.projectedScore || 0), 0) / scansWithScores.length
    : 0;
  
  // Calculate file size statistics
  const avgFileSize = scanList.length > 0
    ? scanList.reduce((sum, s) => sum + s.fileSize, 0) / scanList.length
    : 0;
  
  // Calculate payment verification rate
  const paymentVerificationRate = scanList.length > 0
    ? (scanList.filter(s => s.paymentVerified).length / scanList.length) * 100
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
                <div className="text-2xl font-bold">{scanList.length}</div>
              </div>
              <div className="text-xs text-muted-foreground">Total Scans</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Target className="w-4 h-4 text-blue-500" />
                <div className="text-2xl font-bold">{avgProjectedScore.toFixed(0)}</div>
              </div>
              <div className="text-xs text-muted-foreground">Avg Projected Score</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <BarChart className="w-4 h-4 text-green-500" />
                <div className="text-2xl font-bold">{formatFileSize(avgFileSize)}</div>
              </div>
              <div className="text-xs text-muted-foreground">Avg File Size</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-primary" />
                <div className="text-2xl font-bold">{paymentVerificationRate.toFixed(1)}%</div>
              </div>
              <div className="text-xs text-muted-foreground">Payment Verified</div>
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
                    placeholder="Search by filename..."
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
                  <TableHead>File Size</TableHead>
                  <TableHead>Projected Score</TableHead>
                  <TableHead>Payment Status</TableHead>
                  <TableHead>Processing Status</TableHead>
                  <TableHead>Upload Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredScans.map((scan) => {
                  const status = getStatusFromScan(scan);
                  const StatusIcon = statusIcons[status];
                  const projectedScore = getDisplayScore(scan.projectedScore);
                  
                  return (
                    <TableRow key={scan.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium text-sm">{scan.filename}</div>
                            <div className="text-xs text-muted-foreground">
                              {scan.mimeType}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{formatFileSize(scan.fileSize)}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {projectedScore > 0 ? (
                            <div className={`text-sm font-medium ${
                              projectedScore < 60 ? 'text-red-500' : 
                              projectedScore < 80 ? 'text-yellow-500' : 
                              'text-green-500'
                            }`}>
                              {projectedScore}/100
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">Not analyzed</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge className={scan.paymentVerified ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"}>
                            {scan.paymentVerified ? "Verified" : "Pending"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <Badge className={statusColors[status]}>
                            {status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {new Date(scan.createdAt).toLocaleDateString()}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          {scan.enhancedText && scan.paymentVerified && (
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              data-testid={`download-scan-${scan.id}`}
                              onClick={() => {
                                // Create and trigger download for enhanced resume
                                const element = document.createElement('a');
                                element.setAttribute('href', `/api/optimizer/download/${scan.id}`);
                                element.setAttribute('download', `${scan.filename.replace(/\.[^/.]+$/, '')}_enhanced.pdf`);
                                element.click();
                              }}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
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