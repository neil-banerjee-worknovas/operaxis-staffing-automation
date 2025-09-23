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
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Introduction</h2>
                <p className="mb-4">
                  WorkNovas Technologies Private Limited ("WorkNovas," "we," "us," "our") respects your privacy and is committed to safeguarding your personal information. This Privacy Policy describes the types of data we collect, how we use and share it, and the measures we take to protect it. It applies when you visit our website, use our services, or interact with us in any way. This policy complies with applicable laws, including the Digital Personal Data Protection Act, 2023.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Information We Collect</h2>
                <p className="mb-4">We may collect the following categories of information:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li><strong>Identity Information:</strong> Name, date of birth, gender</li>
                  <li><strong>Contact Information:</strong> Email address, phone number, postal address</li>
                  <li><strong>Professional Information:</strong> Employment history, education, resumes, skills</li>
                  <li><strong>Technical and Usage Data:</strong> IP address, browser type, operating system, site usage patterns, cookies, analytics</li>
                  <li><strong>Financial Information (if applicable):</strong> Billing details, payment information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">How We Collect Information</h2>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Directly from you through forms, applications, and communications</li>
                  <li>Automatically through cookies, analytics, and server logs</li>
                  <li>From third parties such as recruitment platforms and service partners, where permitted by law</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">How We Use Information</h2>
                <p className="mb-4">Your data may be used for:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Delivering staffing, recruitment, and advisory services</li>
                  <li>Processing job applications and managing hiring workflows</li>
                  <li>Sending service-related communications and updates</li>
                  <li>Enhancing website performance and service offerings</li>
                  <li>Meeting regulatory and compliance requirements</li>
                  <li>Preventing fraud and ensuring security</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Sharing of Data</h2>
                <p className="mb-4">We may share data with:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Service providers and partners supporting our operations</li>
                  <li>Regulatory and legal authorities, where required by law</li>
                  <li>Successors or affiliates in the event of mergers, acquisitions, or restructuring</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                  <li>Access, review, and update your personal information</li>
                  <li>Request correction or deletion (subject to retention requirements)</li>
                  <li>Restrict or object to certain processing activities</li>
                  <li>Request a copy of your data in a portable format</li>
                </ul>
                <p className="mb-4">
                  To exercise these rights, contact us at <a href="mailto:info@worknovas.com" className="text-primary hover:underline">info@worknovas.com</a>.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Data Security and Retention</h2>
                <p className="mb-4">
                  We employ appropriate technical and organizational measures to secure your data. Personal data is retained only for as long as necessary for the purposes outlined above or as legally required.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">International Transfers</h2>
                <p className="mb-4">
                  Where data is transferred across jurisdictions, we ensure adequate safeguards are applied to protect your rights.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Cookies</h2>
                <p className="mb-4">
                  Our website uses cookies and similar technologies for analytics and user experience improvement. You may control cookies via your browser settings.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Children</h2>
                <p className="mb-4">
                  Our services are not intended for individuals under the legal age of consent. We do not knowingly collect data from children.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Updates to This Policy</h2>
                <p className="mb-4">
                  We may revise this Privacy Policy periodically. Updates will be posted with a new effective date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-sora font-bold text-2xl text-navy mb-4">Contact</h2>
                <p className="mb-4">For any inquiries, please reach out to:</p>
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