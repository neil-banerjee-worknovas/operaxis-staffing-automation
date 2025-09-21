import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { 
  Handshake, 
  UserPlus, 
  Users, 
  Layers, 
  Search, 
  FileText, 
  CheckCircle,
  ArrowRight 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "contract",
      icon: Handshake,
      title: "Contract Staffing",
      description: "Flexible workforce solutions for project-based needs",
      features: [
        "Immediate talent availability",
        "Flexible engagement terms",
        "Scalable team size",
        "Specialized skill sets",
        "Cost-effective solutions"
      ],
      benefits: "Perfect for short-term projects, seasonal demands, or specialized expertise needs."
    },
    {
      id: "contract-to-hire",
      icon: UserPlus,
      title: "Contract-to-Hire",
      description: "Evaluate talent before permanent placement",
      features: [
        "Risk mitigation approach",
        "Performance validation period",
        "Cultural fit assessment",
        "Seamless conversion process",
        "Reduced hiring risk"
      ],
      benefits: "Ideal for critical roles where you want to assess performance before making a permanent commitment."
    },
    {
      id: "direct-hire",
      icon: Users,
      title: "Direct Hire",
      description: "Permanent placements for critical roles",
      features: [
        "Executive search capabilities",
        "Technical leadership roles",
        "Cultural alignment focus",
        "Comprehensive vetting",
        "Long-term success focus"
      ],
      benefits: "Best for permanent leadership positions and core team members who will drive long-term growth."
    },
    {
      id: "dedicated-pods",
      icon: Layers,
      title: "Dedicated Pods",
      description: "Complete development teams on-demand",
      features: [
        "Pre-built team structures",
        "Cross-functional expertise",
        "Proven team dynamics",
        "Rapid deployment",
        "Ongoing team management"
      ],
      benefits: "Accelerate product development with ready-to-deploy teams that work seamlessly together."
    },
    {
      id: "rpo",
      icon: Search,
      title: "RPO Services",
      description: "Recruitment process outsourcing solutions",
      features: [
        "End-to-end recruitment",
        "Scalable hiring processes",
        "Technology integration",
        "Performance metrics",
        "Cost optimization"
      ],
      benefits: "Scale your hiring operations without increasing internal recruitment overhead."
    },
    {
      id: "h1b",
      icon: FileText,
      title: "H-1B Support",
      description: "Visa sponsorship and immigration assistance",
      features: [
        "Visa sponsorship guidance",
        "Immigration compliance",
        "Documentation support",
        "Timeline management",
        "Legal partnership"
      ],
      benefits: "Navigate complex immigration processes with expert guidance and full compliance support."
    }
  ];

  const industries = [
    { name: "Financial Services", description: "Banking, insurance, and fintech" },
    { name: "Healthcare", description: "Healthcare technology and medical devices" },
    { name: "Technology", description: "Software, SaaS, and emerging tech" },
    { name: "Manufacturing", description: "Industrial automation and IoT" },
    { name: "Retail", description: "E-commerce and omnichannel solutions" },
    { name: "Government", description: "Public sector and defense contractors" }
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
                <Badge className="bg-white/20 text-white mb-6">Our Services</Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  Comprehensive staffing solutions for every need
                </h1>
                <p className="mt-4 max-w-2xl text-white mb-8">
                  From short-term projects to permanent placements, we provide flexible staffing solutions tailored to your business requirements and growth objectives.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-navy hover:bg-white/90">
                    Discuss Your Needs
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-sora font-bold text-4xl text-navy mb-4">
                Tailored Staffing Solutions
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose the engagement model that best fits your project needs and business objectives
              </p>
            </div>
            
            <Tabs defaultValue="contract" className="w-full">
              <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
                {services.map((service) => (
                  <TabsTrigger key={service.id} value={service.id} className="text-xs">
                    {service.title.split(' ')[0]}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {services.map((service) => (
                <TabsContent key={service.id} value={service.id} className="mt-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="max-w-4xl mx-auto">
                      <CardHeader>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                            <service.icon className="w-8 h-8 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-2xl">{service.title}</CardTitle>
                            <CardDescription className="text-lg">{service.description}</CardDescription>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{service.benefits}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="font-semibold mb-4">Key Features</h4>
                            <ul className="space-y-2">
                              {service.features.map((feature) => (
                                <li key={feature} className="flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4 text-primary" />
                                  <span className="text-sm">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-muted/50 p-6 rounded-lg">
                            <h4 className="font-semibold mb-4">Best For</h4>
                            <p className="text-sm text-muted-foreground mb-4">{service.benefits}</p>
                            <Button className="w-full">
                              Get Started
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Industries Served */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-sora font-bold text-4xl text-navy mb-4">
                Industries We Serve
              </h2>
              <p className="text-xl text-muted-foreground">
                Deep expertise across diverse industry verticals
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="text-lg">{industry.name}</CardTitle>
                      <CardDescription>{industry.description}</CardDescription>
                    </CardHeader>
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
                Ready to Find Your Perfect Staffing Solution?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Connect with our team to discuss your specific requirements and discover the best approach for your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary text-primary-foreground">
                    Schedule Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button variant="secondary" size="lg">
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
