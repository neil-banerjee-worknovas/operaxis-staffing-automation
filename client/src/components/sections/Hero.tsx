import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-700 via-brand-700 to-brand-600 text-white">
      <div className="mx-auto max-w-7xl px-4 py-24">
        <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs">
          WorkNovas Technologies
        </p>
        <h1 
          className="mt-4 text-4xl md:text-6xl font-bold text-white"
          data-testid="hero-headline"
        >
          Streamlining technology, driving results.
        </h1>
        <p 
          className="mt-4 max-w-2xl text-white"
          data-testid="hero-description"
        >
          Austin-born, globally present. Delivering elite tech talent across cloud, data, cyber, AI, and more.
        </p>
        <div className="mt-8 flex gap-3">
          <Button 
            variant="secondary"
            data-testid="button-strategy-call"
          >
            Book a Strategy Call
          </Button>
          <Link href="/career-advisory">
            <Button data-testid="button-career-advisory">
              Career Advisory
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
