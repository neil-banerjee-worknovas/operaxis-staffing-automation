import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-[#1E64FF] to-[#004AAD] text-white py-28">
      <div className="mx-auto max-w-7xl px-6 text-center">
        
        {/* Tagline pill */}
        <div className="inline-block mb-6 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
          WorkNovas Technologies
        </div>

        {/* Main headline */}
        <h1 
          className="text-4xl md:text-6xl font-extrabold tracking-tight"
          data-testid="hero-headline"
        >
          Streamlining Technology, <br className="hidden md:block" /> Driving Results.
        </h1>

        {/* Subtext */}
        <p 
          className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/90"
          data-testid="hero-description"
        >
          Austin-born, globally present. Delivering elite tech talent across 
          <span className="font-semibold"> cloud, data, cybersecurity, AI</span> and beyond —  
          with speed, precision, and compliance.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/contact">
            <a className="rounded-full border border-white bg-white px-6 py-3 text-base font-semibold text-[#004AAD] shadow-sm hover:bg-white/90"
               data-testid="button-strategy-call">
              Book a Strategy Call
            </a>
          </Link>
          <Link href="/career-advisory">
            <a className="rounded-full bg-[#1E64FF] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#1155EE]"
               data-testid="button-career-advisory">
              Career Advisory
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}
