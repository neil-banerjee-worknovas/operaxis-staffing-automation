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
                  WorkNovas Technologies is committed to ensuring that our website and services are accessible to all users, including those with disabilities.
                </p>

                <h2 className="font-sora font-bold text-2xl text-navy mb-6">Accessibility Practices</h2>
                
                <div className="grid gap-4 mb-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Alternative text is provided for images</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Menus and functions are navigable by keyboard</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Text content follows standards for readability and contrast</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span>Audio and video content is supported with captions or transcripts where possible</span>
                  </div>
                </div>

                <p className="mb-6">
                  We continuously review our digital platforms to align with recognized accessibility standards such as the Web Content Accessibility Guidelines (WCAG).
                </p>

                <div className="bg-muted p-6 rounded-lg">
                  <p className="mb-0">
                    If you encounter accessibility barriers or require information in an alternative format, please contact us at <a href="mailto:info@worknovas.com" className="text-primary hover:underline">info@worknovas.com</a>. We will make reasonable efforts to provide access in line with your needs.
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