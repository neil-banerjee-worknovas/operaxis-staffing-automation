import { Link, useLocation } from "wouter";
import { useState } from "react";
import clsx from "clsx";
import logoSrc from "@assets/Updated Worknovas Logo_1758633204441.png";

const nav = [
  { to: "/employers", label: "For Employers" },
  { to: "/candidates", label: "For Candidates" },
  { to: "/services", label: "Services" },
  { to: "/optimizer", label: "AI Career Optimizer", strong: true },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/jobs", label: "Jobs" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex items-center justify-between py-3">
          {/* LEFT: Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="WorkNovas Home" data-testid="link-home">
            <img
              src={logoSrc}
              alt="WorkNovas"
              className="h-12 md:h-14 lg:h-16 w-auto object-contain"
              draggable="false"
              data-testid="img-logo"
            />
          </Link>

          {/* CENTER: Nav */}
          <nav
            className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-8"
            aria-label="Primary"
          >
            {nav.map(({ to, label, strong }) => {
              const active =
                location === to ||
                (to !== "/" && location?.startsWith(to));
              return (
                <Link
                  key={to}
                  href={to}
                  className={clsx(
                    "text-slate-700 hover:text-slate-900 transition-colors",
                    strong && "font-semibold",
                    active &&
                      "text-slate-900 after:block after:h-0.5 after:bg-[#246BFD] after:mt-1 after:rounded"
                  )}
                  data-testid={`link-${label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: CTAs */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:border-slate-400"
              data-testid="link-book-strategy"
            >
              Book Strategy Call
            </Link>
            <Link
              href="/career-advisory"
              className="inline-flex items-center rounded-full bg-[#246BFD] px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
              data-testid="link-career-advisory"
            >
              Career Advisory
            </Link>

            {/* Mobile menu button */}
            <button
              className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
              data-testid="button-mobile-menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="lg:hidden border-t border-slate-200 pb-4">
            <nav className="flex flex-col gap-1 pt-2" aria-label="Mobile">
              {nav.map(({ to, label, strong }) => {
                const active =
                  location === to || (to !== "/" && location?.startsWith(to));
                return (
                  <Link
                    key={to}
                    href={to}
                    className={clsx(
                      "px-2 py-2 rounded-md text-slate-700 hover:bg-slate-100",
                      strong && "font-semibold",
                      active && "bg-slate-100 text-slate-900"
                    )}
                    onClick={() => setOpen(false)}
                    data-testid={`link-mobile-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {label}
                  </Link>
                );
              })}
              <div className="mt-2 flex gap-2">
                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900"
                  onClick={() => setOpen(false)}
                  data-testid="link-mobile-book-strategy"
                >
                  Book Strategy Call
                </Link>
                <Link
                  href="/career-advisory"
                  className="flex-1 inline-flex items-center justify-center rounded-full bg-[#246BFD] px-4 py-2 text-sm font-semibold text-white"
                  onClick={() => setOpen(false)}
                  data-testid="link-mobile-career-advisory"
                >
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
