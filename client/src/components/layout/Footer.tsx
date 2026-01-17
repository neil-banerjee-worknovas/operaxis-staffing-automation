import { Link } from "wouter";
import { Linkedin, Twitter, Facebook, Youtube, Instagram } from "lucide-react";
import { FaReddit } from "react-icons/fa";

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
    <footer className="bg-brand-700 text-white py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 items-start">
          {/* Company Info */}
          <div>
            <Link href="/">
              <img
                src="/operaxis-logo.png"
                alt="OperAxis"
                width="48"
                height="32"
                className="h-auto w-48 brightness-0 invert cursor-pointer"
              />
            </Link>
            <p className="text-white mb-4 mt-2">
              Streamlining technology, driving results. Your trusted partner for elite tech talent.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://linkedin.com/company/operaxis" 
                className="text-white hover:text-brand-600 transition-colors" 
                aria-label="LinkedIn"
                data-testid="footer-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://x.com/neilbanerjee_07" 
                className="text-white hover:text-brand-600 transition-colors" 
                aria-label="Twitter"
                data-testid="footer-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/people/OperAxis/61581180674720/" 
                className="text-white hover:text-brand-600 transition-colors" 
                aria-label="Facebook"
                data-testid="footer-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/channel/UCqHuj98D37ChbD5C1rfbY8w" 
                className="text-white hover:text-brand-600 transition-colors" 
                aria-label="YouTube"
                data-testid="footer-youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="https://www.reddit.com/r/CareerCatalystAI/" 
                className="text-white hover:text-brand-600 transition-colors" 
                aria-label="Reddit"
                data-testid="footer-reddit"
              >
                <FaReddit className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/operaxis/" 
                className="text-white hover:text-brand-600 transition-colors" 
                aria-label="Instagram"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white hover:text-brand-600 transition-colors" data-testid={`footer-service-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.name}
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
                  <Link href={item.href} className="text-white hover:text-brand-600 transition-colors" data-testid={`footer-company-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.name}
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
                  <Link href={item.href} className="text-white hover:text-brand-600 transition-colors" data-testid={`footer-legal-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm" data-testid="footer-copyright">
            © 2024 OperAxis. All rights reserved.
          </p>
          <p className="text-white text-sm mt-4 md:mt-0" data-testid="footer-locations">
            United States of America • India • United Arab Emirates
          </p>
        </div>
      </div>
    </footer>
  );
}
