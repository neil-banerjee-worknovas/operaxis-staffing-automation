import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

export default function Privacy(){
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
        <section className="bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600 text-white">
          <div className="mx-auto max-w-7xl px-4 py-24">
            <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs">Legal</p>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold text-white">
              Privacy Policy
            </h1>
            <p className="mt-4 max-w-2xl text-white">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground">
                  We respect your privacy and explain here what data we collect, how we use it, and your choices. Replace this with your final policy.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}