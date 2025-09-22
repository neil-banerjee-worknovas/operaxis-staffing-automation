import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { Search, TrendingUp, Users, Clock, DollarSign, ArrowRight } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  description: string;
  category: string;
  client: string;
  duration: string;
  teamSize: number;
  savings: string;
  technologies: string[];
  metrics: {
    metric1: string;
    metric1Label: string;
    metric2: string;
    metric2Label: string;
    metric3: string;
    metric3Label: string;
  };
  image?: string;
  slug: string;
}

export default function CaseStudies() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const { data: caseStudies = [], isLoading } = useQuery<CaseStudy[]>({
    queryKey: ['/api/case-studies'],
  });

  const categories = [
    "All Categories",
    "Cloud Migration", 
    "Digital Transformation",
    "Data Engineering",
    "Cybersecurity",
    "AI/ML Implementation",
    "DevOps Automation"
  ];

  const filteredCaseStudies = caseStudies.filter(study => {
    const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         study.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         study.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "" || selectedCategory === "All Categories" || study.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredStudy = caseStudies.length > 0 ? caseStudies[0] : null;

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
        <section className="bg-gradient-to-br from-navy to-teal py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="border-2 border-primary rounded-lg p-8"
              >
                <Badge className="bg-white/20 text-white mb-6" data-testid="case-studies-badge" style={{ textShadow: '2px 2px 0 var(--primary), -2px -2px 0 var(--primary), 2px -2px 0 var(--primary), -2px 2px 0 var(--primary)' }}>Case Studies</Badge>
                <h1 className="font-sora font-bold text-5xl lg:text-6xl text-white mb-6" data-testid="case-studies-title" style={{ textShadow: '3px 3px 0 var(--primary), -3px -3px 0 var(--primary), 3px -3px 0 var(--primary), -3px 3px 0 var(--primary)' }}>
                  Real results, proven success
                </h1>
                <p className="text-xl text-white/90 mb-8 max-w-3xl" data-testid="case-studies-description" style={{ textShadow: '2px 2px 0 var(--primary), -2px -2px 0 var(--primary), 2px -2px 0 var(--primary), -2px 2px 0 var(--primary)' }}>
                  Discover how we've helped leading organizations transform their technology teams and achieve breakthrough results through strategic staffing solutions.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Case Study */}
        {featuredStudy && (
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center mb-12">
                    <h2 className="font-sora font-bold text-4xl text-navy mb-4" data-testid="featured-heading">
                      Featured Success Story
                    </h2>
                  </div>
                  
                  <Card className="overflow-hidden" data-testid="featured-case-study">
                    <div className="grid lg:grid-cols-2">
                      <div className="p-8 lg:p-12">
                        <Badge className="mb-4" data-testid="featured-category">{featuredStudy.category}</Badge>
                        <h3 className="font-sora font-bold text-2xl mb-4" data-testid="featured-title">
                          {featuredStudy.title}
                        </h3>
                        <p className="text-muted-foreground mb-6" data-testid="featured-description">
                          {featuredStudy.description}
                        </p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-muted/50 rounded-lg">
                            <div className="text-2xl font-bold text-primary" data-testid="featured-metric-1">
                              {featuredStudy.metrics.metric1}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {featuredStudy.metrics.metric1Label}
                            </div>
                          </div>
                          <div className="text-center p-4 bg-muted/50 rounded-lg">
                            <div className="text-2xl font-bold text-primary" data-testid="featured-metric-2">
                              {featuredStudy.metrics.metric2}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {featuredStudy.metrics.metric2Label}
                            </div>
                          </div>
                          <div className="text-center p-4 bg-muted/50 rounded-lg">
                            <div className="text-2xl font-bold text-primary" data-testid="featured-metric-3">
                              {featuredStudy.metrics.metric3}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {featuredStudy.metrics.metric3Label}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-6">
                          {featuredStudy.technologies.map((tech, index) => (
                            <Badge key={index} variant="outline" data-testid={`featured-tech-${index}`}>
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        
                        <Link href={`/case-studies/${featuredStudy.slug}`}>
                          <Button className="bg-primary text-primary-foreground" data-testid="button-read-full-study">
                            Read Full Study
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                      
                      <div className="bg-gradient-to-br from-navy/5 to-teal/5 flex items-center justify-center p-8">
                        <div className="text-center">
                          <TrendingUp className="w-24 h-24 text-navy mx-auto mb-4" />
                          <h4 className="font-sora font-bold text-xl text-navy mb-2">Success Story</h4>
                          <p className="text-muted-foreground">Enterprise transformation results</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </section>
        )}

        {/* Search and Filter */}
        <section className="py-12 bg-muted border-t">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search case studies..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-input"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-[200px]" data-testid="category-filter">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              {filteredCaseStudies.length === 0 ? (
                <div className="text-center py-12" data-testid="no-results">
                  <h3 className="text-xl font-semibold text-navy mb-2">No case studies found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredCaseStudies.slice(1).map((study, index) => (
                    <motion.div
                      key={study.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="h-full card-hover" data-testid={`case-study-${study.id}`}>
                        <CardHeader>
                          <div className="flex justify-between items-start mb-2">
                            <Badge variant="outline" data-testid={`case-study-category-${study.id}`}>
                              {study.category}
                            </Badge>
                            <div className="text-xs text-muted-foreground">
                              {study.client}
                            </div>
                          </div>
                          <CardTitle className="text-lg" data-testid={`case-study-title-${study.id}`}>
                            {study.title}
                          </CardTitle>
                          <CardDescription data-testid={`case-study-description-${study.id}`}>
                            {study.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{study.teamSize} Engineers</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{study.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{study.savings} saved</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">Success</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 mb-4">
                            {study.technologies.slice(0, 3).map((tech, techIndex) => (
                              <Badge key={techIndex} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                            {study.technologies.length > 3 && (
                              <Badge variant="secondary" className="text-xs">
                                +{study.technologies.length - 3} more
                              </Badge>
                            )}
                          </div>
                          
                          <Link href={`/case-studies/${study.slug}`}>
                            <Button variant="secondary" className="w-full" data-testid={`button-view-study-${study.id}`}>
                              View Study
                            </Button>
                          </Link>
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
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-sora font-bold text-4xl text-navy mb-6" data-testid="cta-heading">
                Ready to Write Your Success Story?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Partner with WorkNovas to transform your technology team and achieve breakthrough results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary text-primary-foreground" data-testid="button-start-conversation">
                    Start the Conversation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="secondary" size="lg" data-testid="button-explore-services">
                    Explore Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
