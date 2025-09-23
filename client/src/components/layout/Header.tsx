import { Link, useLocation } from "wouter";
import { useState } from "react";
import clsx from "clsx";
import logoSrc from "@assets/worknovas-logo_1758639732999.png";

const nav = [
  { 
    to: "/employers", 
    label: "For business",
    dropdown: [
      { to: "/employers", label: "For Employers" },
      { to: "/services", label: "Services" },
      { to: "/case-studies", label: "Case Studies" }
    ]
  },
  { 
    to: "/candidates", 
    label: "For candidates",
    dropdown: [
      { to: "/candidates", label: "For Candidates" },
      { to: "/jobs", label: "Browse Jobs" },
      { to: "/optimizer", label: "AI Career Optimizer" }
    ]
  },
  { to: "/optimizer", label: "AI Career OS", strong: true },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleKeyDown = (event: React.KeyboardEvent, itemLabel: string, hasDropdown: boolean) => {
    if (!hasDropdown) return;
    
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveDropdown(activeDropdown === itemLabel ? null : itemLabel);
    } else if (event.key === 'Escape') {
      setActiveDropdown(null);
    }
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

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
        <nav aria-label="Primary" className="justify-self-center hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const active = location === item.to || (item.to !== "/" && location?.startsWith(item.to));
            const hasDropdown = item.dropdown && item.dropdown.length > 0;
            
            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
              >
                {hasDropdown ? (
                  <button
                    role="button"
                    aria-expanded={activeDropdown === item.label}
                    aria-controls={`dropdown-${item.label}`}
                    aria-haspopup="true"
                    className={clsx(
                      "flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-sm",
                      "text-slate-600 hover:text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#246BFD]",
                      item.strong && "font-semibold text-[#246BFD] hover:text-[#1E56D1]",
                      active && !item.strong && "text-slate-900 bg-slate-100",
                      active && item.strong && "text-[#1E56D1] bg-blue-50"
                    )}
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                    onKeyDown={(e) => handleKeyDown(e, item.label, hasDropdown)}
                    onBlur={(e) => {
                      // Close dropdown if focus moves outside the dropdown container
                      setTimeout(() => {
                        if (!e.currentTarget.parentElement?.contains(document.activeElement)) {
                          closeDropdown();
                        }
                      }, 100);
                    }}
                  >
                    {item.label}
                    <svg 
                      className={clsx(
                        "w-4 h-4 transition-transform duration-200",
                        activeDropdown === item.label && "rotate-180"
                      )} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.to}
                    className={clsx(
                      "flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-sm",
                      "text-slate-600 hover:text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#246BFD]",
                      item.strong && "font-semibold text-[#246BFD] hover:text-[#1E56D1]",
                      active && !item.strong && "text-slate-900 bg-slate-100",
                      active && item.strong && "text-[#1E56D1] bg-blue-50"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
                
                {/* Dropdown Menu */}
                {hasDropdown && activeDropdown === item.label && (
                  <div 
                    id={`dropdown-${item.label}`}
                    role="menu"
                    className={clsx(
                      "absolute top-full left-0 mt-1 w-56 bg-white border border-slate-200 rounded-md shadow-lg py-2 z-50",
                      "animate-in fade-in-0 slide-in-from-top-1 duration-200"
                    )}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        closeDropdown();
                      }
                    }}
                  >
                    {item.dropdown!.map((dropdownItem, index) => (
                      <Link
                        key={dropdownItem.to}
                        href={dropdownItem.to}
                        role="menuitem"
                        tabIndex={0}
                        className="block px-4 py-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#246BFD]"
                        onClick={() => setActiveDropdown(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                            nextElement?.focus();
                          } else if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            const prevElement = e.currentTarget.previousElementSibling as HTMLElement;
                            prevElement?.focus();
                          } else if (e.key === 'Escape') {
                            closeDropdown();
                          }
                        }}
                      >
                        {dropdownItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* RIGHT: CTAs + mobile toggle */}
        <div className="justify-self-end flex items-center gap-3">
          {/* Search Icon */}
          <button
            className="hidden md:inline-flex items-center justify-center w-8 h-8 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Search"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            Book Strategy Call
          </Link>
          <Link
            href="/career-advisory"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-[#246BFD] hover:bg-[#1E56D1] transition-colors rounded-sm"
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
            {nav.map((item) => {
              const active = location === item.to || (item.to !== "/" && location?.startsWith(item.to));
              return (
                <div key={item.to}>
                  <Link
                    href={item.to}
                    className={clsx(
                      "block px-3 py-2 text-sm font-medium rounded-sm transition-colors",
                      "text-slate-700 hover:text-slate-900 hover:bg-slate-50",
                      item.strong && "font-semibold text-[#246BFD]",
                      active && !item.strong && "text-slate-900 bg-slate-100",
                      active && item.strong && "text-[#1E56D1] bg-blue-50"
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {/* Mobile Dropdown Items */}
                  {item.dropdown && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.to}
                          href={dropdownItem.to}
                          className="block px-3 py-1 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-sm transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
                onClick={() => setOpen(false)}
              >
                Book Strategy Call
              </Link>
              <Link
                href="/career-advisory"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#246BFD] hover:bg-[#1E56D1] transition-colors rounded-sm"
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
