import { Link, useLocation } from "wouter";
import { useState } from "react";
import clsx from "clsx";
import logoSrc from "@assets/worknovas-logo_1758639732999.png";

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
      {/* GRID: auto | 1fr | auto -> guarantees true centering */}
      <div className="mx-auto max-w-7xl px-4 lg:px-6 h-[64px] lg:h-[72px] grid grid-cols-[auto_1fr_auto] items-center">
        
        {/* LEFT: Logo (from /public, no spaces) */}
        <Link href="/" aria-label="WorkNovas Home" className="shrink-0 flex items-center gap-3 select-none">
          <img
            src={logoSrc}
            alt="WorkNovas"
            className="h-12 md:h-14 lg:h-16 w-auto object-contain"
            loading="eager"
            decoding="async"
          />
          {/* Optional wordmark (hide if you only want the icon) */}
          {/* <span className="hidden sm:block text-xl md:text-2xl font-semibold text-[#1155EE]">WorkNovas</span> */}
        </Link>

        {/* CENTER: Nav (stays centered regardless of left/right widths) */}
        <nav aria-label="Primary" className="justify-self-center hidden lg:flex items-center gap-8">
          {nav.map(({ to, label, strong }) => {
            const active = location === to || (to !== "/" && location?.startsWith(to));
            return (
              <Link
                key={to}
                href={to}
                className={clsx(
                  "text-slate-700 hover:text-slate-900 transition-colors",
                  strong && "font-semibold",
                  active &&
                    "text-slate-900 after:block after:h-0.5 after:bg-[#1E64FF] after:mt-1 after:rounded"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: CTAs + mobile toggle */}
        <div className="justify-self-end flex items-center gap-3">
          <Link
            href="/book-call"
            className="hidden sm:inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:border-slate-400"
          >
            Book Strategy Call
          </Link>
          <Link
            href="/career-advisory"
            className="inline-flex items-center rounded-full bg-[#1E64FF] px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
          >
            Career Advisory
          </Link>

          {/* Mobile menu button (lives on the right) */}
          <button
            className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 pb-4">
          <nav className="mx-auto max-w-7xl px-4 lg:px-6 flex flex-col gap-1 pt-2" aria-label="Mobile">
            {nav.map(({ to, label, strong }) => {
              const active = location === to || (to !== "/" && location?.startsWith(to));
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
                >
                  {label}
                </Link>
              );
            })}
            <div className="mt-2 flex flex-col gap-2">
              <Link
                href="/book-call"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900"
                onClick={() => setOpen(false)}
              >
                Book Strategy Call
              </Link>
              <Link
                href="/career-advisory"
                className="inline-flex items-center justify-center rounded-full bg-[#1E64FF] px-4 py-2 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Career Advisory
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
