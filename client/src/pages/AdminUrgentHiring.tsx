import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  AlertTriangle,
  Star,
  Search,
  Filter,
  MoreHorizontal,
  MapPin,
  Building2,
  Clock,
  Users,
  ArrowLeft,
  CheckCircle,
  Eye,
  Briefcase,
  DollarSign,
  Calendar,
  Target,
  TrendingUp
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  experience: string;
  salaryRange: string;
  description: string;
  requirements: string[];
  technologies: string[];
  category: string;
  remote: boolean;
  urgent: boolean;
  active: boolean;
  postedDate: Date;
  createdAt: Date;
  applicationCount: number;
}

const urgentPriorityColors = {
  high: "bg-red-100 text-red-800 border-red-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  low: "bg-green-100 text-green-800 border-green-200"
};

const experienceLevels = {
  entry: "Entry Level",
  mid: "Mid Level", 
  senior: "Senior Level",
  lead: "Lead/Principal"
};

const jobTypes = {
  "full-time": "Full Time",
  "part-time": "Part Time",
  contract: "Contract",
  internship: "Internship"
};

const UrgentJobCard = ({ job }: { job: Job }) => {
  const { toast } = useToast();
  
  const updateJobMutation = useMutation({
    mutationFn: async (data: { urgent: boolean }) => {
      const response = await apiRequest("PATCH", `/api/admin/jobs/${job.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/jobs"] });
      toast({
        title: "Job Updated",
        description: job.urgent ? "Job removed from urgent hiring" : "Job marked as urgent hiring",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update job status",
        variant: "destructive",
      });
    },
  });

  const handleUrgentToggle = () => {
    updateJobMutation.mutate({ urgent: !job.urgent });
  };

  return (
    <Card className={`transition-all duration-200 hover:shadow-lg ${job.urgent ? 'border-red-200 bg-red-50/50' : ''}`} data-testid={`job-card-${job.id}`}>
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CardTitle className="text-lg">{job.title}</CardTitle>
              {job.urgent && (
                <Badge className="bg-red-100 text-red-800 flex items-center gap-1" data-testid={`badge-urgent-${job.id}`}>
                  <AlertTriangle className="w-3 h-3" />
                  Urgent
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1" data-testid={`job-company-${job.id}`}>
                <Building2 className="w-4 h-4" />
                {job.company}
              </div>
              <div className="flex items-center gap-1" data-testid={`job-location-${job.id}`}>
                <MapPin className="w-4 h-4" />
                {job.location}
              </div>
              <div className="flex items-center gap-1" data-testid={`job-applications-${job.id}`}>
                <Users className="w-4 h-4" />
                {job.applicationCount} applications
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground" data-testid={`label-urgent-toggle-${job.id}`}>Mark as Urgent:</span>
            <Switch
              checked={job.urgent}
              onCheckedChange={handleUrgentToggle}
              disabled={updateJobMutation.isPending}
              data-testid={`urgent-toggle-${job.id}`}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm">
              <Badge variant="secondary">{jobTypes[job.type as keyof typeof jobTypes] || job.type}</Badge>
              <Badge variant="secondary">{experienceLevels[job.experience as keyof typeof experienceLevels] || job.experience}</Badge>
              {job.remote && <Badge className="bg-blue-100 text-blue-800">Remote</Badge>}
            </div>
            <div className="text-sm font-medium text-green-600" data-testid={`job-salary-${job.id}`}>{job.salaryRange}</div>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`job-description-${job.id}`}>{job.description}</p>
          
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-1 text-xs text-muted-foreground" data-testid={`job-posted-date-${job.id}`}>
              <Calendar className="w-3 h-3" />
              Posted {new Date(job.postedDate).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/admin/jobs`}>
                <Button variant="ghost" size="sm" data-testid={`button-view-job-${job.id}`}>
                  <Eye className="w-4 h-4 mr-1" />
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function AdminUrgentHiring() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [showUrgentOnly, setShowUrgentOnly] = useState(false);

  const { data: jobs = [], isLoading: isLoadingJobs } = useQuery<Job[]>({
    queryKey: ["/api/admin/jobs"],
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "" || job.category === selectedCategory;
    const matchesType = selectedType === "" || job.type === selectedType;
    const matchesUrgent = !showUrgentOnly || job.urgent;
    
    return matchesSearch && matchesCategory && matchesType && matchesUrgent && job.active;
  });

  const urgentJobs = jobs.filter(job => job.urgent && job.active);
  const totalApplications = urgentJobs.reduce((sum, job) => sum + job.applicationCount, 0);
  const averageApplications = urgentJobs.length > 0 ? Math.round(totalApplications / urgentJobs.length) : 0;

  // Get unique categories for filter
  const categories = Array.from(new Set(jobs.map(job => job.category))).filter(Boolean);
  const types = Array.from(new Set(jobs.map(job => job.type))).filter(Boolean);

  if (isLoadingJobs) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="mb-2" data-testid="button-back-dashboard">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-navy flex items-center gap-2">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            Urgent Hiring - Featured Opportunities
          </h1>
          <p className="text-muted-foreground">
            Manage high-priority job postings and featured opportunities
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Target className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Urgent Jobs</p>
              <p className="text-2xl font-bold">{urgentJobs.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Users className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
              <p className="text-2xl font-bold">{totalApplications}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Avg Applications</p>
              <p className="text-2xl font-bold">{averageApplications}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Briefcase className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Active Jobs</p>
              <p className="text-2xl font-bold">{jobs.filter(job => job.active).length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search jobs..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="search-jobs"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger data-testid="filter-category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger data-testid="filter-type">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Types</SelectItem>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>
                    {jobTypes[type as keyof typeof jobTypes] || type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              <Switch
                id="urgent-only"
                checked={showUrgentOnly}
                onCheckedChange={setShowUrgentOnly}
                data-testid="filter-urgent-only"
              />
              <label htmlFor="urgent-only" className="text-sm font-medium">
                Urgent Only
              </label>
            </div>

            <Button 
              variant="secondary" 
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("");
                setSelectedType("");
                setShowUrgentOnly(false);
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Jobs Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold" data-testid="text-job-count">
            Job Opportunities ({filteredJobs.length})
          </h2>
          {showUrgentOnly && (
            <Badge className="bg-red-100 text-red-800 flex items-center gap-1" data-testid="badge-urgent-filter-active">
              <AlertTriangle className="w-3 h-3" />
              Showing urgent jobs only
            </Badge>
          )}
        </div>

        {filteredJobs.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8" data-testid="empty-jobs-state">
              <Briefcase className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-muted-foreground">No jobs found matching your criteria</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="jobs-grid">
            {filteredJobs.map((job) => (
              <UrgentJobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}