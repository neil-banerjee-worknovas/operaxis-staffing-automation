import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CheckCircle } from "lucide-react";

export default function Accessibility() {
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
              🌐 Accessibility
            </h1>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <p className="mb-6 text-lg">
                  WorkNovas Technologies is committed to making our website and services accessible to all users, including those with disabilities.
                </p>

                <h2 className="font-sora font-bold text-2xl text-navy mb-6">Our Accessibility Features</h2>
                
                <div className="grid gap-4 mb-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Alternative text for images</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Keyboard-navigable menus and elements</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Clear fonts and accessible color contrast</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Transcripts or captions for audio/video content where applicable</span>
                  </div>
                </div>

                <p className="mb-6">
                  We continually review our website against WCAG standards and strive for full compliance.
                </p>

                <div className="bg-muted p-6 rounded-lg">
                  <p className="mb-0">
                    📩 If you face any accessibility barriers or require information in an alternative format, please email us at <a href="mailto:info@worknovas.com" className="text-primary hover:underline">info@worknovas.com</a>, and we will make reasonable efforts to assist.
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