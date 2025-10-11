import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  Briefcase, 
  Search, 
  Filter, 
  MoreHorizontal,
  Plus,
  MapPin,
  Building,
  Users,
  ArrowLeft,
  Eye,
  Edit,
  Trash,
  Calendar,
  DollarSign
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface JobApplication {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
  coverLetter?: string;
  status: string;
  appliedDate: Date;
  createdAt: Date;
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  industry?: string;
  experience: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  technologies?: string[];
  salaryRange?: string;
  benefits?: string[];
  remote: boolean;
  active: boolean;
  postedDate: Date;
  applicationCount?: number;
  applications?: JobApplication[];
}

const jobSchema = z.object({
  title: z.string().min(1, "Job title is required"),
  company: z.string().min(1, "Company is required"),
  location: z.string().min(1, "Location is required"),
  type: z.string().min(1, "Job type is required"),
  category: z.string().min(1, "Category is required"),
  industry: z.string().optional(),
  experience: z.string().min(1, "Experience level is required"),
  description: z.string().min(1, "Description is required"),
  requirements: z.string().min(1, "Requirements are required"),
  responsibilities: z.string().min(1, "Responsibilities are required"),
  technologies: z.string().optional(),
  salaryRange: z.string().optional(),
  benefits: z.string().optional(),
  remote: z.boolean().default(false),
});

type JobFormData = z.infer<typeof jobSchema>;

const typeColors = {
  'full-time': "bg-green-100 text-green-800",
  'part-time': "bg-blue-100 text-blue-800",
  'contract': "bg-orange-100 text-orange-800",
  'freelance': "bg-purple-100 text-purple-800"
};

const experienceColors = {
  'entry': "bg-blue-100 text-blue-800",
  'mid': "bg-green-100 text-green-800",
  'senior': "bg-purple-100 text-purple-800",
  'lead': "bg-red-100 text-red-800"
};

const CreateJobDialog = ({ 
  isOpen, 
  onClose, 
  editJob 
}: { 
  isOpen: boolean, 
  onClose: () => void,
  editJob?: Job
}) => {
  const { toast } = useToast();
  const form = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: editJob ? {
      title: editJob.title,
      company: editJob.company,
      location: editJob.location,
      description: editJob.description,
      requirements: editJob.requirements?.join('\n') || "",
      responsibilities: editJob.responsibilities?.join('\n') || "",
      type: editJob.type,
      category: editJob.category,
      industry: editJob.industry || "",
      experience: editJob.experience,
      remote: editJob.remote || false,
      salaryRange: editJob.salaryRange || "",
      technologies: editJob.technologies?.join(', ') || "",
      benefits: editJob.benefits?.join('\n') || "",
    } : {
      remote: false,
    },
  });

  const createJobMutation = useMutation({
    mutationFn: async (data: JobFormData) => {
      const jobData = {
        ...data,
        requirements: data.requirements.split('\n').filter(r => r.trim()),
        responsibilities: data.responsibilities.split('\n').filter(r => r.trim()),
        technologies: data.technologies ? data.technologies.split(',').map(t => t.trim()).filter(t => t) : [],
        benefits: data.benefits ? data.benefits.split('\n').filter(b => b.trim()) : [],
        active: editJob ? editJob.active : true
      };
      
      const method = editJob ? "PATCH" : "POST";
      const url = editJob ? `/api/admin/jobs/${editJob.id}` : "/api/admin/jobs";
      const response = await apiRequest(method, url, jobData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/jobs"] });
      toast({
        title: editJob ? "Job Updated" : "Job Created",
        description: editJob ? "Job updated successfully" : "New job posting created successfully",
      });
      form.reset();
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: editJob ? "Update Failed" : "Creation Failed", 
        description: error.message || (editJob ? "Failed to update job" : "Failed to create job"),
        variant: "destructive",
      });
    }
  });

  // Reset form when editJob changes
  useEffect(() => {
    if (editJob) {
      form.reset({
        title: editJob.title,
        company: editJob.company,
        location: editJob.location,
        description: editJob.description,
        requirements: editJob.requirements?.join('\n') || "",
        responsibilities: editJob.responsibilities?.join('\n') || "",
        type: editJob.type,
        category: editJob.category,
        industry: editJob.industry || "",
        experience: editJob.experience,
        remote: editJob.remote || false,
        salaryRange: editJob.salaryRange || "",
        technologies: editJob.technologies?.join(', ') || "",
        benefits: editJob.benefits?.join('\n') || "",
      });
    } else {
      form.reset({
        remote: false,
      });
    }
  }, [editJob, form]);

  const handleSubmit = (data: JobFormData) => {
    createJobMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editJob ? "Edit Job Posting" : "Create New Job Posting"}</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Senior Software Engineer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company</FormLabel>
                    <FormControl>
                      <Input placeholder="Tech Innovations Inc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="Austin, TX" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="salaryRange"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Salary Range</FormLabel>
                    <FormControl>
                      <Input placeholder="$80k - $120k" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Job Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select job type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="freelance">Freelance</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="software-development">Software Development</SelectItem>
                        <SelectItem value="data-science">Data Science</SelectItem>
                        <SelectItem value="devops">DevOps</SelectItem>
                        <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                        <SelectItem value="product-management">Product Management</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                        <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                        <SelectItem value="senior">Senior Level (6-10 years)</SelectItem>
                        <SelectItem value="lead">Lead/Executive (10+ years)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Industry Field */}
            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry (Optional)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., FinTech, Healthcare, Gaming, E-commerce, SaaS, Cybersecurity" 
                      {...field} 
                    />
                  </FormControl>
                  <div className="text-sm text-muted-foreground">
                    Helps AI scoring understand industry-specific requirements
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Remote Work */}
            <FormField
              control={form.control}
              name="remote"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Remote Work</FormLabel>
                    <div className="text-sm text-muted-foreground">
                      Allow remote or hybrid work for this position
                    </div>
                  </div>
                  <FormControl>
                    <input
                      type="checkbox"
                      checked={field.value}
                      onChange={field.onChange}
                      className="h-4 w-4"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Long Text Fields */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe the role, company culture, and what makes this opportunity unique..." 
                      className="min-h-[100px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="requirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Requirements (one per line)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Bachelor's degree in Computer Science
5+ years of React experience
Strong TypeScript skills"
                        className="min-h-[120px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="responsibilities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Responsibilities (one per line)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Develop and maintain React applications
Collaborate with design team
Code reviews and mentoring"
                        className="min-h-[120px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="technologies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Technologies (comma separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="React, TypeScript, Node.js, AWS" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="benefits"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Benefits (one per line)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Health insurance
401(k) matching
Flexible PTO"
                        className="min-h-[80px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end space-x-2">
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={createJobMutation.isPending}>
                {createJobMutation.isPending 
                  ? (editJob ? "Updating..." : "Creating...") 
                  : (editJob ? "Update Job" : "Create Job")
                }
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

const JobDetailsDialog = ({ job, onEdit }: { job: Job, onEdit: (job: Job) => void }) => {
  const { toast } = useToast();

  const updateJobMutation = useMutation({
    mutationFn: async (data: { active: boolean }) => {
      const response = await apiRequest("PATCH", `/api/admin/jobs/${job.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/jobs"] });
      toast({
        title: "Job Updated",
        description: "Job status updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed", 
        description: error.message || "Failed to update job",
        variant: "destructive",
      });
    }
  });

  const handleToggleActive = () => {
    updateJobMutation.mutate({ active: !job.active });
  };

  return (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center justify-between">
          <span>{job.title}</span>
          <div className="flex items-center gap-2">
            <Badge variant={job.active ? "default" : "secondary"}>
              {job.active ? "Active" : "Inactive"}
            </Badge>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onEdit(job)}
              data-testid={`edit-job-${job.id}`}
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button
              size="sm"
              variant={job.active ? "secondary" : "primary"}
              onClick={handleToggleActive}
              data-testid={`toggle-job-${job.id}`}
            >
              {job.active ? "Deactivate" : "Activate"}
            </Button>
          </div>
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Job Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">{job.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>{job.location}</span>
              {job.remote && <Badge variant="outline">Remote OK</Badge>}
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-muted-foreground" />
              <Badge className={typeColors[job.type as keyof typeof typeColors]}>
                {job.type.replace('-', ' ').toUpperCase()}
              </Badge>
              <Badge className={experienceColors[job.experience as keyof typeof experienceColors]}>
                {job.experience.toUpperCase()}
              </Badge>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
            </div>
            {job.salaryRange && (
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <span>{job.salaryRange}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span 
                className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline"
                onClick={() => navigate(`/admin/job-applications?jobId=${job.id}`)}
                data-testid={`view-applications-${job.id}`}
              >
                {job.applicationCount || 0} applications
              </span>
            </div>
          </div>
        </div>

        {/* Job Description */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Description</h3>
          <p className="text-sm bg-gray-50 dark:bg-gray-800 p-4 rounded-lg whitespace-pre-wrap">
            {job.description}
          </p>
        </div>

        {/* Requirements and Responsibilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Requirements</h3>
            <ul className="text-sm space-y-1">
              {job.requirements?.map((req, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Responsibilities</h3>
            <ul className="text-sm space-y-1">
              {job.responsibilities?.map((resp, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technologies */}
        {job.technologies && job.technologies.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {job.technologies.map((tech, index) => (
                <Badge key={index} variant="outline">{tech}</Badge>
              ))}
            </div>
          </div>
        )}

        {/* Benefits */}
        {job.benefits && job.benefits.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Benefits</h3>
            <ul className="text-sm space-y-1">
              {job.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Applications */}
        {job.applications && job.applications.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-muted-foreground">Recent Applications ({job.applications.length})</h3>
              <Button 
                variant="secondary" 
                size="sm" 
                data-testid={`view-all-applications-${job.id}`}
                onClick={() => navigate(`/admin/job-applications?jobId=${job.id}`)}
              >
                <Users className="w-4 h-4 mr-1" />
                View All Applications
              </Button>
            </div>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {job.applications.slice(0, 5).map((app) => (
                <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="text-sm font-medium">{app.firstName} {app.lastName}</div>
                      <Badge variant="outline" className="text-xs">
                        {app.status || 'submitted'}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">{app.email}</div>
                    {app.phone && (
                      <div className="text-xs text-muted-foreground mt-1">📞 {app.phone}</div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">
                      {new Date(app.appliedDate || app.createdAt).toLocaleDateString()}
                    </div>
                    {app.resumeUrl && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="mt-1 h-6 px-2 text-xs"
                        onClick={() => window.open(app.resumeUrl, '_blank')}
                      >
                        📄 Resume
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {job.applications.length > 5 && (
                <div className="text-center pt-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs"
                    onClick={() => navigate(`/admin/job-applications?jobId=${job.id}`)}
                  >
                    View {job.applications.length - 5} more applications...
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DialogContent>
  );
};

export default function AdminJobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | undefined>(undefined);
  const [, navigate] = useLocation();

  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/admin/jobs"],
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });

  // Filter jobs
  const filteredJobs = jobs?.filter(job => {
    const matchesSearch = !searchTerm || 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || job.category === categoryFilter;
    const matchesType = typeFilter === "all" || job.type === typeFilter;
    
    return matchesSearch && matchesCategory && matchesType;
  }) || [];

  const totalApplications = jobs?.reduce((sum, job) => sum + (job.applicationCount || 0), 0) || 0;
  const activeJobs = jobs?.filter(job => job.active).length || 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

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
                <Briefcase className="w-8 h-8 text-primary" />
                Job Management
              </h1>
              <p className="text-muted-foreground mt-1">
                Create, manage, and track job postings and applications
              </p>
            </div>
          </div>
          <Button onClick={() => setShowCreateDialog(true)} data-testid="create-job-button">
            <Plus className="w-4 h-4 mr-2" />
            Create Job
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{jobs?.length || 0}</div>
              <div className="text-xs text-muted-foreground">Total Jobs</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{activeJobs}</div>
              <div className="text-xs text-muted-foreground">Active Jobs</div>
            </CardContent>
          </Card>
          <Card 
            className="text-center hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
            onClick={() => navigate('/admin/job-applications')}
          >
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600">{totalApplications}</div>
              <div className="text-xs text-muted-foreground">Total Applications</div>
              <div className="text-xs text-blue-600 mt-1">Click to view candidates</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold">
                {totalApplications > 0 ? (totalApplications / activeJobs).toFixed(1) : 0}
              </div>
              <div className="text-xs text-muted-foreground">Avg Applications/Job</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by title, company, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="search-jobs"
                  />
                </div>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[200px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="software-development">Software Development</SelectItem>
                  <SelectItem value="data-science">Data Science</SelectItem>
                  <SelectItem value="devops">DevOps</SelectItem>
                  <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                  <SelectItem value="product-management">Product Management</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="freelance">Freelance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Jobs Table */}
        <Card>
          <CardHeader>
            <CardTitle>Job Postings ({filteredJobs.length})</CardTitle>
            <CardDescription>
              Click on any job to view details and manage applications
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Applications</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Posted</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobs.map((job) => (
                  <TableRow key={job.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <TableCell>
                      <div>
                        <div className="font-medium">{job.title}</div>
                        <div className="text-sm text-muted-foreground">{job.category}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{job.company}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{job.location}</span>
                        {job.remote && <Badge variant="outline" className="text-xs">Remote</Badge>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <Badge className={typeColors[job.type as keyof typeof typeColors]}>
                          {job.type.replace('-', ' ').toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {job.experience.toUpperCase()}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{job.applicationCount || 0}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={job.active ? "default" : "secondary"}>
                        {job.active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {new Date(job.postedDate).toLocaleDateString()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" data-testid={`view-job-${job.id}`}>
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <JobDetailsDialog 
                          job={job} 
                          onEdit={(job) => {
                            setEditingJob(job);
                            setShowCreateDialog(true);
                          }}
                        />
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filteredJobs.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Briefcase className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No jobs found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Create/Edit Job Dialog */}
        <CreateJobDialog 
          isOpen={showCreateDialog}
          onClose={() => {
            setShowCreateDialog(false);
            setEditingJob(undefined);
          }}
          editJob={editingJob || undefined}
        />
      </div>
    </div>
  );
}