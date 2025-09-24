import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

export default function EEO(){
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
            <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs">Equal Opportunity</p>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold text-white">
              EEO Statement
            </h1>
            <p className="mt-4 max-w-2xl text-white">
              Our commitment to equal employment opportunity
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground">
                  WorkNovas Technologies is an Equal Opportunity Employer. All qualified applicants will receive consideration without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status, or any other protected basis.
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