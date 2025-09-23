import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function PrivacyPolicy() {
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
            <h1 className="font-sora font-bold text-4xl md:text-5xl text-navy mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground mb-8">
              Effective Date: January 1, 2025<br />
              Last Updated: January 1, 2025
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">1. Introduction</h2>
                <p className="mb-4">
                  WorkNovas Technologies Private Limited ("WorkNovas", "we", "us", or "our") values your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information in compliance with the Digital Personal Data Protection Act, 2023 (India) and other relevant regulations.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">2. Information We Collect</h2>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Identity Data:</strong> Name, date of birth, gender</li>
                  <li><strong>Contact Data:</strong> Email, phone, postal address</li>
                  <li><strong>Professional Data:</strong> Resumes, skills, employment and education history</li>
                  <li><strong>Technical Data:</strong> IP address, browser type, device, usage logs, cookies</li>
                  <li><strong>Financial Data (if applicable):</strong> Billing details, bank/payment information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">3. How We Collect Information</h2>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Directly from you (applications, forms, emails)</li>
                  <li>Automatically (cookies, analytics, logs)</li>
                  <li>From trusted third parties (recruitment platforms, partners), with your consent</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">4. How We Use Information</h2>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Provide staffing, hiring, and consulting services</li>
                  <li>Process applications and recruitment workflows</li>
                  <li>Communicate updates, newsletters, and service information</li>
                  <li>Improve our website, marketing, and operations</li>
                  <li>Fulfill legal/regulatory requirements</li>
                  <li>Detect and prevent fraud</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">5. Data Sharing</h2>
                <p className="mb-4">We may share data with:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Service Providers/Partners (e.g., payroll, hosting, recruitment platforms)</li>
                  <li>Legal Authorities (where required)</li>
                  <li>Business Transactions (mergers, acquisitions, restructuring)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">6. Your Rights</h2>
                <p className="mb-4">You may request to:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Access, correct, or update your personal data</li>
                  <li>Request deletion (subject to legal retention)</li>
                  <li>Restrict or object to processing</li>
                  <li>Request data portability</li>
                </ul>
                <p className="mb-4">
                  Contact us at <a href="mailto:info@worknovas.com" className="text-primary hover:underline">info@worknovas.com</a> or <a href="mailto:hr@worknovas.com" className="text-primary hover:underline">hr@worknovas.com</a> to exercise these rights.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">7. Data Security & Retention</h2>
                <p className="mb-4">
                  We use industry-standard safeguards to protect your data. Personal data is retained only as long as necessary or as legally required.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">8. International Transfers</h2>
                <p className="mb-4">
                  Where data is transferred across borders, we ensure proper safeguards are in place.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">9. Cookies</h2>
                <p className="mb-4">
                  We use cookies to improve your experience. You can manage preferences via your browser.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">10. Children</h2>
                <p className="mb-4">
                  Our services are not intended for children below the age permitted by law. If inadvertently collected, such data will be deleted.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">11. Policy Updates</h2>
                <p className="mb-4">
                  We may revise this policy. Updates will be posted with an updated effective date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">12. Contact</h2>
                <div className="space-y-2">
                  <p>📍 Austin, TX (Headquarters) | California (Regional Office) | New Delhi (Development Center)</p>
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