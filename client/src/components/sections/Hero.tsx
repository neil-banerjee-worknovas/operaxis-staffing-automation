import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-navy via-navy to-teal min-h-screen flex items-center constellation-bg overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-20 left-20 w-4 h-4 bg-teal rounded-full opacity-60"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-40 right-32 w-3 h-3 bg-white rounded-full opacity-40"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: -2 }}
        />
        <motion.div 
          className="absolute bottom-32 left-40 w-2 h-2 bg-teal rounded-full opacity-80"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: -4 }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-5 h-5 bg-white rounded-full opacity-30"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-60 left-1/3 w-3 h-3 bg-teal rounded-full opacity-50"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: -2 }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.h1 
            className="font-sora font-bold text-5xl lg:text-7xl text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-testid="hero-headline"
          >
            Streamlining technology, 
            <span className="text-teal"> driving results.</span>
          </motion.h1>
          <motion.p 
            className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            data-testid="hero-description"
          >
            Austin-born, globally present. Delivering elite tech talent across cloud, data, cyber, AI, and more.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-teal text-white px-8 py-4 text-lg font-semibold hover:bg-teal/90"
              data-testid="button-strategy-call"
            >
              Book a Strategy Call
            </Button>
            <Link href="/career-advisory">
              <Button 
                variant="outline" 
                size="lg"
                className="bg-white/10 text-white border-white/20 px-8 py-4 text-lg font-semibold hover:bg-white/20 backdrop-blur-sm"
                data-testid="button-career-advisory"
              >
                Career Advisory
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
