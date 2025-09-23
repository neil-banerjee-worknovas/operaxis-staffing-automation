import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoPath from "@assets/Updated Worknovas Logo_1758633204441.png";

const nav = [
  { to: "/employers", label: "For Employers" },
  { to: "/candidates", label: "For Candidates" },
  { to: "/services", label: "Services" },
  { to: "/optimizer", label: "AI Career Optimizer", bold: true },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/jobs", label: "Jobs" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.header 
      className="sticky top-0 z-50 backdrop-blur-md bg-white/80 py-3 px-6"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between">

        {/* Logo - Extreme Left */}
        <Link href="/" className="flex-shrink-0" data-testid="link-home">
          <motion.img 
            src={logoPath} 
            alt="WorkNovas Logo" 
            className="h-10 w-auto"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            data-testid="img-logo"
          />
        </Link>

        {/* Navigation - Exact Center (Desktop Only) */}
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
          {nav.map(item => (
            <Link key={item.to} href={item.to} data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <motion.span
                className={`text-sm transition-colors relative ${
                  location === item.to
                    ? "text-wn-text font-semibold"
                    : "text-wn-subtle hover:text-wn-text"
                } ${item.bold ? "font-bold" : ""}`}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.2 }}
              >
                {item.label}
                {location === item.to && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-wn-blue"
                    layoutId="underline"
                    initial={false}
                  />
                )}
              </motion.span>
            </Link>
          ))}
        </nav>

        {/* CTA Buttons - Extreme Right */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" data-testid="link-book-strategy">
            <motion.button
              className="px-5 py-2.5 bg-white text-black border border-gray-300 rounded-lg text-sm font-medium transition-all hover:bg-gray-50 hover:border-gray-400"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-book-strategy"
            >
              Book Strategy Call
            </motion.button>
          </Link>
          <Link href="/career-advisory" data-testid="link-career-advisory">
            <motion.button
              className="px-5 py-2.5 bg-wn-blue text-white rounded-full text-sm font-medium transition-all hover:bg-blue-600"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-career-advisory"
            >
              Career Advisory
            </motion.button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-wn-text hover:text-wn-blue transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          <motion.div
            animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden mt-4 pb-4 border-t border-gray-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col gap-4 mt-4">
              {nav.map(item => (
                <Link 
                  key={item.to} 
                  href={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <motion.span
                    className={`text-sm block py-2 px-4 rounded-lg transition-colors ${
                      location === item.to
                        ? "text-wn-blue bg-wn-blue/10 font-semibold"
                        : "text-wn-text hover:text-wn-blue hover:bg-gray-50"
                    } ${item.bold ? "font-bold" : ""}`}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                  </motion.span>
                </Link>
              ))}
              
              {/* Mobile CTA Buttons */}
              <div className="flex flex-col gap-3 mt-4 px-4">
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-book-strategy">
                  <button
                    className="w-full px-4 py-3 bg-white text-black border border-gray-300 rounded-lg text-sm font-medium transition-all hover:bg-gray-50"
                    data-testid="button-mobile-book-strategy"
                  >
                    Book Strategy Call
                  </button>
                </Link>
                <Link href="/career-advisory" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-career-advisory">
                  <button
                    className="w-full px-4 py-3 bg-wn-blue text-white rounded-full text-sm font-medium transition-all hover:bg-blue-600"
                    data-testid="button-mobile-career-advisory"
                  >
                    Career Advisory
                  </button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
