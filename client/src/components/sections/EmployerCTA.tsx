import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EmployerCTA() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-testid="employer-cta-heading"
          >
            Ready to Accelerate Your Hiring?
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="employer-cta-description"
          >
            Connect with our team to discuss your technical staffing needs and discover how we can help you build exceptional teams.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a
              href="/employers"
              className="rounded-full bg-[#0D47A1] px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-[#0D47A1]/90 transition-colors duration-200 inline-flex items-center gap-2"
              data-testid="button-get-started-employer"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/case-studies"
              className="rounded-full border-2 border-[#0D47A1] bg-transparent px-8 py-4 text-lg font-bold text-[#0D47A1] shadow-lg hover:bg-[#0D47A1]/10 transition-colors duration-200"
              data-testid="button-view-success-stories"
            >
              View Success Stories
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}