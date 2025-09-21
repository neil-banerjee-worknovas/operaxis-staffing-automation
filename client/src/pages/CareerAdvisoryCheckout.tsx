import { useState } from "react";
import Button from "../components/ui/button";

export default function Checkout(){
  const [plan, setPlan] = useState<"full"|"2x"|"3x">("full");
  const links = {
    full:  "STRIPE_LINK_1x1500",
    "2x":  "STRIPE_LINK_2x750",
    "3x":  "STRIPE_LINK_3x500"
  };
  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold heading mb-4">Career Advisory Registration</h1>
      <label className="block text-sm font-medium mb-2">Choose a payment plan</label>
      <div className="grid gap-3">
        <label className={`rounded-lg border p-4 cursor-pointer ${plan==="full"?"border-brand-600":"border-black/10"}`}>
          <input type="radio" name="plan" className="mr-2" checked={plan==="full"} onChange={()=>setPlan("full")}/> 1× $1,500 (full)
        </label>
        <label className={`rounded-lg border p-4 cursor-pointer ${plan==="2x"?"border-brand-600":"border-black/10"}`}>
          <input type="radio" name="plan" className="mr-2" checked={plan==="2x"} onChange={()=>setPlan("2x")}/> 2× $750
        </label>
        <label className={`rounded-lg border p-4 cursor-pointer ${plan==="3x"?"border-brand-600":"border-black/10"}`}>
          <input type="radio" name="plan" className="mr-2" checked={plan==="3x"} onChange={()=>setPlan("3x")}/> 3× $500
        </label>
      </div>
      <a href={links[plan]} className="mt-6 inline-block"><Button variant="primary">Pay via Stripe</Button></a>
    </main>
  );
}