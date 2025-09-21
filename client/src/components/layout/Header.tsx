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
    <header className="sticky top-0 z-50 border-b border-line bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-6">
        <Link href="/" className="flex items-center gap-3">
          <svg width="32" height="32" viewBox="0 0 400 400" className="h-8 w-auto">
            <defs>
              <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6"/>
                <stop offset="100%" stopColor="#1d4ed8"/>
              </linearGradient>
            </defs>
            {/* W shape based on your logo design */}
            <path d="M80 120 L120 280 L160 160 L200 280 L240 120 L280 200 L320 120 L360 280" 
                  stroke="url(#blueGradient)" 
                  strokeWidth="24" 
                  fill="none" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"/>
          </svg>
          <span className="font-sora font-bold text-xl text-brand-700">WorkNovas</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {nav.map(i=>(
            <Link key={i.to} href={i.to}>
              <span className={`text-sm ${location === i.to ? "text-ink font-semibold" : "text-ink/70 hover:text-ink"}`}>
                {i.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center">
          <Link href="/contact"><Button variant="secondary">Book Strategy Call</Button></Link>
          <Link href="/career-advisory"><Button className="ml-2">Career Advisory</Button></Link>
        </div>
      </div>
    </header>
  );
}