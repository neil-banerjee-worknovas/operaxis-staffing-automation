import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function EEOStatement() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-background"
    >
      <Header />
      
      <main className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-sora font-bold text-4xl md:text-5xl text-navy mb-8">
              ⚖️ Equal Employment Opportunity (EEO) Statement
            </h1>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <p className="mb-6 text-lg">
                  At WorkNovas Technologies, we are committed to fostering a workplace built on equality, diversity, and inclusion.
                </p>

                <p className="mb-6">
                  We are an equal opportunity employer and do not discriminate on the basis of race, color, religion, gender, sexual orientation, gender identity or expression, marital status, age, disability, veteran status, national origin, or any characteristic protected by law.
                </p>

                <p className="mb-6">
                  Employment decisions—including hiring, promotions, compensation, training, and terminations—are based on qualifications, merit, and business needs.
                </p>

                <div className="bg-muted p-6 rounded-lg">
                  <p className="mb-0">
                    If you need accommodation during the hiring or interview process, please contact us at <a href="mailto:hr@worknovas.com" className="text-primary hover:underline">hr@worknovas.com</a>.
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}