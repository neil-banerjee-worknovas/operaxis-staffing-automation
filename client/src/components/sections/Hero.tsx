export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-[#0D47A1] to-[#0D47A1] text-white py-28">
      <div className="mx-auto max-w-7xl px-6 text-center">

        {/* MAIN BRAND NAME */}
        <h1 
          className="text-5xl md:text-7xl font-extrabold tracking-tight"
          data-testid="hero-headline"
        >
          WorkNovas Technologies
        </h1>

        {/* Tagline (smaller) */}
        <p className="mt-4 text-2xl md:text-3xl font-medium text-white/90">
          Streamlining Technology, Driving Results.
        </p>

        {/* Subtext */}
        <p 
          className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/80"
          data-testid="hero-description"
        >
          Austin-born, globally present. Delivering elite tech talent across 
          <span className="font-semibold"> cloud, data, cybersecurity, AI</span> and more.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex justify-center gap-4">
          <a
            href="/contact"
            className="rounded-full border border-white bg-white px-6 py-3 text-base font-semibold text-[#0D47A1] shadow-sm hover:bg-white/90"
            data-testid="button-strategy-call"
          >
            Book a Strategy Call
          </a>
          <a
            href="/career-advisory"
            className="rounded-full bg-[#0D47A1] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#0D47A1]/90"
            data-testid="button-career-advisory"
          >
            Career Advisory
          </a>
        </div>
      </div>
    </section>
  );
}
