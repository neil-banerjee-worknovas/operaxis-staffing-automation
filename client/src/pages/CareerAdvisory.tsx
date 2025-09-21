import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  CheckCircle, 
  ArrowRight, 
  Users, 
  Award, 
  TrendingUp, 
  Clock,
  FileText,
  Target
} from "lucide-react";

export default function CareerAdvisory(){
  const preplacementFeatures = [
    "Intake form & resume upload",
    "Resume audit + ATS optimization", 
    "W2 vs 1099 tax simulation report",
    "Immigration readiness check (OPT/CPT/H-1B)",
    "Added to live bench; recruiters pitch; interview coordination"
  ];

  const postplacementFeatures = [
    "Placement confirmed",
    "Success fee (15%) — manual amount entry & pay/invoice",
    "Compliance onboarding (NDAs, COIs, background checks)",
    "Portal access for status tracking"
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Career Acceleration",
      description: "180-day structured program designed to fast-track your technology career"
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description: "Dedicated career advisors with deep industry knowledge and connections"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "95% placement rate with average salary increases of 40%+"
    },
    {
      icon: Clock,
      title: "End-to-End Support",
      description: "From resume optimization to onboarding - we're with you every step"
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
                <Badge className="bg-white/20 text-white mb-6">Career Advisory</Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  180 days to interviews & onboarding
                </h1>
                <p className="mt-4 max-w-2xl text-white mb-8">
                  $1,500 program • Installments available (2×$750 or 3×$500)
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/career-advisory/checkout">
                    <Button size="lg" className="bg-white text-navy hover:bg-white/90">
                      Start Enrollment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="secondary" size="lg" className="border-white text-white hover:bg-white/10">
                      Questions? Contact us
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
              <h2 className="text-4xl md:text-6xl font-bold text-ink mb-6">
                Transform Your Career
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground mx-auto">
                Our comprehensive program delivers measurable results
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

        {/* Program Details */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-6xl font-bold text-ink mb-6">
                  Program Structure
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground mx-auto">
                  Two-phase approach ensuring complete career transformation
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-8">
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
                      <CardTitle className="text-2xl">Pre-Placement</CardTitle>
                      <CardDescription>Foundation building and market preparation</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {preplacementFeatures.map((feature, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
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
                        <FileText className="w-6 h-6 text-secondary" />
                      </div>
                      <CardTitle className="text-2xl">Post-Placement</CardTitle>
                      <CardDescription>Successful onboarding and career launch</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {postplacementFeatures.map((feature, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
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
                Join hundreds of professionals who have accelerated their careers through our proven program.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/career-advisory/checkout">
                  <Button size="lg" className="bg-white text-navy hover:bg-white/90">
                    Start Enrollment Today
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