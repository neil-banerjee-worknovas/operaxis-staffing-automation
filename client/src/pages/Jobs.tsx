import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogOverlay } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { 
  Search, 
  MapPin, 
  Clock, 
  DollarSign, 
  Briefcase, 
  Filter,
  ArrowRight,
  Users,
  Calendar,
  Building,
  X
} from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "full-time" | "contract" | "part-time";
  experience: "entry" | "mid" | "senior" | "lead";
  salaryRange: string;
  description: string;
  requirements: string[];
  technologies: string[];
  postedDate: string;
  category: string;
  remote: boolean;
  urgent: boolean;
}

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedExperience, setSelectedExperience] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const { data: jobs = [], isLoading } = useQuery<Job[]>({
    queryKey: ['/api/jobs'],
  });

  const locations = ["All Locations", "Austin, TX", "California", "Remote", "New York", "Chicago"];
  const types = ["All Types", "full-time", "contract", "part-time"];
  const experiences = ["All Levels", "entry", "mid", "senior", "lead"];
  const categories = [
    "All Categories",
    "Software Engineering", 
    "Cloud Engineering",
    "Data Engineering",
    "Cybersecurity",
    "DevOps",
    "AI/Machine Learning",
    "Product Management"
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === "" || selectedLocation === "All Locations" || 
                           job.location.includes(selectedLocation) || 
                           (selectedLocation === "Remote" && job.remote);
    const matchesType = selectedType === "" || selectedType === "All Types" || job.type === selectedType;
    const matchesExperience = selectedExperience === "" || selectedExperience === "All Levels" || job.experience === selectedExperience;
    const matchesCategory = selectedCategory === "" || selectedCategory === "All Categories" || job.category === selectedCategory;
    
    return matchesSearch && matchesLocation && matchesType && matchesExperience && matchesCategory;
  });

  const featuredJobs = jobs.filter(job => job.urgent).slice(0, 3);

  const getExperienceLabel = (experience: string) => {
    const labels = {
      entry: "Entry Level",
      mid: "Mid Level",
      senior: "Senior Level", 
      lead: "Lead/Principal"
    };
    return labels[experience as keyof typeof labels] || experience;
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      "full-time": "Full Time",
      "contract": "Contract",
      "part-time": "Part Time"
    };
    return labels[type as keyof typeof labels] || type;
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen bg-background"
      >
        <Header />
        <main className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          </div>
        </main>
        <Footer />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-background"
    >
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600 text-white">
          <div className="mx-auto max-w-7xl px-4 py-24">
            <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs">Job Board</p>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold text-white" data-testid="jobs-title">
              Find your next breakthrough role
            </h1>
            <p className="mt-4 max-w-2xl text-white" data-testid="jobs-description">
              Discover opportunities with leading technology companies across the United States.
            </p>
            <div className="mt-8 flex gap-3">
              <Button variant="secondary">Browse All Jobs</Button>
              <Button>Submit Resume</Button>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-16 bg-background border-b">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search jobs, companies, or technologies..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      data-testid="hero-search-input"
                    />
                  </div>
                  <Button data-testid="hero-search-button">
                    Search Jobs
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Jobs */}
        {featuredJobs.length > 0 && (
          <section className="py-16 bg-background border-b">
            <div className="container mx-auto px-4 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <Badge className="bg-amber/20 text-amber">Urgent Hiring</Badge>
                    <h2 className="font-sora font-bold text-2xl text-navy" data-testid="featured-jobs-heading">
                      Featured Opportunities
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuredJobs.map((job, index) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Card className="h-full border-amber/30 bg-gradient-to-br from-amber/5 to-transparent" data-testid={`featured-job-${job.id}`}>
                          <CardHeader>
                            <div className="flex justify-between items-start mb-2">
                              <Badge className="bg-amber text-white">Urgent</Badge>
                              <span className="text-xs text-muted-foreground">{job.postedDate}</span>
                            </div>
                            <CardTitle className="text-lg" data-testid={`featured-job-title-${job.id}`}>
                              {job.title}
                            </CardTitle>
                            <CardDescription>
                              <div className="flex items-center gap-2 mb-1">
                                <Building className="w-4 h-4" />
                                <span>{job.company}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{job.location}</span>
                                {job.remote && <Badge variant="outline">Remote</Badge>}
                              </div>
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              <div className="flex flex-wrap gap-1">
                                {job.technologies.slice(0, 3).map((tech, techIndex) => (
                                  <Badge key={techIndex} variant="secondary" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{getTypeLabel(job.type)}</span>
                                <span className="font-semibold text-primary">{job.salaryRange}</span>
                              </div>
                              <Link href={`/jobs/${job.id}/apply`}>
                                <Button className="w-full bg-amber text-white hover:bg-amber/90" data-testid={`button-apply-${job.id}`}>
                                  Apply Now
                                </Button>
                              </Link>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="py-8 bg-muted border-b">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center gap-4 mb-4">
                <Filter className="w-5 h-5 text-muted-foreground" />
                <h3 className="font-semibold">Filter Jobs</h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger data-testid="filter-location">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger data-testid="filter-type">
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type === "All Types" ? type : getTypeLabel(type)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedExperience} onValueChange={setSelectedExperience}>
                  <SelectTrigger data-testid="filter-experience">
                    <SelectValue placeholder="Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    {experiences.map((experience) => (
                      <SelectItem key={experience} value={experience}>
                        {experience === "All Levels" ? experience : getExperienceLabel(experience)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger data-testid="filter-category">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button 
                  variant="secondary" 
                  onClick={() => {
                    setSelectedLocation("");
                    setSelectedType("");
                    setSelectedExperience("");
                    setSelectedCategory("");
                    setSearchTerm("");
                  }}
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs List */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy" data-testid="all-jobs-heading">
                  All Positions ({filteredJobs.length})
                </h2>
                <div className="text-sm text-muted-foreground">
                  Updated daily
                </div>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="text-center py-12" data-testid="no-jobs-found">
                  <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-navy mb-2">No jobs found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or check back later for new opportunities.
                  </p>
                  <Link href="/career-advisory">
                    <Button data-testid="button-career-advisory">
                      Explore Career Advisory
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredJobs.map((job, index) => (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <Card 
                        className="card-hover cursor-pointer transition-transform hover:scale-[1.01]" 
                        data-testid={`job-${job.id}`}
                        onClick={() => setSelectedJob(job)}
                      >
                        <CardContent className="p-6">
                          <div className="grid lg:grid-cols-4 gap-6">
                            <div className="lg:col-span-3">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-semibold text-lg" data-testid={`job-title-${job.id}`}>
                                      {job.title}
                                    </h3>
                                    {job.urgent && (
                                      <Badge className="bg-amber text-white">Urgent</Badge>
                                    )}
                                  </div>
                                  
                                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                                    <div className="flex items-center gap-1">
                                      <Building className="w-4 h-4" />
                                      <span>{job.company}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <MapPin className="w-4 h-4" />
                                      <span>{job.location}</span>
                                      {job.remote && <Badge variant="outline">Remote</Badge>}
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Clock className="w-4 h-4" />
                                      <span>{getTypeLabel(job.type)}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Users className="w-4 h-4" />
                                      <span>{getExperienceLabel(job.experience)}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Calendar className="w-4 h-4" />
                                      <span>{job.postedDate}</span>
                                    </div>
                                  </div>

                                  <p className="text-muted-foreground mb-4 line-clamp-2" data-testid={`job-description-${job.id}`}>
                                    {job.description}
                                  </p>

                                  <div className="flex flex-wrap gap-2">
                                    {job.technologies.map((tech, techIndex) => (
                                      <Badge key={techIndex} variant="secondary" data-testid={`job-tech-${job.id}-${techIndex}`}>
                                        {tech}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="lg:col-span-1">
                              <div className="space-y-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">Salary Range</span>
                                  </div>
                                  <div className="font-semibold text-primary" data-testid={`job-salary-${job.id}`}>
                                    {job.salaryRange}
                                  </div>
                                </div>

                                <Separator />

                                <div className="space-y-2">
                                  <Button 
                                    className="w-full bg-primary text-primary-foreground" 
                                    data-testid={`button-view-details-${job.id}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedJob(job);
                                    }}
                                  >
                                    View Details
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                  </Button>
                                  <Button 
                                    variant="secondary" 
                                    className="w-full" 
                                    data-testid={`button-save-job-${job.id}`}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    Save Job
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-sora font-bold text-4xl text-brand-700 mb-6" data-testid="cta-heading">
                Don't See Your Dream Role?
              </h2>
              <p className="text-xl text-brand-600 mb-8">
                Join our Career Advisory Program and get personalized support to land your ideal position.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/career-advisory">
                  <Button size="lg" className="bg-brand-700 text-white hover:bg-brand-800" data-testid="button-career-advisory-cta">
                    Explore Career Advisory
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" size="lg" className="border-brand-700 text-brand-700 hover:bg-brand-50" data-testid="button-contact-recruiters">
                    Contact Our Recruiters
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 3D Job Details Modal with Blurred Background */}
      <Dialog open={!!selectedJob} onOpenChange={(open) => !open && setSelectedJob(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-2 shadow-2xl">
          {selectedJob && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotateX: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="transform-gpu"
            >
              <DialogHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <DialogTitle className="text-3xl font-sora font-bold text-brand-700 mb-2" data-testid="modal-job-title">
                      {selectedJob.title}
                    </DialogTitle>
                    <DialogDescription className="text-lg text-brand-600">
                      {selectedJob.company} • {selectedJob.location}
                    </DialogDescription>
                  </div>
                  {selectedJob.urgent && (
                    <Badge className="bg-amber text-white text-sm">Urgent</Badge>
                  )}
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-6">
                {/* Job Meta Information */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-brand-50 rounded-lg">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Clock className="w-4 h-4" />
                      <span>Type</span>
                    </div>
                    <div className="font-semibold text-brand-700">{getTypeLabel(selectedJob.type)}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Users className="w-4 h-4" />
                      <span>Level</span>
                    </div>
                    <div className="font-semibold text-brand-700">{getExperienceLabel(selectedJob.experience)}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <DollarSign className="w-4 h-4" />
                      <span>Salary</span>
                    </div>
                    <div className="font-semibold text-brand-700">{selectedJob.salaryRange}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>Posted</span>
                    </div>
                    <div className="font-semibold text-brand-700">{selectedJob.postedDate}</div>
                  </div>
                </div>

                {/* Job Description */}
                <div>
                  <h3 className="font-sora font-semibold text-xl text-brand-700 mb-3">Job Description</h3>
                  <p className="text-brand-600 leading-relaxed whitespace-pre-line" data-testid="modal-job-description">
                    {selectedJob.description}
                  </p>
                </div>

                {/* Requirements */}
                {selectedJob.requirements && selectedJob.requirements.length > 0 && (
                  <div>
                    <h3 className="font-sora font-semibold text-xl text-brand-700 mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {selectedJob.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2 text-brand-600">
                          <ArrowRight className="w-4 h-4 text-brand-500 mt-1 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div>
                  <h3 className="font-sora font-semibold text-xl text-brand-700 mb-3">Technologies & Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.technologies.map((tech, index) => (
                      <Badge key={index} variant="secondary" className="text-sm px-3 py-1">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Apply CTA */}
                <div className="pt-6 border-t">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href={`/jobs/${selectedJob.id}/apply`} className="flex-1">
                      <Button 
                        className="w-full bg-brand-700 text-white hover:bg-brand-800 text-lg py-6" 
                        data-testid="modal-button-apply"
                      >
                        Apply Now
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                    <Button 
                      variant="secondary" 
                      className="border-brand-700 text-brand-700 hover:bg-brand-50 py-6"
                      onClick={() => setSelectedJob(null)}
                      data-testid="modal-button-close"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </motion.div>
  );
}
