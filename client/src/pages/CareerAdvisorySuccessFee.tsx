import { useState } from "react";
import { motion } from "framer-motion";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Star, Calculator, DollarSign, FileText, CreditCard, Mail } from "lucide-react";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  company: z.string().min(2, "Company name is required"),
  jobTitle: z.string().min(2, "Job title is required"),
  annualSalary: z.number().min(30000, "Annual salary must be at least $30,000"),
  startDate: z.string().min(1, "Start date is required"),
  notes: z.string().optional(),
  paymentMethod: z.enum(["stripe", "invoice"], {
    required_error: "Please select a payment method",
  }),
});

type FormData = z.infer<typeof formSchema>;

interface PaymentFormProps {
  clientSecret: string;
  formData: FormData;
  successFeeAmount: number;
}

const PaymentForm = ({ clientSecret, formData, successFeeAmount }: PaymentFormProps) => {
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
        return_url: `${window.location.origin}/career-advisory/success-fee-complete`,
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
        description: "Success fee payment has been processed successfully.",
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
        {isProcessing ? "Processing..." : `Pay Success Fee ($${successFeeAmount.toLocaleString()})`}
      </Button>
    </form>
  );
};

export default function CareerAdvisorySuccessFee() {
  const [clientSecret, setClientSecret] = useState("");
  const [successFeeAmount, setSuccessFeeAmount] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      jobTitle: "",
      annualSalary: 0,
      startDate: "",
      notes: "",
      paymentMethod: undefined,
    },
  });

  const annualSalary = form.watch("annualSalary");
  const paymentMethod = form.watch("paymentMethod");

  const calculateSuccessFee = (salary: number) => {
    return Math.round(salary * 0.15);
  };

  const onSubmit = async (data: FormData) => {
    const feeAmount = calculateSuccessFee(data.annualSalary);
    setSuccessFeeAmount(feeAmount);

    if (data.paymentMethod === "invoice") {
      try {
        await apiRequest("POST", "/api/success-fee-invoice", {
          ...data,
          successFeeAmount: feeAmount,
        });

        toast({
          title: "Invoice Request Sent",
          description: "We'll send you an invoice within 1-2 business days.",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to process invoice request. Please try again.",
          variant: "destructive",
        });
      }
      return;
    }

    try {
      const response = await apiRequest("POST", "/api/create-payment-intent", {
        amount: feeAmount,
        currency: "usd",
        metadata: {
          type: "success-fee",
          customerEmail: data.email,
          customerName: `${data.firstName} ${data.lastName}`,
          company: data.company,
          jobTitle: data.jobTitle,
          annualSalary: data.annualSalary,
        },
      });

      const { clientSecret } = await response.json();
      setClientSecret(clientSecret);
      setShowPayment(true);

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (showPayment && clientSecret) {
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
                  Success Fee Payment
                </Badge>
                <h1 className="font-sora font-bold text-3xl text-navy mb-4">
                  Complete Success Fee Payment
                </h1>
                <p className="text-muted-foreground">
                  ${successFeeAmount.toLocaleString()} (15% of ${formData.annualSalary.toLocaleString()} annual salary)
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Secure Payment</CardTitle>
                  <CardDescription>
                    Complete your success fee payment securely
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
                    <PaymentForm clientSecret={clientSecret} formData={formData} successFeeAmount={successFeeAmount} />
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
              <Badge className="bg-amber/20 text-amber mb-4" data-testid="success-fee-badge">
                <Star className="w-4 h-4 mr-2" />
                Career Advisory Success Fee
              </Badge>
              <h1 className="font-sora font-bold text-4xl text-navy mb-4" data-testid="success-fee-title">
                Congratulations on Your New Role!
              </h1>
              <p className="text-xl text-muted-foreground">
                Please complete your success fee payment (15% of your first-year salary)
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Payment Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Job Placement Details</CardTitle>
                    <CardDescription>
                      Provide details about your new position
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

                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Company Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Acme Corporation" {...field} data-testid="input-company" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="jobTitle"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Job Title</FormLabel>
                                <FormControl>
                                  <Input placeholder="Senior Software Engineer" {...field} data-testid="input-job-title" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="annualSalary"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Annual Salary</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input 
                                      type="number" 
                                      placeholder="120000" 
                                      className="pl-10"
                                      {...field}
                                      onChange={(e) => field.onChange(Number(e.target.value))}
                                      data-testid="input-salary"
                                    />
                                  </div>
                                </FormControl>
                                <FormDescription>
                                  Your total annual compensation package
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="startDate"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Start Date</FormLabel>
                                <FormControl>
                                  <Input type="date" {...field} data-testid="input-start-date" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="notes"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Additional Notes (Optional)</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Any additional information about your new role..."
                                  {...field} 
                                  data-testid="textarea-notes"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Separator />

                        <FormField
                          control={form.control}
                          name="paymentMethod"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Payment Method</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-payment-method">
                                    <SelectValue placeholder="Select payment method" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="stripe">
                                    <div className="flex items-center gap-2">
                                      <CreditCard className="w-4 h-4" />
                                      Pay with Credit Card
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="invoice">
                                    <div className="flex items-center gap-2">
                                      <Mail className="w-4 h-4" />
                                      Request Invoice
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              <FormDescription>
                                {field.value === "invoice" 
                                  ? "We'll send you an invoice within 1-2 business days"
                                  : "Pay immediately with your credit or debit card"
                                }
                              </FormDescription>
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
                          {form.formState.isSubmitting ? "Processing..." : 
                            paymentMethod === "invoice" ? "Request Invoice" : "Proceed to Payment"
                          }
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>

              {/* Fee Calculator Sidebar */}
              <div>
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-primary" />
                      Success Fee Calculator
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Fee Structure</h4>
                      <p className="text-sm text-muted-foreground">
                        Our success fee is 15% of your first-year annual salary, charged only after successful placement.
                      </p>
                    </div>
                    
                    {annualSalary > 0 && (
                      <div className="border-t pt-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Annual Salary:</span>
                            <span className="font-semibold">${annualSalary.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Success Fee (15%):</span>
                            <span className="font-bold text-primary">${calculateSuccessFee(annualSalary).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Why Pay a Success Fee?</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Performance-based pricing model</li>
                        <li>• Only pay when you succeed</li>
                        <li>• Continued career support</li>
                        <li>• Industry-standard practice</li>
                      </ul>
                    </div>

                    <div className="border-t pt-4 text-xs text-muted-foreground">
                      <p>This fee is separate from the Career Advisory Program fee and is only applicable after job placement.</p>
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
