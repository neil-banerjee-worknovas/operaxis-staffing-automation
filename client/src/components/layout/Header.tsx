import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import clsx from "clsx";
import { ChevronDown, Sparkles } from "lucide-react";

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

  const isActive = (path: string) => location === path;

  return (
    <header className={clsx(
      "sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-300",
      isScrolled
        ? "border-slate-200/60 shadow-sm"
        : "border-transparent"
    )}>
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-20 px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 transition-transform hover:scale-105 duration-300" aria-label="OperAxis Home">
            <img
              src="/operaxis-logo.png"
              alt="OperAxis"
              width="24"
              height="16"
              className="h-auto w-24"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/employers"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group",
                isActive('/employers')
                  ? "text-primary bg-primary/5"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              )}
            >
              For Employers
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300",
                isActive('/employers') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>

            <Link
              href="/candidates"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group",
                isActive('/candidates')
                  ? "text-primary bg-primary/5"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              )}
            >
              For Candidates
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300",
                isActive('/candidates') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>

            <Link
              href="/services"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group",
                isActive('/services')
                  ? "text-primary bg-primary/5"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              )}
            >
              Services
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300",
                isActive('/services') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>

            <Link
              href="/career-catalyst-ai"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group inline-flex items-center gap-1.5",
                isActive('/career-catalyst-ai')
                  ? "text-primary bg-gradient-to-r from-primary/10 to-purple-500/10"
                  : "text-primary hover:bg-gradient-to-r hover:from-primary/5 hover:to-purple-500/5"
              )}
            >
              <Sparkles className="w-3.5 h-3.5" />
              CareerCatalyst AI
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-primary to-purple-500 transition-all duration-300",
                isActive('/career-catalyst-ai') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>

            <Link
              href="/jobs"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group",
                isActive('/jobs')
                  ? "text-primary bg-primary/5"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              )}
            >
              Jobs
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300",
                isActive('/jobs') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>

            <Link
              href="/about"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group",
                isActive('/about')
                  ? "text-primary bg-primary/5"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              )}
            >
              About
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300",
                isActive('/about') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>

            <Link
              href="/contact"
              className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg group",
                isActive('/contact')
                  ? "text-primary bg-primary/5"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              )}
            >
              Contact
              <span className={clsx(
                "absolute bottom-0 left-4 right-4 h-0.5 bg-primary transition-all duration-300",
                isActive('/contact') ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 shadow-sm hover:shadow"
            >
              Book Strategy Call
            </Link>

            <Link
              href="/career-advisory"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-primary/90 rounded-lg hover:from-primary/90 hover:to-primary hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
            >
              <Sparkles className="w-4 h-4" />
              Career Advisory
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200/60 bg-white">
            <nav className="px-4 py-6 flex flex-col gap-1">
              <Link
                href="/employers"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive('/employers')
                    ? "text-primary bg-primary/5"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                )}
              >
                For Employers
              </Link>

              <Link
                href="/candidates"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive('/candidates')
                    ? "text-primary bg-primary/5"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                )}
              >
                For Candidates
              </Link>

              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive('/services')
                    ? "text-primary bg-primary/5"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                )}
              >
                Services
              </Link>

              <Link
                href="/career-catalyst-ai"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 inline-flex items-center gap-2",
                  isActive('/career-catalyst-ai')
                    ? "text-primary bg-gradient-to-r from-primary/10 to-purple-500/10"
                    : "text-primary hover:bg-gradient-to-r hover:from-primary/5 hover:to-purple-500/5"
                )}
              >
                <Sparkles className="w-4 h-4" />
                CareerCatalyst AI
              </Link>

              <Link
                href="/jobs"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive('/jobs')
                    ? "text-primary bg-primary/5"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                )}
              >
                Jobs
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive('/about')
                    ? "text-primary bg-primary/5"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                )}
              >
                About
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={clsx(
                  "px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive('/contact')
                    ? "text-primary bg-primary/5"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                )}
              >
                Contact
              </Link>

              {/* Mobile CTA Buttons */}
              <div className="mt-4 pt-4 border-t border-slate-200/60 flex flex-col gap-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
                >
                  Book Strategy Call
                </Link>

                <Link
                  href="/career-advisory"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-primary/90 rounded-lg hover:from-primary/90 hover:to-primary transition-all duration-200"
                >
                  <Sparkles className="w-4 h-4" />
                  Career Advisory
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
