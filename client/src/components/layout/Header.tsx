import { Link, useLocation } from "wouter";
import { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import logoSrc from "@assets/worknovas-logo_1758639732999.png";

const employersMenu = [
  { to: "/employers", label: "Overview" },
  { to: "/services", label: "Employer Services" },
  { to: "/case-studies", label: "Case Studies" },
];

const candidatesMenu = [
  { to: "/candidates", label: "Overview" },
  { to: "/jobs", label: "Find Jobs" },
  { to: "/optimizer", label: "AI Career Optimizer" },
  { to: "/career-advisory", label: "Career Advisory" },
];

function useOutsideClick(ref: React.RefObject<HTMLDivElement>, onClose: () => void) {
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onClose]);
}

function Dropdown({ label, items, activePath }: {
  label: string;
  items: Array<{ to: string; label: string }>;
  activePath: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClick(ref, () => setOpen(false));

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={clsx(
          "inline-flex items-center gap-1 px-2 py-1.5 text-slate-700 hover:text-slate-900",
          activePath && "font-semibold text-slate-900"
        )}
      >
        {label}
        <svg width="14" height="14" viewBox="0 0 20 20">
          <path d="M5 7l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 mt-2 min-w-[200px] rounded-lg border border-slate-200 bg-white shadow-lg p-1 z-50">
          {items.map((item) => (
            <Link
              key={item.to}
              href={item.to}
              className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 lg:px-6 h-[80px] grid grid-cols-[auto_1fr_auto] items-center">
        {/* Logo (3x size like Microsoft) */}
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="WorkNovas Home">
          <img
            src={logoSrc}
            alt="WorkNovas"
            className="h-[72px] md:h-[80px] w-auto object-contain"
          />
        </Link>

        {/* Nav (centered) */}
        <nav className="justify-self-center hidden lg:flex items-center gap-8 text-[15px] font-medium">
          <Dropdown label="For Employers" items={employersMenu} activePath={location?.startsWith("/employers") || false} />
          <Dropdown label="For Candidates" items={candidatesMenu} activePath={location?.startsWith("/candidates") || false} />
          <Link href="/optimizer" className="hover:text-slate-900">
            AI Career Optimizer
          </Link>
          <Link href="/about" className="hover:text-slate-900">
            About
          </Link>
          <Link href="/contact" className="hover:text-slate-900">
            Contact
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
            className="inline-flex items-center rounded-full bg-[#1E64FF] px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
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
            <span className="font-semibold">For Employers</span>
            {employersMenu.map((item) => (
              <Link key={item.to} href={item.to} onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
            <span className="font-semibold mt-2">For Candidates</span>
            {candidatesMenu.map((item) => (
              <Link key={item.to} href={item.to} onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/optimizer" onClick={() => setMobileOpen(false)}>
              AI Career Optimizer
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
