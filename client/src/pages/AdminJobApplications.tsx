import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Users, 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Phone,
  FileText,
  Calendar,
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  Download,
  Building2,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface JobApplication {
  id: string;
  jobId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
  resumeText?: string;
  coverLetter?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  yearsExperience?: number;
  currentSalary?: string;
  expectedSalary?: string;
  availabilityDate?: Date;
  status: string;
  notes?: string;
  // AI Scoring fields
  aiScore?: number;
  aiScoreBreakdown?: {
    technicalSkills: { score: number; maxScore: number; feedback: string };
    experienceLevel: { score: number; maxScore: number; feedback: string };
    requirementsCoverage: { score: number; maxScore: number; feedback: string };
    jobTypeCompatibility: { score: number; maxScore: number; feedback: string };
    industryFit: { score: number; maxScore: number; feedback: string };
  };
  aiInsights?: string;
  aiScoredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
}

const statusColors = {
  submitted: "bg-blue-100 text-blue-800",
  reviewing: "bg-yellow-100 text-yellow-800", 
  interviewing: "bg-purple-100 text-purple-800",
  rejected: "bg-red-100 text-red-800",
  hired: "bg-green-100 text-green-800"
};

const statusIcons = {
  submitted: Clock,
  reviewing: Eye,
  interviewing: Users,
  rejected: AlertTriangle,
  hired: CheckCircle
};

const ApplicationDetailsDialog = ({ application, job }: { application: JobApplication; job?: Job }) => {
  const { toast } = useToast();

  const updateApplicationMutation = useMutation({
    mutationFn: async (data: { status: string; notes?: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/job-applications/${application.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/job-applications"] });
      toast({
        title: "Application Updated",
        description: "Status updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update application",
        variant: "destructive",
      });
    },
  });

  const scoreApplicationMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/admin/applications/${application.id}/score`, {});
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/job-applications"] });
      toast({
        title: "AI Scoring Complete",
        description: "Candidate has been scored successfully using AI analysis",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Scoring Failed",
        description: error.message || "Failed to score application with AI",
        variant: "destructive",
      });
    },
  });

  const handleStatusUpdate = (newStatus: string) => {
    updateApplicationMutation.mutate({ status: newStatus });
  };

  const handleAIScore = () => {
    scoreApplicationMutation.mutate();
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-50";
    if (score >= 60) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>
          {application.firstName} {application.lastName}
        </DialogTitle>
        <DialogDescription>
          Application for {job?.title || 'Unknown Position'} at {job?.company || 'Unknown Company'}
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Contact Information
            </h4>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium">Email:</span>
                <a href={`mailto:${application.email}`} className="text-blue-600 hover:underline ml-2">
                  {application.email}
                </a>
              </div>
              {application.phone && (
                <div>
                  <span className="font-medium">Phone:</span>
                  <a href={`tel:${application.phone}`} className="text-blue-600 hover:underline ml-2">
                    {application.phone}
                  </a>
                </div>
              )}
              {application.linkedinUrl && (
                <div>
                  <span className="font-medium">LinkedIn:</span>
                  <a href={application.linkedinUrl.startsWith('http') ? application.linkedinUrl : `https://${application.linkedinUrl}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                    View Profile
                  </a>
                </div>
              )}
              {application.portfolioUrl && (
                <div>
                  <span className="font-medium">Portfolio:</span>
                  <a href={application.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                    View Portfolio
                  </a>
                </div>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Experience & Salary
            </h4>
            <div className="space-y-2 text-sm">
              {application.yearsExperience !== undefined && (
                <div>
                  <span className="font-medium">Experience:</span>
                  <span className="ml-2">{application.yearsExperience} years</span>
                </div>
              )}
              {application.currentSalary && (
                <div>
                  <span className="font-medium">Current Salary:</span>
                  <span className="ml-2">${application.currentSalary}</span>
                </div>
              )}
              {application.expectedSalary && (
                <div>
                  <span className="font-medium">Expected Salary:</span>
                  <span className="ml-2">${application.expectedSalary}</span>
                </div>
              )}
              {application.availabilityDate && (
                <div>
                  <span className="font-medium">Available:</span>
                  <span className="ml-2">
                    {new Date(application.availabilityDate).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resume */}
        {application.resumeUrl && (
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Resume
            </h4>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (!application.resumeUrl) return;
                // Construct proper URL for both development and production
                const baseUrl = window.location.origin;
                const resumeUrl = application.resumeUrl.startsWith('http') 
                  ? application.resumeUrl 
                  : `${baseUrl}${application.resumeUrl}`;
                window.open(resumeUrl, '_blank');
              }}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </Button>
          </div>
        )}

        {/* Cover Letter */}
        {application.coverLetter && (
          <div>
            <h4 className="font-semibold mb-2">Cover Letter</h4>
            <div className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-wrap">
              {application.coverLetter}
            </div>
          </div>
        )}

        {/* Status Management */}
        <div>
          <h4 className="font-semibold mb-3">Application Status</h4>
          <div className="flex flex-wrap gap-2">
            {Object.keys(statusColors).map((status) => {
              const StatusIcon = statusIcons[status as keyof typeof statusIcons];
              const isCurrentStatus = application.status === status;
              
              return (
                <Button
                  key={status}
                  variant={isCurrentStatus ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => !isCurrentStatus && handleStatusUpdate(status)}
                  disabled={updateApplicationMutation.isPending || isCurrentStatus}
                  className={`flex items-center gap-2 ${isCurrentStatus ? 'bg-primary' : ''}`}
                >
                  <StatusIcon className="w-4 h-4" />
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              );
            })}
          </div>
        </div>

        {/* AI Scoring Section */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI Candidate Analysis
            </h4>
            <Button
              onClick={handleAIScore}
              disabled={scoreApplicationMutation.isPending || !application.resumeText}
              size="sm"
              className="flex items-center gap-2"
              data-testid={`ai-score-${application.id}`}
            >
              {scoreApplicationMutation.isPending ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  {application.aiScore ? 'Re-Score with AI' : 'Score with AI'}
                </>
              )}
            </Button>
          </div>

          {!application.resumeText && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
              Resume text not available. AI scoring requires resume content to be extracted.
            </div>
          )}

          {application.aiScore !== undefined && application.aiScoreBreakdown && (
            <div className="space-y-4">
              {/* Overall Score */}
              <div className={`rounded-lg p-6 ${getScoreColor(application.aiScore)}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium opacity-80">Overall Match Score</div>
                    <div className="text-4xl font-bold mt-1">{application.aiScore}/100</div>
                    <div className={`inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-full text-sm font-medium ${getScoreBadgeColor(application.aiScore)} text-white`}>
                      <TrendingUp className="w-4 h-4" />
                      {application.aiScore >= 80 ? 'Strong Match' : application.aiScore >= 60 ? 'Good Match' : 'Below Threshold'}
                    </div>
                  </div>
                  {application.aiScoredAt && (
                    <div className="text-xs opacity-70">
                      Scored {new Date(application.aiScoredAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>

              {/* Score Breakdown */}
              <div className="space-y-3">
                <h5 className="font-semibold text-sm">Detailed Breakdown</h5>
                {Object.entries(application.aiScoreBreakdown).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-sm font-bold">
                        {value.score}/{value.maxScore}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className={`h-2 rounded-full ${
                          (value.score / value.maxScore) * 100 >= 80 ? 'bg-green-500' :
                          (value.score / value.maxScore) * 100 >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${(value.score / value.maxScore) * 100}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-600">{value.feedback}</p>
                  </div>
                ))}
              </div>

              {/* AI Insights */}
              {application.aiInsights && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h5 className="font-semibold text-sm mb-2 text-purple-900">AI Insights & Recommendation</h5>
                  <p className="text-sm text-purple-800">{application.aiInsights}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Application Dates */}
        <div className="pt-4 border-t text-sm text-gray-500">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium">Applied:</span>
              <span className="ml-2">{new Date(application.createdAt).toLocaleString()}</span>
            </div>
            <div>
              <span className="font-medium">Last Updated:</span>
              <span className="ml-2">{new Date(application.updatedAt).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
};

export default function AdminJobApplications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [jobSearchTerm, setJobSearchTerm] = useState<string>("");
  const [scoreSort, setScoreSort] = useState<string>("none");

  const { data: applications = [], isLoading: isLoadingApplications } = useQuery<JobApplication[]>({
    queryKey: ["/api/admin/job-applications"],
  });

  const { data: jobs = [] } = useQuery<Job[]>({
    queryKey: ["/api/admin/jobs"],
  });

  const getJobById = (jobId: string) => jobs.find(job => job.id === jobId);

  // Filter and sort applications
  let filteredApplications = applications.filter(app => {
    const matchesSearch = 
      app.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === "all" || app.status === selectedStatus;
    const job = getJobById(app.jobId);
    const matchesJob = jobSearchTerm === "" || 
      (job && (
        job.title.toLowerCase().includes(jobSearchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(jobSearchTerm.toLowerCase())
      ));
    
    return matchesSearch && matchesStatus && matchesJob;
  });

  // Apply AI score filtering and sorting
  if (scoreSort === "scored-only") {
    filteredApplications = filteredApplications.filter(app => app.aiScore !== undefined && app.aiScore !== null);
  } else if (scoreSort === "high-match") {
    filteredApplications = filteredApplications.filter(app => app.aiScore !== undefined && app.aiScore >= 80);
  } else if (scoreSort === "good-match") {
    filteredApplications = filteredApplications.filter(app => app.aiScore !== undefined && app.aiScore >= 60);
  } else if (scoreSort === "below-threshold") {
    filteredApplications = filteredApplications.filter(app => app.aiScore !== undefined && app.aiScore < 60);
  }

  // Sort by AI score
  if (scoreSort === "highest-first" || scoreSort === "scored-only") {
    filteredApplications = [...filteredApplications].sort((a, b) => {
      const scoreA = a.aiScore ?? -1;
      const scoreB = b.aiScore ?? -1;
      return scoreB - scoreA;
    });
  } else if (scoreSort === "lowest-first") {
    filteredApplications = [...filteredApplications].sort((a, b) => {
      const scoreA = a.aiScore ?? 999;
      const scoreB = b.aiScore ?? 999;
      return scoreA - scoreB;
    });
  }



  const statusCount = applications.reduce((acc: any, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});

  if (isLoadingApplications) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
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
              <Users className="w-8 h-8 text-primary" />
              Job Applications
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage and review job applications from candidates
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {Object.entries(statusCount).map(([status, count]) => {
          const StatusIcon = statusIcons[status as keyof typeof statusIcons];
          return (
            <Card key={status}>
              <CardContent className="flex items-center p-6">
                <StatusIcon className="h-8 w-8 text-muted-foreground" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </p>
                  <p className="text-2xl font-bold">{count as number}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search applicants..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="search-applications"
              />
            </div>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger data-testid="filter-status">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {Object.keys(statusColors).map((status) => (
                  <SelectItem key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Input
              placeholder="Search jobs..."
              value={jobSearchTerm}
              onChange={(e) => setJobSearchTerm(e.target.value)}
              data-testid="search-jobs"
            />

            <Select value={scoreSort} onValueChange={setScoreSort}>
              <SelectTrigger data-testid="filter-ai-score">
                <SelectValue placeholder="AI Score Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">All Applications</SelectItem>
                <SelectItem value="scored-only">Scored Only (High→Low)</SelectItem>
                <SelectItem value="highest-first">Highest Score First</SelectItem>
                <SelectItem value="lowest-first">Lowest Score First</SelectItem>
                <SelectItem value="high-match">Strong Match (≥80)</SelectItem>
                <SelectItem value="good-match">Good Match (≥60)</SelectItem>
                <SelectItem value="below-threshold">Below Threshold (&lt;60)</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              variant="secondary" 
              onClick={() => {
                setSearchTerm("");
                setSelectedStatus("all");
                setJobSearchTerm("");
                setScoreSort("none");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Applications ({filteredApplications.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredApplications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No applications found matching your criteria</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Experience</TableHead>
                  <TableHead>Expected Salary</TableHead>
                  <TableHead>AI Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Applied</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map((application) => {
                  const job = getJobById(application.jobId);
                  const StatusIcon = statusIcons[application.status as keyof typeof statusIcons];
                  
                  return (
                    <TableRow key={application.id} data-testid={`application-${application.id}`}>
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {application.firstName} {application.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">{application.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{job?.title || 'Unknown Position'}</div>
                          <div className="text-sm text-muted-foreground">{job?.company}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {application.yearsExperience !== undefined ? `${application.yearsExperience} years` : '-'}
                      </TableCell>
                      <TableCell>
                        {application.expectedSalary ? `$${application.expectedSalary}` : '-'}
                      </TableCell>
                      <TableCell>
                        {application.aiScore !== undefined && application.aiScore !== null ? (
                          <div className="flex items-center gap-2">
                            <span className={`font-semibold ${
                              application.aiScore >= 80 ? 'text-green-600' :
                              application.aiScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {application.aiScore}
                            </span>
                            <div className={`w-2 h-2 rounded-full ${
                              application.aiScore >= 80 ? 'bg-green-500' :
                              application.aiScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`} />
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">Not scored</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[application.status as keyof typeof statusColors]}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {application.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {new Date(application.createdAt).toLocaleDateString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" data-testid={`view-application-${application.id}`}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <ApplicationDetailsDialog application={application} job={job} />
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}