import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-slate-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-testid="final-cta-heading"
          >
            Ready to build your future team?
          </motion.h2>
          <motion.p
            className="mt-4 max-w-2xl text-slate-700 mb-8 mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="final-cta-description"
          >
            Join hundreds of companies that trust OperAxis to deliver exceptional technical talent and drive their digital transformation.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary border-slate-200 px-8 py-4 text-lg font-semibold hover:bg-slate-50"
                data-testid="button-submit-job"
              >
                Submit a Job
              </Button>
            </Link>
            <Link href="/jobs">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary border-slate-200 px-8 py-4 text-lg font-semibold hover:bg-slate-50"
                data-testid="button-upload-resume"
              >
                Upload Resume
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary border-slate-200 px-8 py-4 text-lg font-semibold hover:bg-slate-50"
                data-testid="button-contact-us"
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
