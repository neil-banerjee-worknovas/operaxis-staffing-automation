import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { User, TrendingUp, Award, Users, CheckCircle, ArrowRight, Star } from "lucide-react";

export default function Candidates() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Access to Fortune 500 companies and high-growth startups"
    },
    {
      icon: Award,
      title: "Expert Guidance",
      description: "Personalized career coaching and interview preparation"
    },
    {
      icon: Users,
      title: "Network Access",
      description: "Connect with industry leaders and like-minded professionals"
    },
    {
      icon: User,
      title: "Visa Support",
      description: "Complete H-1B and immigration assistance"
    }
  ];

  const careerPaths = [
    {
      title: "Cloud Engineering",
      roles: ["Cloud Architect", "DevOps Engineer", "Infrastructure Engineer"],
      avgSalary: "$120K - $180K"
    },
    {
      title: "Data & AI",
      roles: ["Data Scientist", "ML Engineer", "Analytics Engineer"],
      avgSalary: "$130K - $200K"
    },
    {
      title: "Software Development",
      roles: ["Full Stack Developer", "Frontend Engineer", "Backend Engineer"],
      avgSalary: "$110K - $170K"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Senior Data Engineer",
      company: "Fortune 500 Financial",
      quote: "WorkNovas didn't just find me a job, they transformed my entire career trajectory.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Cloud Architect",
      company: "Tech Startup",
      quote: "The career advisory program gave me the confidence and skills to land my dream role.",
      rating: 5
    }
  ];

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
                <Badge className="bg-white/20 text-white mb-6">For Candidates</Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  Accelerate your tech career with expert guidance
                </h1>
                <p className="mt-4 max-w-2xl text-white mb-8">
                  Join thousands of professionals who've advanced their careers through WorkNovas. From resume optimization to placement support, we're your partner in success.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/career-advisory">
                    <Button size="lg" className="bg-white text-navy hover:bg-white/90">
                      Start Career Advisory
                    </Button>
                  </Link>
                  <Link href="/jobs">
                    <Button variant="secondary" size="lg" className="border-white text-white hover:bg-white/10">
                      Browse Jobs
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-sora font-bold text-4xl text-navy mb-4">
                Why Professionals Choose WorkNovas
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Experience comprehensive career support designed for tech professionals
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center h-full">
                    <CardHeader>
                      <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <benefit.icon className="w-8 h-8 text-secondary" />
                      </div>
                      <CardTitle className="text-lg">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{benefit.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Career Advisory Highlight */}
        <section className="py-20 bg-amber/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-amber/20 text-amber mb-6">Featured Program</Badge>
              <h2 className="font-sora font-bold text-4xl text-navy mb-6">
                Career Advisory Program
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                180-day comprehensive program designed to accelerate your career with personalized guidance, interview preparation, and placement support.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber mb-2">$1,500</div>
                  <div className="text-sm text-muted-foreground">Total Investment</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber mb-2">180</div>
                  <div className="text-sm text-muted-foreground">Days of Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber mb-2">95%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
              </div>
              <Link href="/career-advisory">
                <Button size="lg" className="bg-amber text-white hover:bg-amber/90">
                  Learn More About Career Advisory
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Career Paths */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-sora font-bold text-4xl text-navy mb-4">
                Explore Career Opportunities
              </h2>
              <p className="text-xl text-muted-foreground">
                Discover high-growth paths in technology
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {careerPaths.map((path, index) => (
                <motion.div
                  key={path.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle>{path.title}</CardTitle>
                      <Badge variant="secondary">{path.avgSalary}</Badge>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {path.roles.map((role) => (
                          <li key={role} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-primary" />
                            <span className="text-sm">{role}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-sora font-bold text-4xl text-navy mb-4">
                Success Stories
              </h2>
              <p className="text-xl text-muted-foreground">
                Real results from real professionals
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">{testimonial.name[0]}</span>
                        </div>
                        <div>
                          <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                          <CardDescription>{testimonial.role} at {testimonial.company}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="italic mb-4">"{testimonial.quote}"</p>
                      <div className="flex text-amber">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Ready to Transform Your Career?
              </h2>
              <p className="mt-4 max-w-2xl text-white mb-8 mx-auto">
                Join the WorkNovas community and take the next step in your professional journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/career-advisory/checkout">
                  <Button size="lg" className="bg-white text-navy hover:bg-white/90">
                    Get Started Today
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" size="lg" className="border-white text-white hover:bg-white/10">
                    Schedule Consultation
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
