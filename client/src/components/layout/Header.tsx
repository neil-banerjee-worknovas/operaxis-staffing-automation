import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import clsx from "clsx";
import logoSrc from "@assets/worknovas-logo_1758639732999.png";

export default function Header() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={clsx(
      "sticky top-0 z-50 bg-white border-b border-slate-200 transition-shadow duration-300",
      isScrolled && "shadow-lg"
    )}>
      <div className="mx-auto max-w-7xl px-4 lg:px-6 h-[80px] grid grid-cols-[auto_1fr_auto] items-center">
        {/* Logo (3x size like Microsoft) */}
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="WorkNovas Technologies Home">
          <img
            src={logoSrc}
            alt="WorkNovas Technologies"
            width="120"
            height="80"
            className="h-[72px] md:h-[80px] w-auto object-contain"
          />
        </Link>

        {/* Nav (centered) */}
        <nav className="justify-self-center hidden lg:flex items-center gap-8 text-[15px] font-medium">
          <Link href="/employers" className="relative text-slate-700 transition-all duration-300 hover:text-[#0D47A1] hover:scale-105 hover:-translate-y-0.5 group">
            <span className="relative z-10">For Employers</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0D47A1] transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/candidates" className="relative text-slate-700 transition-all duration-300 hover:text-[#0D47A1] hover:scale-105 hover:-translate-y-0.5 group">
            <span className="relative z-10">For Candidates</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0D47A1] transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/services" className="relative text-slate-700 transition-all duration-300 hover:text-[#0D47A1] hover:scale-105 hover:-translate-y-0.5 group">
            <span className="relative z-10">Services</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0D47A1] transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/career-catalyst-ai" className="text-[#0D47A1] hover:text-[#0D47A1]/80">
            CareerCatalyst AI
          </Link>
          <Link href="/jobs" className="relative text-slate-700 transition-all duration-300 hover:text-[#0D47A1] hover:scale-105 hover:-translate-y-0.5 group">
            <span className="relative z-10">Jobs</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0D47A1] transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/about" className="relative text-slate-700 transition-all duration-300 hover:text-[#0D47A1] hover:scale-105 hover:-translate-y-0.5 group">
            <span className="relative z-10">About</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0D47A1] transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/contact" className="relative text-slate-700 transition-all duration-300 hover:text-[#0D47A1] hover:scale-105 hover:-translate-y-0.5 group">
            <span className="relative z-10">Contact</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0D47A1] transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* CTAs (right) */}
        <div className="justify-self-end flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:border-slate-400"
          >
            Book Strategy Call
          </Link>
          <Link
            href="/career-advisory"
            className="inline-flex items-center rounded-full bg-[#0D47A1] px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
          >
            Career Advisory
          </Link>
          {/* Mobile toggle */}
          <button
            className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white pb-4">
          <nav className="px-4 py-3 flex flex-col gap-2 text-slate-700">
            <Link href="/employers" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-slate-600 hover:text-[#0D47A1] hover:bg-blue-50 transition-all duration-300">
              For Employers
            </Link>
            <Link href="/candidates" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-slate-600 hover:text-[#0D47A1] hover:bg-blue-50 transition-all duration-300">
              For Candidates
            </Link>
            <Link href="/services" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-slate-600 hover:text-[#0D47A1] hover:bg-blue-50 transition-all duration-300">
              Services
            </Link>
            <Link href="/career-catalyst-ai" onClick={() => setMobileOpen(false)} className="text-[#0D47A1] py-2 px-3">
              CareerCatalyst AI
            </Link>
            <Link href="/jobs" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-slate-600 hover:text-[#0D47A1] hover:bg-blue-50 transition-all duration-300">
              Jobs
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-slate-600 hover:text-[#0D47A1] hover:bg-blue-50 transition-all duration-300">
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-slate-600 hover:text-[#0D47A1] hover:bg-blue-50 transition-all duration-300">
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
