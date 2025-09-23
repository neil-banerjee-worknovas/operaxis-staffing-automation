import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CandidateCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0D47A1] to-[#0D47A1]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-testid="candidate-cta-heading"
          >
            Ready to Transform Your Career?
          </motion.h2>
          <motion.p 
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="candidate-cta-description"
          >
            Join the WorkNovas community and take the next step in your professional journey.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a
              href="/career-advisory"
              className="rounded-full bg-white px-8 py-4 text-lg font-bold text-[#0D47A1] shadow-lg hover:bg-white/90 transition-colors duration-200 inline-flex items-center gap-2"
              data-testid="button-get-started-candidate"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/book-call"
              className="rounded-full border-2 border-white bg-transparent px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-white/10 transition-colors duration-200"
              data-testid="button-schedule-consultation"
            >
              Schedule Consultation
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}