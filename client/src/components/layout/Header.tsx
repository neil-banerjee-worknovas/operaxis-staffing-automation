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
          <svg width="32" height="32" viewBox="0 0 100 100" className="h-8 w-auto">
            {/* WorkNovas W logo - three triangular peaks */}
            <path d="M15 75 L25 25 L35 55 L45 25 L55 75 L65 45 L75 25 L85 75" 
                  stroke="#2563eb" 
                  strokeWidth="4" 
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