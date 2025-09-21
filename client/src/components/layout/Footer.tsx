import { Link } from "wouter";
import { Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const services = [
    { name: "Contract Staffing", href: "/services#contract" },
    { name: "Direct Hire", href: "/services#direct-hire" },
    { name: "Career Advisory", href: "/career-advisory" },
    { name: "H-1B Support", href: "/services#h1b" },
  ];

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Careers", href: "/jobs" },
    { name: "Contact", href: "/contact" },
  ];

  const legal = [
    { name: "Privacy Policy", href: "/legal/privacy" },
    { name: "EEO Statement", href: "/legal/eeo" },
    { name: "Accessibility", href: "/legal/accessibility" },
    { name: "Terms of Service", href: "/legal/terms" },
  ];

  return (
    <footer className="bg-charcoal text-white py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/">
              <div className="flex items-center space-x-2 mb-6 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-navy to-teal rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">W</span>
                </div>
                <span className="font-sora font-bold text-xl">WorkNovas</span>
              </div>
            </Link>
            <p className="text-white/80 mb-4">
              Streamlining technology, driving results. Your trusted partner for elite tech talent.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://linkedin.com/company/worknovas-technologies" 
                className="text-white/60 hover:text-teal transition-colors" 
                aria-label="LinkedIn"
                data-testid="footer-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com/worknovas" 
                className="text-white/60 hover:text-teal transition-colors" 
                aria-label="Twitter"
                data-testid="footer-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>
                    <a className="text-white/80 hover:text-teal transition-colors" data-testid={`footer-service-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>
                    <a className="text-white/80 hover:text-teal transition-colors" data-testid={`footer-company-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal & Compliance</h3>
            <ul className="space-y-2">
              {legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>
                    <a className="text-white/80 hover:text-teal transition-colors" data-testid={`footer-legal-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm" data-testid="footer-copyright">
            © 2024 WorkNovas Technologies. All rights reserved.
          </p>
          <p className="text-white/60 text-sm mt-4 md:mt-0" data-testid="footer-locations">
            Austin, TX • California • India • Dubai
          </p>
        </div>
      </div>
    </footer>
  );
}
