import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function TermsOfService() {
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
              📑 Terms of Service
            </h1>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Acceptance of Terms</h2>
                <p className="mb-4">
                  By accessing or using the services of WorkNovas Technologies, you agree to these Terms of Service. If you do not agree with these terms, you should not use our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Scope of Services</h2>
                <p className="mb-4">
                  WorkNovas provides staffing, recruitment, payroll, career advisory, and consulting services. These Terms apply to all clients, candidates, and users of our website and services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">User Responsibilities</h2>
                <p className="mb-4">By using our services, you agree to:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Avoid misuse, unlawful activity, or harmful behavior</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Intellectual Property</h2>
                <p className="mb-4">
                  All content, trademarks, software, and materials on our website or through our services are owned by WorkNovas or licensed to us. You may not reproduce, distribute, or create derivative works without our written consent.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Limitation of Liability</h2>
                <p className="mb-4">
                  WorkNovas shall not be liable for indirect, incidental, or consequential damages arising out of your use of our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Indemnification</h2>
                <p className="mb-4">
                  You agree to indemnify and hold harmless WorkNovas, its employees, and affiliates from claims or liabilities arising from misuse of our services or violation of these Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Termination</h2>
                <p className="mb-4">
                  We reserve the right to suspend or terminate services for violations of these Terms. Provisions relating to intellectual property, indemnification, and limitation of liability will survive termination.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Governing Law</h2>
                <p className="mb-4">
                  These Terms are governed by the laws of India and the State of Texas, USA. Any disputes shall be resolved under the exclusive jurisdiction of courts in Austin, Texas.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Changes to Terms</h2>
                <p className="mb-4">
                  We may update these Terms from time to time. Continued use of our services after changes indicates your acceptance of the updated Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Contact</h2>
                <div className="space-y-2">
                  <p><strong>WorkNovas Technologies</strong><br />701 Tilery Street Unit 12, Austin, TX</p>
                  <p><strong>Email:</strong> <a href="mailto:info@worknovas.com" className="text-primary hover:underline">info@worknovas.com</a> | <a href="mailto:hr@worknovas.com" className="text-primary hover:underline">hr@worknovas.com</a></p>
                  <p><strong>Phone:</strong> <a href="tel:+14692488153" className="text-primary hover:underline">+1 (469) 248-8153</a> | <a href="tel:+16266549571" className="text-primary hover:underline">+1 (626) 654-9571</a></p>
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