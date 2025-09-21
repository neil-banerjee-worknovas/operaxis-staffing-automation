import { loadStripe } from '@stripe/stripe-js';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

export const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

export const formatCurrency = (amount: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount / 100);
};

export const calculateSuccessFee = (annualSalary: number): number => {
  return Math.round(annualSalary * 0.15);
};

export const getPaymentPlanDetails = (plan: string) => {
  const plans = {
    single: { 
      amount: 1500, 
      description: "Single payment of $1,500", 
      installments: "Pay once",
      stripeProductId: "price_career_advisory_single"
    },
    two: { 
      amount: 750, 
      description: "2 payments of $750", 
      installments: "50% now, 50% at day 90",
      stripeProductId: "price_career_advisory_two"
    },
    three: { 
      amount: 500, 
      description: "3 payments of $500", 
      installments: "Pay every 60 days",
      stripeProductId: "price_career_advisory_three"
    },
  };

  return plans[plan as keyof typeof plans];
};

export const createPaymentMetadata = (data: any) => {
  return {
    customerEmail: data.email,
    customerName: `${data.firstName} ${data.lastName}`,
    program: data.program || 'career-advisory',
    timestamp: new Date().toISOString(),
  };
};
