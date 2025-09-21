import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600 text-white">
      <div className="mx-auto max-w-7xl px-4 py-24">
        <motion.p 
          className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          WorkNovas Technologies
        </motion.p>
        <motion.h1 
          className="mt-4 text-4xl md:text-6xl font-bold text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-testid="hero-headline"
        >
          Streamlining technology, driving results.
        </motion.h1>
        <motion.p 
          className="mt-4 max-w-2xl text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          data-testid="hero-description"
        >
          Austin-born, globally present. Delivering elite tech talent across cloud, data, cyber, AI, and more.
        </motion.p>
        <motion.div 
          className="mt-8 flex gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button 
            variant="secondary"
            data-testid="button-strategy-call"
          >
            Book a Strategy Call
          </Button>
          <Link href="/career-advisory">
            <Button data-testid="button-career-advisory">
              Career Advisory
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
