import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProgressTracker from "@/components/ui/progress-tracker";
import PlanCard from "@/components/ui/plan-card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Upload, CheckCircle, ArrowRight, ArrowLeft, Star } from "lucide-react";

// Load Stripe with proper error handling
const getStripePromise = () => {
  const key = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
  if (!key) {
    console.error('Missing VITE_STRIPE_PUBLIC_KEY environment variable');
    return null;
  }
  return loadStripe(key);
};

const stripePromise = getStripePromise();

interface Plan {
  id: string;
  title: string;
  price: string;
  amount: number;
  description: string;
  features: string[];
  popular?: boolean;
}

const plans: Plan[] = [
  {
    id: "full",
    title: "Full Payment",
    price: "$1,500",
    amount: 1500,
    description: "One-time payment",
    features: [
      "Complete 180-day program",
      "Resume optimization",
      "Interview coaching",
      "Job placement support",
      "Immigration assistance"
    ]
  },
  {
    id: "2x",
    title: "2 Installments",
    price: "2 × $750",
    amount: 750,
    description: "Split into 2 payments",
    features: [
      "Same complete program",
      "Pay 50% upfront",
      "Remaining 50% in 30 days",
      "No additional fees",
      "Full access from day 1"
    ],
    popular: true
  }
];

// Form schema for resume upload
const resumeUploadSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"), 
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  currentTitle: z.string().min(1, "Current job title is required"),
  experience: z.string().min(1, "Experience level is required"),
  targetRole: z.string().min(1, "Target role is required"),
  targetSalary: z.string().optional(),
  workAuthorization: z.string().min(1, "Work authorization status is required"),
  preferredLocation: z.string().optional(),
  additionalInfo: z.string().optional(),
});

type ResumeUploadFormData = z.infer<typeof resumeUploadSchema>;

const experienceLevels = [
  { value: "entry", label: "Entry Level (0-2 years)" },
  { value: "mid", label: "Mid Level (3-5 years)" },
  { value: "senior", label: "Senior Level (6-10 years)" },
  { value: "lead", label: "Lead/Principal (10+ years)" },
  { value: "executive", label: "Executive/Director" },
];

const workAuthorizationOptions = [
  { value: "us_citizen", label: "US Citizen" },
  { value: "permanent_resident", label: "Permanent Resident (Green Card)" },
  { value: "h1b", label: "H-1B Visa" },
  { value: "opt", label: "OPT (F-1 Student)" },
  { value: "ead", label: "Employment Authorization Document" },
  { value: "other", label: "Other (specify in additional info)" },
  { value: "require_sponsorship", label: "Will require work sponsorship" },
];

const CheckoutForm = ({ plan, onSuccess }: { plan: Plan; onSuccess: (paymentIntentId: string) => void }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) return;
    
    setProcessing(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      confirmParams: {
        return_url: window.location.href
      }
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
      setProcessing(false);
    } else if (paymentIntent?.status === "succeeded") {
      onSuccess(paymentIntent.id);
    } else {
      toast({
        title: "Payment Processing",
        description: "Payment is being processed. Please wait...",
        variant: "default",
      });
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || processing} 
        className="w-full" 
        size="lg"
      >
        {processing ? "Processing..." : `Pay ${plan.price}`}
      </Button>
    </form>
  );
};

const StripeCheckoutWrapper = ({ plan, successFee, onSuccess }: { plan: Plan; successFee: string; onSuccess: (paymentIntentId: string) => void }) => {
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!stripePromise) {
      setError("Payment system not configured. Please contact support.");
      return;
    }

    apiRequest("POST", "/api/create-payment-intent", { 
      planId: plan.id,
      successFee 
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          throw new Error("Invalid payment response");
        }
      })
      .catch((error) => {
        console.error("Error creating payment intent:", error);
        setError("Unable to initialize payment. Please try again.");
        toast({
          title: "Payment Error",
          description: "Unable to initialize payment system. Please try again.",
          variant: "destructive",
        });
      });
  }, [plan.id, successFee, toast]);

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error}</p>
        <Button 
          variant="secondary" 
          onClick={() => window.location.reload()}
        >
          Try Again
        </Button>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        <span className="ml-2 text-muted-foreground">Initializing payment...</span>
      </div>
    );
  }

  if (!stripePromise) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Payment system not available. Please contact support.</p>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm plan={plan} onSuccess={onSuccess} />
    </Elements>
  );
};

export default function CareerAdvisoryCheckout() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [enrollmentId, setEnrollmentId] = useState<string | null>(null);
  const [successFee, setSuccessFee] = useState("15");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Form setup with validation
  const form = useForm<ResumeUploadFormData>({
    resolver: zodResolver(resumeUploadSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      currentTitle: "",
      experience: "",
      targetRole: "",
      targetSalary: "",
      workAuthorization: "",
      preferredLocation: "",
      additionalInfo: "",
    },
  });
  const returnFlowHandled = useRef(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Smart animated height management
  const containerHeight = useMotionValue(400);
  const animatedHeight = useSpring(containerHeight, { 
    stiffness: 400, 
    damping: 40,
    mass: 0.6 
  });

  // Dynamic content measurement and animation
  useEffect(() => {
    const measureAndAnimate = () => {
      if (contentRef.current) {
        const scrollHeight = contentRef.current.scrollHeight;
        
        // Dynamic height based on step content
        let targetHeight;
        switch (currentStep) {
          case 0: // Select Plan - compact
            targetHeight = Math.max(500, scrollHeight + 100);
            break;
          case 1: // Resume & Terms - medium
            targetHeight = Math.max(600, scrollHeight + 150);
            break;
          case 2: // Checkout - generous for payment form
            targetHeight = Math.max(800, scrollHeight + 300);
            break;
          case 3: // Success - medium
            targetHeight = Math.max(600, scrollHeight + 150);
            break;
          default:
            targetHeight = Math.max(500, scrollHeight + 100);
        }
        
        containerHeight.set(targetHeight);
      }
    };

    // Animate on step change or content change
    const timer = setTimeout(measureAndAnimate, 100);
    
    // Also measure on resize
    const resizeObserver = new ResizeObserver(measureAndAnimate);
    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    }

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
    };
  }, [currentStep, selectedPlan, resumeFile, containerHeight]);

  // Handle 3DS return flow
  useEffect(() => {
    if (returnFlowHandled.current) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const clientSecret = urlParams.get('payment_intent_client_secret');
    
    if (clientSecret && stripePromise) {
      returnFlowHandled.current = true;
      
      stripePromise.then(stripe => {
        if (stripe) {
          stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
            if (paymentIntent?.status === 'succeeded') {
              // Clean URL
              window.history.replaceState({}, document.title, window.location.pathname);
              // Set to checkout step and trigger enrollment creation
              setCurrentStep(2);
              handlePaymentSuccess(paymentIntent.id);
            }
          }).catch(error => {
            console.error('Error retrieving payment intent:', error);
            toast({
              title: "Payment Verification Failed",
              description: "Unable to verify payment status. Please contact support.",
              variant: "destructive",
            });
          });
        }
      });
    }
  }, []);

  const steps = [
    { id: "plan", title: "Select Plan", completed: currentStep > 0, current: currentStep === 0 },
    { id: "resume", title: "Resume & Terms", completed: currentStep > 1, current: currentStep === 1 },
    { id: "checkout", title: "Checkout", completed: currentStep > 2, current: currentStep === 2 },
    { id: "success", title: "Success", completed: currentStep > 3, current: currentStep === 3 }
  ];

  const nextStep = async () => {
    if (currentStep < steps.length - 1) {
      // Create enrollment when moving from step 1 (resume/form) to step 2 (checkout)
      if (currentStep === 1) {
        try {
          const newEnrollmentId = await createInitialEnrollment();
          if (newEnrollmentId) {
            setCurrentStep(currentStep + 1);
          }
        } catch (error) {
          // Error handling is done in createInitialEnrollment
          return;
        }
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf" || file.type.includes("document")) {
        setResumeFile(file);
        toast({
          title: "Resume Uploaded",
          description: `${file.name} uploaded successfully!`,
        });
      } else {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF or Word document.",
          variant: "destructive",
        });
      }
    }
  };

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    try {
      // Create enrollment with verified payment
      const formData = form.getValues();
      const response = await apiRequest("POST", "/api/create-enrollment", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        planId: selectedPlan?.id,
        successFee,
        paymentIntentId,
        resumeId
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setCurrentStep(4); // Go to success step
        toast({
          title: "🎉 Welcome to Career Advisory!",
          description: "Your enrollment is complete. Check your email for next steps.",
        });
      } else {
        throw new Error(data.message || "Enrollment creation failed");
      }
    } catch (error: any) {
      console.error("Enrollment creation failed:", error);
      toast({
        title: "Enrollment Failed",
        description: error.message || "Failed to complete enrollment. Please contact support.",
        variant: "destructive",
      });
    }
  };

  // Create initial enrollment before payment starts
  const createInitialEnrollment = async () => {
    try {
      const formData = form.getValues();
      
      if (!selectedPlan) {
        throw new Error("No plan selected");
      }
      
      const response = await apiRequest("POST", "/api/create-initial-enrollment", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        planId: selectedPlan.id,
        successFee,
        resumeId
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setEnrollmentId(data.enrollmentId);
        toast({
          title: "Enrollment Created",
          description: "Your enrollment has been created. Proceeding to payment...",
        });
        return data.enrollmentId;
      } else {
        throw new Error(data.message || "Failed to create enrollment");
      }
    } catch (error: any) {
      console.error("Failed to create initial enrollment:", error);
      toast({
        title: "Enrollment Failed",
        description: error.message || "Failed to create enrollment. Please try again.",
        variant: "destructive",
      });
      throw error;
    }
  };

  // Handle payment failure
  const handlePaymentFailure = async (enrollmentId: string, error: any) => {
    try {
      await apiRequest("POST", "/api/update-enrollment-status", {
        enrollmentId,
        status: "payment_failed"
      });
      
      toast({
        title: "Payment Failed",
        description: error.message || "Payment failed. Your enrollment has been saved with failed status.",
        variant: "destructive",
      });
    } catch (updateError: any) {
      console.error("Failed to update enrollment status:", updateError);
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-background"
    >
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-12">
              <Badge className="mb-4">Career Advisory Enrollment</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">
                Transform Your Career in 180 Days
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join our comprehensive program designed to accelerate your technology career
              </p>
            </div>

            {/* Progress Tracker */}
            <ProgressTracker steps={steps} />

            {/* Animated Smart Container */}
            <motion.div 
              className="relative w-full"
              style={{ 
                minHeight: animatedHeight,
                paddingBottom: "3rem"
              }}
              layout
              transition={{
                layout: { duration: 0.7, ease: [0.4, 0.0, 0.2, 1] }
              }}
            >
              <AnimatePresence mode="wait" custom={currentStep}>
                <motion.div
                  ref={contentRef}
                  key={currentStep}
                  custom={currentStep}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  className="w-full"
                  layout
                >
                  
                  {/* Step 1: Plan Selection - Compact */}
                  {currentStep === 0 && (
                    <div className="space-y-6 max-w-4xl mx-auto">
                      <div className="text-center mb-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">
                          Choose Your Program
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                          Select the payment plan that works best for you
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {plans.map((plan) => (
                          <PlanCard
                            key={plan.id}
                            title={plan.title}
                            price={plan.price}
                            description={plan.description}
                            features={plan.features}
                            selected={selectedPlan?.id === plan.id}
                            popular={plan.popular}
                            onClick={() => setSelectedPlan(plan)}
                          />
                        ))}
                      </div>
                      
                      <div className="flex justify-center">
                        <Button 
                          onClick={nextStep} 
                          disabled={!selectedPlan}
                          size="lg"
                          className="px-8"
                        >
                          Continue to Resume Upload
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Resume Upload & Profile */}
                  {currentStep === 1 && (
                    <div className="space-y-8 max-w-4xl mx-auto">
                      <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-ink mb-4">Complete Your Profile</h2>
                        <p className="text-lg text-muted-foreground">Tell us about yourself and upload your resume to get started</p>
                      </div>
                      
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-xl">Personal & Professional Information</CardTitle>
                          <CardDescription>
                            We'll use this information to create your personalized career plan
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <Form {...form}>
                            <form className="space-y-6">
                              {/* Name Fields */}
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

                              {/* Contact Fields */}
                              <div className="grid grid-cols-2 gap-4">
                                <FormField
                                  control={form.control}
                                  name="email"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Email</FormLabel>
                                      <FormControl>
                                        <Input type="email" placeholder="john@company.com" {...field} data-testid="input-email" />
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

                              {/* Professional Fields */}
                              <div className="grid grid-cols-2 gap-4">
                                <FormField
                                  control={form.control}
                                  name="currentTitle"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Current Job Title</FormLabel>
                                      <FormControl>
                                        <Input placeholder="Software Engineer" {...field} data-testid="input-current-title" />
                                      </FormControl>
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
                                            <SelectValue placeholder="Select your level" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          {experienceLevels.map((level) => (
                                            <SelectItem key={level.value} value={level.value}>
                                              {level.label}
                                            </SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              </div>

                              {/* Target Role & Salary */}
                              <div className="grid grid-cols-2 gap-4">
                                <FormField
                                  control={form.control}
                                  name="targetRole"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Target Role</FormLabel>
                                      <FormControl>
                                        <Input placeholder="Senior Software Engineer" {...field} data-testid="input-target-role" />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name="targetSalary"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Target Salary (Optional)</FormLabel>
                                      <FormControl>
                                        <Input placeholder="$120,000" {...field} data-testid="input-target-salary" />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              </div>

                              {/* Work Authorization & Location */}
                              <div className="grid grid-cols-2 gap-4">
                                <FormField
                                  control={form.control}
                                  name="workAuthorization"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Work Authorization</FormLabel>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                          <SelectTrigger data-testid="select-work-authorization">
                                            <SelectValue placeholder="Select your work authorization status" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          {workAuthorizationOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                              {option.label}
                                            </SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name="preferredLocation"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Preferred Location (Optional)</FormLabel>
                                      <FormControl>
                                        <Input placeholder="Austin, TX or Remote" {...field} data-testid="input-location" />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                              </div>

                              <FormField
                                control={form.control}
                                name="additionalInfo"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Additional Information (Optional)</FormLabel>
                                    <FormControl>
                                      <Textarea 
                                        placeholder="Tell us about your career goals, preferred industries, or any specific requirements..."
                                        className="min-h-[100px]"
                                        {...field} 
                                        data-testid="textarea-additional-info"
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </form>
                          </Form>
                        </CardContent>
                      </Card>

                      {/* Resume Upload */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Resume Upload</CardTitle>
                          <CardDescription>Upload your current resume for optimization</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div 
                            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
                            onClick={() => fileInputRef.current?.click()}
                            data-testid="upload-area"
                          >
                            {resumeFile ? (
                              <div className="space-y-4">
                                <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                                <div>
                                  <p className="font-semibold text-ink">{resumeFile.name}</p>
                                  <p className="text-sm text-muted-foreground">Resume uploaded successfully</p>
                                </div>
                                <Button 
                                  variant="secondary" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    fileInputRef.current?.click();
                                  }}
                                  data-testid="button-change-file"
                                >
                                  Change File
                                </Button>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                                <div>
                                  <p className="font-semibold text-ink">Click to upload your resume</p>
                                  <p className="text-sm text-muted-foreground">PDF or Word document (max 10MB)</p>
                                </div>
                              </div>
                            )}
                          </div>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileUpload}
                            className="hidden"
                            data-testid="file-input"
                          />
                        </CardContent>
                      </Card>

                      {/* Success Fee */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Success Fee Agreement</CardTitle>
                          <CardDescription>
                            This fee is only collected after successful job placement
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <Label htmlFor="successFee">Success Fee Percentage</Label>
                            <div className="flex items-center space-x-2">
                              <Input
                                id="successFee"
                                type="number"
                                value={successFee}
                                onChange={(e) => setSuccessFee(e.target.value)}
                                min="10"
                                max="20"
                                className="w-24"
                                data-testid="input-success-fee"
                              />
                              <span className="text-muted-foreground">%</span>
                              <span className="text-sm text-muted-foreground">
                                (Standard: 15%)
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              This fee is only charged after you accept a job offer and start working
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <div className="flex justify-between">
                        <Button 
                          variant="secondary" 
                          onClick={prevStep}
                          size="lg"
                          data-testid="button-back"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Back to Plans
                        </Button>
                        <Button 
                          onClick={nextStep} 
                          disabled={!resumeFile || !successFee || !form.formState.isValid}
                          size="lg"
                          className="px-8"
                          data-testid="button-continue"
                        >
                          Continue to Checkout
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Checkout */}
                  {currentStep === 2 && selectedPlan && (
                    <div className="space-y-8 max-w-4xl mx-auto">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-ink mb-4">Complete Your Payment</h2>
                        <p className="text-muted-foreground">
                          You're almost done! Complete your payment to start the program.
                        </p>
                      </div>
                      
                      {/* Order Summary and Payment Information Side by Side */}
                      <div className="flex flex-col lg:flex-row gap-8 items-start">
                        {/* Order Summary */}
                        <Card className="w-full lg:w-1/2 h-fit">
                          <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="flex justify-between">
                              <span>Career Advisory Program</span>
                              <span className="font-semibold">$1,500</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Payment Plan</span>
                              <span>{selectedPlan.title}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>First Payment</span>
                              <span className="font-semibold">${selectedPlan.amount}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Success Fee</span>
                              <span>{successFee}% (post-placement)</span>
                            </div>
                            <hr />
                            <div className="flex justify-between text-lg font-bold">
                              <span>Total Due Now</span>
                              <span>${selectedPlan.amount}</span>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Payment Form */}
                        <Card className="w-full lg:w-1/2 h-fit">
                          <CardHeader>
                            <CardTitle>Payment Information</CardTitle>
                            <CardDescription>
                              Secure payment processing powered by Stripe
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="pb-8">
                            <StripeCheckoutWrapper 
                              plan={selectedPlan} 
                              successFee={successFee}
                              enrollmentId={enrollmentId}
                              onSuccess={(paymentIntentId: string) => handlePaymentSuccess(paymentIntentId)}
                              onFailure={handlePaymentFailure}
                            />
                          </CardContent>
                        </Card>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button 
                          variant="secondary" 
                          onClick={prevStep}
                          size="lg"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Back to Resume
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Success/Confirmation */}
                  {currentStep === 3 && (
                    <motion.div 
                      className="text-center space-y-8 max-w-2xl mx-auto"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 360],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{ 
                          duration: 1,
                          ease: "easeInOut"
                        }}
                      >
                        <Star className="w-24 h-24 text-yellow-400 fill-current mx-auto" />
                      </motion.div>
                      
                      <div>
                        <h2 className="text-4xl font-bold text-ink mb-4">
                          🎉 Welcome to Career Advisory!
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8">
                          Your enrollment is complete. Get ready to transform your career!
                        </p>
                      </div>

                      <Card>
                        <CardContent className="p-8">
                          <h3 className="text-xl font-semibold mb-4">What happens next?</h3>
                          <div className="space-y-4 text-left">
                            <div className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold">Welcome Email (Within 24 hours)</p>
                                <p className="text-sm text-muted-foreground">Check your inbox for program details and next steps</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold">Resume Review (Week 1)</p>
                                <p className="text-sm text-muted-foreground">Our experts will optimize your resume for ATS systems</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold">Career Strategy Session (Week 2)</p>
                                <p className="text-sm text-muted-foreground">1-on-1 session to plan your 180-day journey</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold">Job Matching Begins (Week 3)</p>
                                <p className="text-sm text-muted-foreground">Active placement in our candidate pipeline</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="px-8">
                          Access Your Portal
                        </Button>
                        <Button variant="secondary" size="lg" className="px-8">
                          Schedule Onboarding Call
                        </Button>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        Questions? Contact us at{" "}
                        <a href="mailto:support@worknovas.com" className="text-primary hover:underline">
                          support@worknovas.com
                        </a>
                      </p>
                    </motion.div>
                  )}

                </motion.div>
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}