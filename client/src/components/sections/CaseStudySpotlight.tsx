import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { TrendingUp } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  description: string;
  category: string;
  metrics: {
    metric1: string;
    metric1Label: string;
    metric2: string;
    metric2Label: string;
    metric3: string;
    metric3Label: string;
  };
  image?: string;
}

export default function CaseStudySpotlight() {
  const { data: caseStudies = [] } = useQuery<CaseStudy[]>({
    queryKey: ['/api/case-studies'],
  });

  const fallbackCaseStudy = {
    id: '1',
    title: 'Fortune 500 Financial Services Cloud Migration',
    description: 'How we helped a major financial institution migrate their entire infrastructure to AWS while maintaining 100% compliance and zero downtime.',
    category: 'Enterprise Transformation',
    metrics: {
      metric1: '50+',
      metric1Label: 'Engineers Deployed',
      metric2: '6 Months',
      metric2Label: 'Project Timeline',
      metric3: '$2M+',
      metric3Label: 'Cost Savings'
    }
  };

  const featuredCaseStudy = caseStudies.length > 0 ? caseStudies[0] : fallbackCaseStudy;

  return (
    <section id="case-studies" className="py-20 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="font-sora font-bold text-4xl text-navy mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            data-testid="case-study-heading"
          >
            Case Study Spotlight
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            data-testid="case-study-description"
          >
            Real results from our strategic partnerships
          </motion.p>
          
          <motion.div 
            className="bg-card border border-border rounded-2xl p-8 lg:p-12 text-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-testid="case-study-card"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <Badge className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 text-sm font-semibold mb-4">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  {featuredCaseStudy.category}
                </Badge>
                <h3 className="font-sora font-bold text-2xl mb-4" data-testid="case-study-title">
                  {featuredCaseStudy.title}
                </h3>
                <p className="text-muted-foreground mb-6" data-testid="case-study-content">
                  {featuredCaseStudy.description}
                </p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary" data-testid="case-study-metric-1">
                      {featuredCaseStudy.metrics.metric1}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {featuredCaseStudy.metrics.metric1Label}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary" data-testid="case-study-metric-2">
                      {featuredCaseStudy.metrics.metric2}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {featuredCaseStudy.metrics.metric2Label}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary" data-testid="case-study-metric-3">
                      {featuredCaseStudy.metrics.metric3}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {featuredCaseStudy.metrics.metric3Label}
                    </div>
                  </div>
                </div>
                <Link href="/case-studies">
                  <Button 
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid="button-view-all-case-studies"
                  >
                    View All Case Studies
                  </Button>
                </Link>
              </div>
              <div className="lg:text-right">
                <div className="bg-gradient-to-br from-navy/5 to-teal/5 rounded-xl p-8 h-64 flex items-center justify-center border border-border">
                  <div className="text-center">
                    <TrendingUp className="w-16 h-16 text-navy mx-auto mb-4" />
                    <h4 className="font-sora font-bold text-lg text-navy mb-2">Success Story</h4>
                    <p className="text-muted-foreground text-sm">Enterprise transformation results</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
