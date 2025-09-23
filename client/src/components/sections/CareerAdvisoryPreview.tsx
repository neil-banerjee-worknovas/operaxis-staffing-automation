import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Star } from "lucide-react";

export default function CareerAdvisoryPreview() {
  const prePlacementSteps = [
    { title: "Initial Intake", description: "Comprehensive career assessment and goal setting" },
    { title: "Resume Audit", description: "Professional resume optimization and ATS formatting" },
    { title: "W2 vs 1099 Simulation", description: "Employment structure analysis and guidance" },
    { title: "Immigration Readiness", description: "Visa and work authorization preparation" },
    { title: "Interview Preparation", description: "Technical and behavioral interview coaching" },
  ];

  const postPlacementSteps = [
    { title: "Placement Confirmed", description: "Successful job placement verification" },
    { title: "15% Success Fee", description: "Performance-based fee collection" },
    { title: "Compliance Onboarding", description: "Complete documentation and verification" },
    { title: "Portal Access", description: "Exclusive member portal for ongoing support" },
  ];

  return (
    <section id="career-advisory" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Badge className="inline-flex items-center bg-amber/10 text-amber px-4 py-2 text-sm font-semibold mb-4" data-testid="career-advisory-price-badge">
                <Star className="w-4 h-4 mr-2" />
                $1,500 / 180 days
              </Badge>
            </motion.div>
            <motion.h2 
              className="font-sora font-bold text-4xl text-navy mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              data-testid="career-advisory-heading"
            >
              Career Advisory Program
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              data-testid="career-advisory-description"
            >
              Comprehensive 180-day program to accelerate your tech career with personalized guidance and placement support
            </motion.p>
            <motion.div 
              className="mt-6 text-sm text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              data-testid="career-advisory-installments"
            >
              Installments available: 2×$750
            </motion.div>
          </div>

          {/* Flow Diagram */}
          <div className="grid lg:grid-cols-2 gap-12 mb-12 max-w-4xl mx-auto">
            {/* Pre-Placement */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="font-sora font-bold text-2xl text-navy mb-6" data-testid="pre-placement-heading">
                Pre-Placement Phase
              </h3>
              {prePlacementSteps.map((step, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`pre-placement-step-${index}`}
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-semibold">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{step.title}</h4>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Post-Placement */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="font-sora font-bold text-2xl text-navy mb-6" data-testid="post-placement-heading">
                Post-Placement Phase
              </h3>
              {postPlacementSteps.map((step, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`post-placement-step-${index}`}
                >
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-semibold">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{step.title}</h4>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link href="/career-advisory">
              <Button 
                size="lg"
                className="bg-amber text-white px-8 py-4 text-lg font-semibold hover:bg-amber/90"
                data-testid="button-view-program"
              >
                View Program Details
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
