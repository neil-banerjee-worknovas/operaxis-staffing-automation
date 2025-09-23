import { Link, useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import logoSrc from "@assets/worknovas-logo_1758639732999.png";

/* --- Menu data --- */
const employersMenu = [
  { to: "/employers", label: "Overview" },
  { to: "/services", label: "Services for Employers" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/contact", label: "Book Strategy Call" },
];

const candidatesMenu = [
  { to: "/candidates", label: "Overview" },
  { to: "/jobs", label: "Find Jobs" },
  { to: "/optimizer", label: "AI Career Optimizer" },
  { to: "/career-advisory", label: "Career Advisory" },
];

/* --- Helpers --- */
function useOutsideClose(ref: React.RefObject<HTMLElement>, onClose: () => void) {
  useEffect(() => {
    function handler(e: MouseEvent | TouchEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [ref, onClose]);
}

function DropDown({ label, items, active, onAnyClick }: { 
  label: string; 
  items: Array<{to: string; label: string}>; 
  active: boolean;
  onAnyClick?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  useOutsideClose(boxRef, () => setOpen(false));

  return (
    <div
      ref={boxRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={clsx(
          "inline-flex items-center gap-1 rounded-md px-2 py-1.5",
          "text-slate-700 hover:text-slate-900",
          open && "bg-slate-100",
          active && "font-medium text-slate-900"
        )}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 7l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 mt-2 min-w-[220px] rounded-xl border border-slate-200 bg-white shadow-lg p-1 z-50"
        >
          {items.map((it) => (
            <Link
              key={it.to}
              href={it.to}
              className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              onClick={() => {
                setOpen(false);
                onAnyClick?.();
              }}
              role="menuitem"
            >
              {it.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

type NavItem = 
  | { type: "dropdown"; label: string; items: Array<{to: string; label: string}>; key: string }
  | { type: "link"; to: string; label: string; strong?: boolean };

const nav: NavItem[] = [
  { type: "dropdown", label: "For Employers", items: employersMenu, key: "emp" },
  { type: "dropdown", label: "For Candidates", items: candidatesMenu, key: "cand" },
  { type: "link", to: "/services", label: "Services" },
  { type: "link", to: "/optimizer", label: "AI CareerOptimizer", strong: true },
  { type: "link", to: "/case-studies", label: "Case Studies" },
  { type: "link", to: "/jobs", label: "Jobs" },
  { type: "link", to: "/about", label: "About" },
  { type: "link", to: "/contact", label: "Contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false); // mobile drawer

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      {/* GRID enforces logo-left / nav-center / ctas-right */}
      <div className="mx-auto max-w-7xl px-4 lg:px-6 h-[120px] lg:h-[140px] grid grid-cols-[auto_1fr_auto] items-center">
        {/* LEFT: Logo (aligned & sizable) - 3x bigger */}
        <Link href="/" aria-label="WorkNovas Home" className="flex items-center gap-3 shrink-0 select-none">
          <img
            src={logoSrc}
            alt="WorkNovas"
            className="h-36 md:h-42 lg:h-48 w-auto object-contain"
            draggable="false"
          />
        </Link>

        {/* CENTER: Nav (perfectly centered) */}
        <nav aria-label="Primary" className="justify-self-center hidden lg:flex items-center gap-8">
          {nav.map((item, index) => {
            if (item.type === "dropdown") {
              const isActive = item.items.some((i) => location?.startsWith(i.to));
              return (
                <DropDown
                  key={item.key}
                  label={item.label}
                  items={item.items}
                  active={isActive}
                />
              );
            }
            const isActive = location === item.to || (item.to !== "/" && location?.startsWith(item.to));
            return (
              <Link
                key={item.to}
                href={item.to}
                className={clsx(
                  "text-slate-700 hover:text-slate-900 transition-colors",
                  item.strong && "font-semibold",
                  isActive &&
                    "text-slate-900 after:block after:h-0.5 after:bg-[#1E64FF] after:mt-1 after:rounded"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: CTAs */}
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

          {/* Mobile burger */}
          <button
            className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE drawer with dropdown sections expanded as lists */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 pb-4">
          <nav className="mx-auto max-w-7xl px-4 lg:px-6 flex flex-col gap-1 pt-2" aria-label="Mobile">
            {nav.map((item, index) => {
              if (item.type === "dropdown") {
                return (
                  <div key={item.key}>
                    <div className="px-3 py-2 text-sm font-medium text-slate-900 bg-slate-50 rounded-sm">
                      {item.label}
                    </div>
                    <div className="ml-4 mt-1 space-y-1">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.to}
                          href={subItem.to}
                          className="block px-3 py-1 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-sm transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              const isActive = location === item.to || (item.to !== "/" && location?.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={clsx(
                    "px-3 py-2 text-sm font-medium rounded-sm transition-colors",
                    "text-slate-700 hover:text-slate-900 hover:bg-slate-50",
                    item.strong && "font-semibold text-[#246BFD]",
                    isActive && !item.strong && "text-slate-900 bg-slate-100",
                    isActive && item.strong && "text-[#1E56D1] bg-blue-50"
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2">
              <Link
                href="/contact"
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
