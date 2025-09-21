import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Users, Clock, Shield, Award, CheckCircle, ArrowRight } from "lucide-react";

export default function Employers() {
  const benefits = [
    {
      icon: Clock,
      title: "40% Faster Hiring",
      description: "Streamlined process with pre-vetted talent pipeline"
    },
    {
      icon: Shield,
      title: "100% Compliance",
      description: "E-Verify, background checks, and immigration support"
    },
    {
      icon: Award,
      title: "95% Retention Rate",
      description: "Quality placements with long-term success"
    },
    {
      icon: Users,
      title: "Expert Matching",
      description: "Technical and cultural fit assessment"
    }
  ];

  const services = [
    {
      title: "Contract Staffing",
      description: "Flexible talent for project-based needs",
      features: ["Immediate availability", "Flexible terms", "Scalable teams"]
    },
    {
      title: "Direct Hire",
      description: "Permanent placements for critical roles",
      features: ["Executive search", "Technical leadership", "Cultural alignment"]
    },
    {
      title: "Contract-to-Hire",
      description: "Evaluate before permanent commitment",
      features: ["Risk mitigation", "Performance validation", "Seamless conversion"]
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
        <section className="bg-gradient-to-br from-navy to-teal py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="bg-white/20 text-white mb-6">For Employers</Badge>
                <h1 className="font-sora font-bold text-5xl lg:text-6xl text-white mb-6">
                  Build exceptional teams with elite tech talent
                </h1>
                <p className="text-xl text-white/90 mb-8 max-w-3xl">
                  Partner with WorkNovas to access pre-vetted professionals across cloud, data, AI, and emerging technologies. Accelerate your hiring with our proven process.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-navy hover:bg-white/90">
                    Schedule Consultation
                  </Button>
                  <Link href="/contact">
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                      Submit Job Requirement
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
                Why Leading Companies Choose WorkNovas
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Experience the difference with our data-driven approach to technical recruiting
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
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <benefit.icon className="w-8 h-8 text-primary" />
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

        {/* Services Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-sora font-bold text-4xl text-navy mb-4">
                Staffing Solutions Tailored to Your Needs
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-primary" />
                            <span className="text-sm">{feature}</span>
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

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-sora font-bold text-4xl text-navy mb-6">
                Ready to Accelerate Your Hiring?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Connect with our team to discuss your technical staffing needs and discover how we can help you build exceptional teams.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary text-primary-foreground">
                  Get Started Today
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Link href="/case-studies">
                  <Button variant="outline" size="lg">
                    View Success Stories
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
