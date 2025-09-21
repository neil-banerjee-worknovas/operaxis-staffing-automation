import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Users, 
  Globe, 
  Target, 
  Award, 
  Building, 
  Heart,
  ArrowRight,
  MapPin,
  Calendar,
  TrendingUp
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Excellence First",
      description: "We pursue excellence in every placement, every relationship, and every outcome."
    },
    {
      icon: Heart,
      title: "Human-Centric",
      description: "Technology serves people. We focus on human potential and meaningful connections."
    },
    {
      icon: Globe,
      title: "Global Mindset",
      description: "Local expertise with global reach, bridging talent across continents."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "95% retention rate and 40% faster hiring - results that speak for themselves."
    }
  ];

  const leadership = [
    {
      name: "Sarah Johnson",
      title: "Chief Executive Officer",
      bio: "Former VP of Engineering at Fortune 500 companies with 15+ years in tech talent acquisition.",
      location: "Austin, TX"
    },
    {
      name: "Rajesh Patel",
      title: "Chief Technology Officer",
      bio: "Ex-Amazon engineering leader specializing in AI-driven talent matching and technical assessment.",
      location: "Austin, TX"
    },
    {
      name: "Maria Rodriguez",
      title: "VP of Global Operations",
      bio: "International business expert managing operations across US, India, and UAE markets.",
      location: "California"
    },
    {
      name: "Vikram Singh",
      title: "Director of Career Services",
      bio: "Career development specialist with proven track record of 500+ successful placements.",
      location: "New Delhi, India"
    }
  ];

  const locations = [
    {
      city: "Austin, TX",
      type: "Headquarters",
      description: "Strategic operations, client management, and executive leadership",
      icon: "primary",
      established: "2019"
    },
    {
      city: "California",
      type: "Regional Office",
      description: "West Coast operations, tech partnerships, and client relations",
      icon: "secondary", 
      established: "2020"
    },
    {
      city: "New Delhi, India",
      type: "Development Center",
      description: "Technical talent sourcing, training, and development programs",
      icon: "amber",
      established: "2020"
    },
    {
      city: "Hyderabad, India",
      type: "Technology Hub",
      description: "AI/ML talent specialization and emerging technology focus",
      icon: "primary",
      established: "2021"
    },
    {
      city: "Vadodara, India",
      type: "Operations Center",
      description: "Process optimization and administrative support services",
      icon: "secondary",
      established: "2022"
    },
    {
      city: "Lucknow, India",
      type: "Training Center",
      description: "Career development programs and skill enhancement initiatives",
      icon: "amber",
      established: "2022"
    },
    {
      city: "Dubai, UAE",
      type: "Middle East Hub",
      description: "Regional expansion and international client partnerships",
      icon: "primary",
      established: "2023"
    }
  ];

  const milestones = [
    { year: "2019", event: "Founded in Austin, TX", description: "Started with a vision to transform tech recruitment" },
    { year: "2020", event: "Expanded to India", description: "Opened development centers in New Delhi and Hyderabad" },
    { year: "2021", event: "California Office", description: "Established West Coast presence for tech partnerships" },
    { year: "2022", event: "Career Advisory Launch", description: "Introduced comprehensive 180-day career program" },
    { year: "2023", event: "Dubai Expansion", description: "Entered Middle East market with strategic hub" },
    { year: "2024", event: "AI Integration", description: "Launched AI-powered talent matching platform" }
  ];

  const iconColors = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary", 
    amber: "bg-amber/10 text-amber"
  };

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
        <section className="bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600 text-white py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="bg-white/20 text-white mb-6" data-testid="about-badge">About WorkNovas</Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="about-title">
                  Transforming careers, building futures
                </h1>
                <p className="mt-4 max-w-2xl text-white mb-8" data-testid="about-description">
                  Born in Austin, thriving globally. We bridge the gap between exceptional talent and leading technology companies through innovation, dedication, and human-centered approach.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Target className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-2xl" data-testid="mission-title">Our Mission</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        To streamline technology recruitment and drive exceptional results for both candidates and companies. 
                        We believe that the right talent in the right role can transform businesses and accelerate careers, 
                        creating a ripple effect of innovation and success across the technology ecosystem.
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                        <TrendingUp className="w-6 h-6 text-secondary" />
                      </div>
                      <CardTitle className="text-2xl" data-testid="vision-title">Our Vision</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        To be the global leader in technology talent solutions, where every professional finds their 
                        ideal career path and every company builds exceptional teams. We envision a world where 
                        geographic boundaries don't limit talent potential, and where technology serves to enhance 
                        human connections rather than replace them.
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2 
                  className="font-sora font-bold text-4xl text-navy mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  data-testid="values-heading"
                >
                  Our Core Values
                </motion.h2>
                <motion.p 
                  className="text-xl text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  The principles that guide everything we do
                </motion.p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="text-center h-full" data-testid={`value-${index}`}>
                      <CardHeader>
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <value.icon className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-lg">{value.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{value.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2 
                  className="font-sora font-bold text-4xl text-navy mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  data-testid="leadership-heading"
                >
                  Leadership Team
                </motion.h2>
                <motion.p 
                  className="text-xl text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Experienced leaders driving innovation and growth
                </motion.p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {leadership.map((leader, index) => (
                  <motion.div
                    key={leader.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full" data-testid={`leader-${index}`}>
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-xl">{leader.name[0]}</span>
                          </div>
                          <div>
                            <CardTitle className="text-xl">{leader.name}</CardTitle>
                            <CardDescription className="font-medium">{leader.title}</CardDescription>
                            <div className="flex items-center gap-1 mt-1">
                              <MapPin className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{leader.location}</span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{leader.bio}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2 
                  className="font-sora font-bold text-4xl text-navy mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  data-testid="locations-heading"
                >
                  Global Presence
                </motion.h2>
                <motion.p 
                  className="text-xl text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Strategic locations across three continents
                </motion.p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {locations.map((location, index) => (
                  <motion.div
                    key={location.city}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full" data-testid={`location-${index}`}>
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <div className={`w-10 h-10 ${iconColors[location.icon as keyof typeof iconColors]} rounded-lg flex items-center justify-center`}>
                            <Building className="w-5 h-5" />
                          </div>
                          <Badge variant="outline">Est. {location.established}</Badge>
                        </div>
                        <CardTitle className="text-lg">{location.city}</CardTitle>
                        <CardDescription className="font-medium text-primary">
                          {location.type}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{location.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2 
                  className="font-sora font-bold text-4xl text-navy mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  data-testid="timeline-heading"
                >
                  Our Journey
                </motion.h2>
                <motion.p 
                  className="text-xl text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Milestones in our growth story
                </motion.p>
              </div>
              
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-8"
                    data-testid={`milestone-${index}`}
                  >
                    <div className="flex-shrink-0 w-24 text-right">
                      <Badge className="bg-primary text-primary-foreground font-bold">
                        {milestone.year}
                      </Badge>
                    </div>
                    <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full relative">
                      {index < milestones.length - 1 && (
                        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-border" />
                      )}
                    </div>
                    <Card className="flex-1">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">{milestone.event}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{milestone.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h2 
                className="text-4xl md:text-6xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                data-testid="cta-heading"
              >
                Ready to Join Our Story?
              </motion.h2>
              <motion.p 
                className="mt-4 max-w-2xl text-white mb-8 mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Whether you're a company seeking exceptional talent or a professional ready to advance your career, we're here to help you succeed.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-navy hover:bg-white/90" data-testid="button-contact-us">
                    Contact Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/career-advisory">
                  <Button variant="secondary" size="lg" className="border-white text-white hover:bg-white/10" data-testid="button-explore-careers">
                    Explore Careers
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
