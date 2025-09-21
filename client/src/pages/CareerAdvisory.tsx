import Button from "../components/ui/button";
import { Link } from "wouter";

export default function CareerAdvisory(){
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold heading">Career Advisory — 180 days to interviews & onboarding</h1>
        <p className="mt-3 text-ink/80">$1,500 program • Installments available (2×$750 or 3×$500)</p>
      </header>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="rounded-xl bg-white p-6 shadow-sm border border-line">
          <h2 className="text-xl font-semibold heading mb-2">Pre-Placement</h2>
          <ul className="list-disc pl-5 space-y-1 text-ink/80">
            <li>Intake form & resume upload</li>
            <li>Resume audit + ATS optimization</li>
            <li>W2 vs 1099 tax simulation report</li>
            <li>Immigration readiness check (OPT/CPT/H-1B)</li>
            <li>Added to live bench; recruiters pitch; interview coordination</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm border border-line">
          <h2 className="text-xl font-semibold heading mb-2">Post-Placement</h2>
          <ul className="list-disc pl-5 space-y-1 text-ink/80">
            <li>Placement confirmed</li>
            <li>Success fee (15%) — manual amount entry & pay/invoice</li>
            <li>Compliance onboarding (NDAs, COIs, background checks)</li>
            <li>Portal access for status tracking</li>
          </ul>
        </div>
      </section>

      <div className="mt-8 flex gap-3">
        <Link href="/career-advisory/checkout"><Button>Start Enrollment</Button></Link>
        <Link href="/contact"><Button variant="ghost">Questions? Contact us</Button></Link>
      </div>
    </main>
  );
}