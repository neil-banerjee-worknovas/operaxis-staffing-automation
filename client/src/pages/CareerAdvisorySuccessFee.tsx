import Button from "../components/ui/button";
import { useState } from "react";

export default function SuccessFee(){
  const [amount, setAmount] = useState("");
  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold heading mb-2">Success Fee (Post-Placement)</h1>
      <p className="text-ink/80 mb-6">Enter the agreed success fee amount (typically 15%). This is due only after placement is confirmed.</p>
      <div className="space-y-4">
        <label className="block text-sm font-medium">Fee Amount ($)</label>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-600"
        />
        <Button variant="primary" disabled={!amount}>
          Process Payment
        </Button>
        <p className="text-xs text-ink/60">
          Secure payment processing via Stripe. Payment is only collected after successful job placement confirmation.
        </p>
      </div>
    </main>
  );
}