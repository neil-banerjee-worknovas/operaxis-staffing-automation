import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Star } from "lucide-react";
import nttDataLogo from "@assets/NTT Data - Edited_1758443270202.png";
import microsoftLogo from "@assets/Microsoft_1758442645760.png";
import ibmLogo from "@assets/905dd25934b7a05516389863f7cb9417-ibm-logo_1758443483180.png";
import oracleLogo from "@assets/Oracle_1758442659714.png";
import centeneLogo from "@assets/Centene - Edited_1758443388385.png";
import attLogo from "@assets/AT&T_1758441914861.png";
import unitedAirlinesLogo from "@assets/United Airlines_1758441914861.png";
import jbHuntLogo from "@assets/JB Hunt_1758441914861.png";
import dellLogo from "@assets/dell_logo_1758442618767.png";
import mizuhoLogo from "@assets/mizuho-international-mizuho-bank-logo-1156406317322brl03i7m_1758650673317.png";

interface ClientTestimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  quote: string;
  rating: number;
}

export default function ClientTestimonials() {
  const { data: testimonials = [] } = useQuery<ClientTestimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  const fallbackTestimonials = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'VP of Engineering',
      company: 'NTT Data',
      quote: 'WorkNovas consistently delivers top-tier talent that integrates seamlessly with our teams. Their understanding of both technical requirements and cultural fit is exceptional.',
      rating: 5
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Director of Technology',
      company: 'Microsoft',
      quote: 'The compliance and quality standards at WorkNovas give us complete confidence. Every placement has been thoroughly vetted and professionally managed.',
      rating: 5
    },
    {
      id: '3',
      name: 'Amanda Rodriguez',
      title: 'Chief Technology Officer',
      company: 'IBM',
      quote: 'WorkNovas has been instrumental in scaling our AI and cloud computing teams. Their technical screening process is thorough and their candidates are consistently high-caliber.',
      rating: 5
    },
    {
      id: '4',
      name: 'David Kim',
      title: 'Head of Infrastructure',
      company: 'Oracle',
      quote: 'The speed and quality of WorkNovas placements have exceeded our expectations. They truly understand enterprise-level technical requirements.',
      rating: 5
    },
  ];

  // Company logo mapping
  const companyLogos: { [key: string]: string } = {
    'NTT Data': nttDataLogo,
    'Microsoft': microsoftLogo,
    'IBM': ibmLogo,
    'Oracle': oracleLogo,
    'Centene Corporation': centeneLogo,
    'AT&T': attLogo,
    'United Airlines': unitedAirlinesLogo,
    'JB Hunt': jbHuntLogo,
    'Dell Technologies': dellLogo,
    'Mizuho Financial': mizuhoLogo,
  };

  const displayTestimonials = testimonials.length > 0 ? testimonials : fallbackTestimonials;

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="font-sora font-bold text-4xl text-navy mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            data-testid="client-testimonials-heading"
          >
            Client & Partner Testimonials
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            data-testid="client-testimonials-description"
          >
            Trusted feedback from our enterprise clients and technology partners
          </motion.p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-card border border-border rounded-xl p-8 card-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              data-testid={`client-testimonial-${testimonial.id}`}
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-white border border-border rounded-lg flex items-center justify-center mr-4 p-2">
                  {companyLogos[testimonial.company] ? (
                    <img 
                      src={companyLogos[testimonial.company]} 
                      alt={`${testimonial.company} logo`}
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <span className="font-semibold text-foreground/60 text-xs text-center">
                      {testimonial.company}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold" data-testid={`testimonial-name-${testimonial.id}`}>
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`testimonial-title-${testimonial.id}`}>
                    {testimonial.title}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`testimonial-company-${testimonial.id}`}>
                    {testimonial.company}
                  </p>
                </div>
              </div>
              <blockquote className="text-muted-foreground italic text-lg mb-4" data-testid={`testimonial-quote-${testimonial.id}`}>
                "{testimonial.quote}"
              </blockquote>
              <div className="flex text-amber text-sm" data-testid={`testimonial-rating-${testimonial.id}`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
