import { Link, useLocation } from "wouter";
import Button from "../ui/button";

const nav = [
  {to:"/employers", label:"For Employers"},
  {to:"/candidates", label:"For Candidates"},
  {to:"/services", label:"Services"},
  {to:"/case-studies", label:"Case Studies"},
  {to:"/jobs", label:"Jobs"},
  {to:"/about", label:"About"},
  {to:"/contact", label:"Contact"},
];

export default function Header(){
  const [location] = useLocation();
  
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        {/* Logo - Extreme Left */}
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="WorkNovas" className="h-8 w-8"/>
          <span className="font-semibold text-ink">WorkNovas</span>
        </Link>

        {/* Navigation - Center */}
        <nav className="hidden md:flex items-center gap-5">
          {nav.map(i=>(
            <Link key={i.to} href={i.to}>
              <span className={`text-sm ${location === i.to ? "text-ink font-semibold" : "text-ink/70 hover:text-ink"}`}>
                {i.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Buttons - Extreme Right */}
        <div className="flex items-center gap-2">
          <Link href="/contact"><Button variant="secondary">Book Strategy Call</Button></Link>
          <Link href="/career-advisory"><Button variant="primary">Career Advisory</Button></Link>
        </div>
      </div>
    </header>
  );
}