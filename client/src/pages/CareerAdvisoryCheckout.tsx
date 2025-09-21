import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Star, Shield, CheckCircle } from "lucide-react";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  linkedinUrl: z.string().url("Please enter a valid LinkedIn URL").optional().or(z.literal("")),
  workStatus: z.enum(["employed", "unemployed", "student", "freelance"], {
    required_error: "Please select your work status",
  }),
  targetRoles: z.string().min(10, "Please describe your target roles (minimum 10 characters)"),
  experience: z.enum(["entry", "mid", "senior", "lead"], {
    required_error: "Please select your experience level",
  }),
  paymentPlan: z.enum(["single", "two", "three"], {
    required_error: "Please select a payment plan",
  }),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
});

type FormData = z.infer<typeof formSchema>;

interface CheckoutFormProps {
  clientSecret: string;
  formData: FormData;
}

const CheckoutForm = ({ clientSecret, formData }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/career-advisory/success`,
        receipt_email: formData.email,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Welcome to the Career Advisory Program!",
      });
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-muted/50 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Payment Information</h3>
        <PaymentElement />
      </div>
      
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing} 
        className="w-full bg-primary text-primary-foreground"
        data-testid="button-complete-payment"
      >
        {isProcessing ? "Processing..." : `Complete Payment`}
      </Button>
    </form>
  );
};

export default function CareerAdvisoryCheckout() {
  const [clientSecret, setClientSecret] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      linkedinUrl: "",
      workStatus: undefined,
      targetRoles: "",
      experience: undefined,
      paymentPlan: undefined,
      termsAccepted: false,
    },
  });

  const paymentPlan = form.watch("paymentPlan");

  const paymentPlans = {
    single: { amount: 1500, description: "Single payment of $1,500", installments: "Pay once" },
    two: { amount: 750, description: "2 payments of $750", installments: "50% now, 50% at day 90" },
    three: { amount: 500, description: "3 payments of $500", installments: "Pay every 60 days" },
  };

  const onSubmit = async (data: FormData) => {
    try {
      const plan = paymentPlans[data.paymentPlan];
      const response = await apiRequest("POST", "/api/create-payment-intent", {
        amount: plan.amount,
        currency: "usd",
        metadata: {
          program: "career-advisory",
          paymentPlan: data.paymentPlan,
          customerEmail: data.email,
          customerName: `${data.firstName} ${data.lastName}`,
        },
      });

      const { clientSecret } = await response.json();
      setClientSecret(clientSecret);
      setSelectedPlan(data.paymentPlan);

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (clientSecret && selectedPlan) {
    const formData = form.getValues();
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen bg-background"
      >
        <Header />
        
        <main className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <Badge className="bg-amber/20 text-amber mb-4">
                  <Star className="w-4 h-4 mr-2" />
                  Career Advisory Program
                </Badge>
                <h1 className="font-sora font-bold text-3xl text-navy mb-4">
                  Complete Your Enrollment
                </h1>
                <p className="text-muted-foreground">
                  {paymentPlans[selectedPlan as keyof typeof paymentPlans].description}
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Secure Payment</CardTitle>
                  <CardDescription>
                    Your payment information is encrypted and secure
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Elements 
                    stripe={stripePromise} 
                    options={{ 
                      clientSecret,
                      appearance: {
                        theme: 'stripe',
                        variables: {
                          colorPrimary: '#0B1F3A',
                          colorBackground: '#ffffff',
                          colorText: '#30313d',
                        }
                      }
                    }}
                  >
                    <CheckoutForm clientSecret={clientSecret} formData={formData} />
                  </Elements>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        <Footer />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-background"
    >
      <Header />
      
      <main className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="bg-amber/20 text-amber mb-4" data-testid="program-badge">
                <Star className="w-4 h-4 mr-2" />
                Career Advisory Program
              </Badge>
              <h1 className="font-sora font-bold text-4xl text-navy mb-4" data-testid="checkout-title">
                Enroll in Career Advisory Program
              </h1>
              <p className="text-xl text-muted-foreground">
                Complete your registration to begin your 180-day career transformation journey
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Registration Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Registration Details</CardTitle>
                    <CardDescription>
                      Tell us about yourself and your career goals
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>First Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="John" {...field} data-testid="input-first-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Last Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Doe" {...field} data-testid="input-last-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="john@example.com" {...field} data-testid="input-email" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone</FormLabel>
                                <FormControl>
                                  <Input placeholder="+1 (555) 123-4567" {...field} data-testid="input-phone" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="linkedinUrl"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>LinkedIn Profile (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="https://linkedin.com/in/your-profile" {...field} data-testid="input-linkedin" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="workStatus"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Work Status</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-work-status">
                                      <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="employed">Currently Employed</SelectItem>
                                    <SelectItem value="unemployed">Seeking Employment</SelectItem>
                                    <SelectItem value="student">Student/Recent Graduate</SelectItem>
                                    <SelectItem value="freelance">Freelancing</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="experience"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Experience Level</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-experience">
                                      <SelectValue placeholder="Select level" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                                    <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                                    <SelectItem value="senior">Senior Level (6-10 years)</SelectItem>
                                    <SelectItem value="lead">Lead/Principal (10+ years)</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="targetRoles"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Target Roles & Career Goals</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Describe the roles you're targeting and your career objectives..."
                                  className="min-h-[100px]"
                                  {...field} 
                                  data-testid="textarea-target-roles"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="paymentPlan"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Payment Plan</FormLabel>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {Object.entries(paymentPlans).map(([key, plan]) => (
                                  <div
                                    key={key}
                                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                                      field.value === key ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                                    }`}
                                    onClick={() => field.onChange(key)}
                                    data-testid={`payment-plan-${key}`}
                                  >
                                    <div className="text-center">
                                      <div className="font-semibold text-lg">${plan.amount}</div>
                                      <div className="text-sm text-muted-foreground">{plan.installments}</div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="termsAccepted"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                  data-testid="checkbox-terms"
                                />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>
                                  I accept the{" "}
                                  <a href="/legal/terms" className="text-primary hover:underline">
                                    Terms and Conditions
                                  </a>{" "}
                                  and{" "}
                                  <a href="/legal/privacy" className="text-primary hover:underline">
                                    Privacy Policy
                                  </a>
                                </FormLabel>
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button 
                          type="submit" 
                          className="w-full bg-primary text-primary-foreground"
                          disabled={form.formState.isSubmitting}
                          data-testid="button-proceed-payment"
                        >
                          {form.formState.isSubmitting ? "Processing..." : "Proceed to Payment"}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>

              {/* Summary Sidebar */}
              <div>
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      Program Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Career Advisory Program</h4>
                      <p className="text-sm text-muted-foreground">180-day comprehensive career acceleration</p>
                    </div>
                    
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">What's Included:</h4>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          Resume optimization & ATS formatting
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          Interview preparation & coaching
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          Immigration & visa support
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          Job placement assistance
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          Ongoing mentorship
                        </li>
                      </ul>
                    </div>

                    {paymentPlan && (
                      <div className="border-t pt-4">
                        <h4 className="font-semibold mb-2">Selected Plan:</h4>
                        <div className="bg-primary/5 p-3 rounded-lg">
                          <div className="font-semibold">${paymentPlans[paymentPlan].amount}</div>
                          <div className="text-sm text-muted-foreground">
                            {paymentPlans[paymentPlan].installments}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="border-t pt-4 text-xs text-muted-foreground">
                      <p>* Success fee of 15% of first-year salary applies separately after job placement</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
