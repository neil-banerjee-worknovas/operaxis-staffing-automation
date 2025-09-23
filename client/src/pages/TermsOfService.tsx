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
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">1. Acceptance</h2>
                <p className="mb-4">
                  By using our website or services, you agree to these Terms of Service. If you do not agree, please discontinue use.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">2. Services</h2>
                <p className="mb-4">
                  WorkNovas provides IT staffing, recruitment, payroll, career advisory, and consulting services to employers and candidates.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">3. User Responsibilities</h2>
                <p className="mb-4">You agree to:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Provide accurate and truthful information</li>
                  <li>Use our services in compliance with applicable laws</li>
                  <li>Avoid misuse, unlawful activity, or harmful conduct</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">4. Intellectual Property</h2>
                <p className="mb-4">
                  All materials, trademarks, and content are the property of WorkNovas. Unauthorized reproduction, modification, or distribution is prohibited.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">5. Limitation of Liability</h2>
                <p className="mb-4">
                  To the fullest extent permitted by law, WorkNovas is not liable for indirect, incidental, or consequential damages, including lost profits or data.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">6. Indemnification</h2>
                <p className="mb-4">
                  You agree to indemnify and hold WorkNovas harmless from claims arising out of your misuse of services or violation of these Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">7. Termination</h2>
                <p className="mb-4">
                  We may suspend or terminate services if you violate these Terms. Certain provisions (intellectual property, indemnity, liability) will survive termination.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">8. Governing Law</h2>
                <p className="mb-4">
                  These Terms are governed by the laws of India and the United States (Texas jurisdiction). Disputes shall be resolved in the courts of Austin, TX.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">9. Changes</h2>
                <p className="mb-4">
                  We may update these Terms from time to time. Continued use constitutes acceptance of updated Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">10. Contact</h2>
                <div className="space-y-2">
                  <p>📍 WorkNovas Technologies<br />701, Tilery Street Unit 12, Austin, TX</p>
                  <p>✉️ <a href="mailto:info@worknovas.com" className="text-primary hover:underline">info@worknovas.com</a> | <a href="mailto:hr@worknovas.com" className="text-primary hover:underline">hr@worknovas.com</a></p>
                  <p>📞 <a href="tel:+14692488153" className="text-primary hover:underline">+1 (469) 248-8153</a> | <a href="tel:+16266549571" className="text-primary hover:underline">+1 (626) 654-9571</a></p>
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