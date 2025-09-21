import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "wouter";
import { 
  Star, 
  CheckCircle, 
  ArrowRight, 
  Clock, 
  Users, 
  Award, 
  FileText,
  Target,
  Briefcase,
  TrendingUp,
  Shield
} from "lucide-react";

export default function CareerAdvisory() {
  const pricingOptions = [
    {
      title: "Single Payment",
      amount: "$1,500",
      description: "Pay the full amount upfront",
      features: ["Complete 180-day program", "All services included", "Priority support"]
    },
    {
      title: "2 Installments",
      amount: "2 × $750",
      description: "Split into two payments",
      features: ["50% upfront, 50% at day 90", "Same program benefits", "Flexible payment terms"]
    },
    {
      title: "3 Installments",
      amount: "3 × $500",
      description: "Maximum payment flexibility",
      features: ["Pay every 60 days", "Budget-friendly option", "No additional fees"]
    }
  ];

  const prePlacementServices = [
    { title: "Initial Intake", description: "Comprehensive career assessment and goal setting", icon: Target },
    { title: "Resume Audit", description: "Professional resume optimization and ATS formatting", icon: FileText },
    { title: "ATS Optimization", description: "Ensure your resume passes applicant tracking systems", icon: CheckCircle },
    { title: "W2 vs 1099 Analysis", description: "Employment structure analysis and guidance", icon: Briefcase },
    { title: "Immigration Readiness", description: "Visa and work authorization preparation", icon: Shield },
    { title: "Bench Pool Access", description: "Priority access to available positions", icon: Users },
    { title: "Recruiter Pitches", description: "Professional presentation to hiring managers", icon: TrendingUp },
    { title: "Interview Preparation", description: "Technical and behavioral interview coaching", icon: Award }
  ];

  const postPlacementServices = [
    { title: "Placement Confirmation", description: "Successful job placement verification and documentation" },
    { title: "Success Fee Processing", description: "15% performance-based fee collection (separate from program fee)" },
    { title: "Compliance Onboarding", description: "Complete documentation, background checks, and verification" },
    { title: "Portal Access", description: "Exclusive member portal for ongoing career support and resources" }
  ];

  const faqItems = [
    {
      question: "What is included in the Career Advisory Program?",
      answer: "The program includes comprehensive career assessment, resume optimization, interview preparation, immigration support, access to our job network, and ongoing mentorship throughout the 180-day period."
    },
    {
      question: "How does the 15% success fee work?",
      answer: "The success fee is separate from the program fee and is only charged after successful job placement. It's calculated as 15% of your first-year salary and is processed through our secure payment portal."
    },
    {
      question: "What if I don't find a job within 180 days?",
      answer: "While our success rate is 95%, if you don't secure a position within 180 days, we provide an additional 90 days of support at no extra charge, subject to your continued active participation in the program."
    },
    {
      question: "Do you provide H-1B visa support?",
      answer: "Yes, we provide comprehensive immigration support including H-1B visa guidance, documentation assistance, and connections with immigration attorneys when needed."
    },
    {
      question: "Can I choose my payment plan after registration?",
      answer: "Yes, you can select your preferred payment plan during the checkout process. All plans provide the same level of service and support."
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 30-day money-back guarantee if you're not satisfied with the program quality. After 30 days, refunds are prorated based on services delivered."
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
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="bg-amber/20 text-amber mb-6" data-testid="program-badge">
                  <Star className="w-4 h-4 mr-2" />
                  Career Advisory Program
                </Badge>
                <h1 className="font-sora font-bold text-5xl lg:text-6xl text-white mb-6" data-testid="program-title">
                  Accelerate Your Tech Career in 180 Days
                </h1>
                <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto" data-testid="program-description">
                  Comprehensive career coaching, interview preparation, and placement support designed specifically for technology professionals seeking their next breakthrough role.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/career-advisory/checkout">
                    <Button size="lg" className="bg-white text-navy hover:bg-white/90" data-testid="button-enroll-now">
                      Enroll Now - $1,500
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" data-testid="button-schedule-consultation">
                    Schedule Free Consultation
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Program Overview */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="font-sora font-bold text-4xl text-navy mb-4" data-testid="overview-heading">
                  How It Works
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  A structured approach to career acceleration with proven results
                </p>
              </div>

              <Tabs defaultValue="pre-placement" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="pre-placement">Pre-Placement Phase</TabsTrigger>
                  <TabsTrigger value="post-placement">Post-Placement Phase</TabsTrigger>
                </TabsList>
                
                <TabsContent value="pre-placement" className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prePlacementServices.map((service, index) => (
                      <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="h-full" data-testid={`pre-placement-service-${index}`}>
                          <CardHeader>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <service.icon className="w-5 h-5 text-primary" />
                              </div>
                              <CardTitle className="text-lg">{service.title}</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardDescription>{service.description}</CardDescription>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="post-placement" className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {postPlacementServices.map((service, index) => (
                      <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="h-full" data-testid={`post-placement-service-${index}`}>
                          <CardHeader>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                                {index + 1}
                              </div>
                              <CardTitle className="text-lg">{service.title}</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardDescription>{service.description}</CardDescription>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Pricing Options */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="font-sora font-bold text-4xl text-navy mb-4" data-testid="pricing-heading">
                  Choose Your Payment Plan
                </h2>
                <p className="text-xl text-muted-foreground">
                  Flexible payment options to fit your budget
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {pricingOptions.map((option, index) => (
                  <motion.div
                    key={option.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className={`h-full ${index === 1 ? 'border-primary shadow-lg' : ''}`} data-testid={`pricing-option-${index}`}>
                      {index === 1 && (
                        <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-semibold rounded-t-lg">
                          Most Popular
                        </div>
                      )}
                      <CardHeader className="text-center">
                        <CardTitle className="text-2xl">{option.title}</CardTitle>
                        <div className="text-3xl font-bold text-primary">{option.amount}</div>
                        <CardDescription>{option.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 mb-6">
                          {option.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Link href="/career-advisory/checkout">
                          <Button className={`w-full ${index === 1 ? 'bg-primary' : 'bg-secondary'}`}>
                            Select Plan
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Success Metrics */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-sora font-bold text-4xl text-navy mb-12" data-testid="metrics-heading">
                Program Results
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2" data-testid="success-rate">95%</div>
                  <div className="text-muted-foreground">Success Rate</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2" data-testid="avg-timeline">120</div>
                  <div className="text-muted-foreground">Avg. Days to Placement</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2" data-testid="salary-increase">35%</div>
                  <div className="text-muted-foreground">Avg. Salary Increase</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2" data-testid="participants">500+</div>
                  <div className="text-muted-foreground">Successful Participants</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="font-sora font-bold text-4xl text-navy mb-4" data-testid="faq-heading">
                  Frequently Asked Questions
                </h2>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-item-${index}`}>
                    <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-navy to-teal">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-sora font-bold text-4xl text-white mb-6" data-testid="cta-heading">
                Ready to Transform Your Career?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join hundreds of professionals who have accelerated their tech careers with WorkNovas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/career-advisory/checkout">
                  <Button size="lg" className="bg-white text-navy hover:bg-white/90" data-testid="button-get-started">
                    Get Started Today
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" data-testid="button-contact-advisor">
                    Speak with an Advisor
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
