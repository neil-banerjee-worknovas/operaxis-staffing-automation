import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CreditCard, Shield, Lock } from 'lucide-react';

// Load Stripe
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface Plan {
  id: string;
  title: string;
  amount: number;
  interval?: string;
}

interface CheckoutFormProps {
  plan: Plan;
  successFee: string;
  enrollmentId?: string;
  onSuccess: (paymentIntentId: string) => void;
  onFailure?: (enrollmentId: string, error: any) => void;
}

const CheckoutForm = ({ plan, successFee, enrollmentId, onSuccess, onFailure }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  // Check if we're in test mode
  const isTestMode = import.meta.env.VITE_STRIPE_PUBLIC_KEY?.startsWith('pk_test_');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/career-advisory/success`,
      },
      redirect: 'if_required'
    });

    setIsProcessing(false);

    if (error) {
      let errorTitle = "Payment Failed";
      let errorDescription = error.message || "There was an issue processing your payment. Please try again.";
      
      // Handle specific Stripe test mode errors
      if (error.message?.includes('non-test card') || error.message?.includes('test mode')) {
        errorTitle = "Test Card Required";
        errorDescription = "Please use a test card number. Try: 4242 4242 4242 4242 with any future expiry date and any CVC.";
      } else if (error.message?.includes('declined')) {
        errorTitle = "Card Declined";
        if (isTestMode) {
          errorDescription = "Please use a valid test card. Try: 4242 4242 4242 4242 with any future expiry date and any CVC.";
        } else {
          errorDescription = "Your card was declined. Please check your card details and try again, or use a different payment method.";
        }
      }

      // Update enrollment status for failed payment
      if (enrollmentId && onFailure) {
        onFailure(enrollmentId, error);
      } else {
        toast({
          title: errorTitle,
          description: errorDescription,
          variant: "destructive",
        });
      }
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      onSuccess(paymentIntent.id);
      toast({
        title: "Payment Successful! 🎉",
        description: "Welcome to WorkNovas Career Advisory Program!",
      });
    } else {
      toast({
        title: "Payment Processing",
        description: "Your payment is being processed. You'll receive a confirmation shortly.",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Security Trust Indicators */}
      <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
        <div className="flex items-center space-x-1">
          <Shield className="h-4 w-4 text-green-600" />
          <span>SSL Secured</span>
        </div>
        <div className="flex items-center space-x-1">
          <Lock className="h-4 w-4 text-blue-600" />
          <span>256-bit Encryption</span>
        </div>
        <div className="flex items-center space-x-1">
          <CreditCard className="h-4 w-4 text-purple-600" />
          <span>PCI Compliant</span>
        </div>
      </div>

      {/* Test Mode Helper */}
      {isTestMode && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 dark:text-yellow-400 font-bold text-sm">!</span>
              </div>
            </div>
            <div className="text-sm">
              <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                Test Mode - Use Test Card Numbers
              </p>
              <p className="text-yellow-700 dark:text-yellow-300 mb-2">
                Use these test card numbers to complete your payment:
              </p>
              <div className="space-y-1 text-yellow-700 dark:text-yellow-300">
                <p className="font-mono">• Success: <strong>4242 4242 4242 4242</strong></p>
                <p className="font-mono">• Declined: <strong>4000 0000 0000 0002</strong></p>
                <p className="text-xs">Use any future expiry date and any 3-digit CVC</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Payment Information
          </label>
          <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-4">
            <PaymentElement 
              options={{
                layout: 'tabs',
                fields: {
                  billingDetails: {
                    name: 'auto',
                    email: 'auto',
                  }
                },
              }}
            />
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5 text-blue-600" />
            <div className="text-sm">
              <p className="font-medium text-blue-900 dark:text-blue-100">
                Secure Payment Summary
              </p>
              <p className="text-blue-700 dark:text-blue-300">
                {plan.title} - ${plan.amount} {plan.interval && `per ${plan.interval}`}
              </p>
              <p className="text-blue-600 dark:text-blue-400 text-xs mt-1">
                Success Fee: {successFee}% (only charged after successful job placement)
              </p>
            </div>
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={!stripe || isProcessing}
          size="lg"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-200"
        >
          {isProcessing ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              Processing Payment...
            </>
          ) : (
            <>
              <CreditCard className="h-5 w-5 mr-2" />
              Complete Payment - ${plan.amount}
            </>
          )}
        </Button>

        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          By completing this payment, you agree to our Terms of Service and Privacy Policy.
          Your payment is processed securely through Stripe.
        </p>
      </form>
    </div>
  );
};

interface StripeCheckoutWrapperProps {
  plan: Plan;
  successFee: string;
  onSuccess: (paymentIntentId: string) => void;
}

export default function StripeCheckoutWrapper({ plan, successFee, onSuccess }: StripeCheckoutWrapperProps) {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    // Create PaymentIntent for Career Advisory payment
    fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        amount: plan.amount,
        planId: plan.id,
        successFee: successFee,
        description: `WorkNovas Career Advisory - ${plan.title}`,
        metadata: {
          service: 'career-advisory',
          plan: plan.title,
          successFee: successFee
        }
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          setError(data.message || 'Failed to initialize payment');
          toast({
            title: "Payment Initialization Failed",
            description: "Unable to set up secure payment. Please refresh the page and try again.",
            variant: "destructive",
          });
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Payment initialization error:', error);
        setError('Failed to initialize payment');
        setLoading(false);
        toast({
          title: "Connection Error",
          description: "Unable to connect to payment processor. Please check your internet connection and try again.",
          variant: "destructive",
        });
      });
  }, [plan.amount, plan.id, plan.title, successFee, toast]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
        <p className="text-gray-600 dark:text-gray-400 font-medium">Setting up secure payment...</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">This may take a few seconds</p>
      </div>
    );
  }

  if (error || !clientSecret) {
    return (
      <div className="text-center p-8 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <div className="text-red-600 dark:text-red-400 mb-4">
          <CreditCard className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p className="font-semibold">Payment Setup Failed</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
        <Button 
          variant="secondary" 
          onClick={() => window.location.reload()}
          className="mt-4"
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <Elements 
      key={clientSecret} // Force remount when clientSecret changes
      stripe={stripePromise} 
      options={{ 
        clientSecret,
        appearance: {
          theme: 'stripe',
          variables: {
            colorPrimary: '#2563eb',
          },
        },
      }}
    >
      <CheckoutForm plan={plan} successFee={successFee} onSuccess={onSuccess} />
    </Elements>
  );
}