import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Users, 
  Briefcase, 
  Calendar,
  ArrowRight,
  Building
} from "lucide-react";

const contactFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  company: z.string().optional(),
  jobTitle: z.string().optional(),
  inquiryType: z.enum(["general", "hiring", "career", "partnership", "support"], {
    required_error: "Please select an inquiry type",
  }),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
  preferredContact: z.enum(["email", "phone", "either"], {
    required_error: "Please select your preferred contact method",
  }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      jobTitle: "",
      inquiryType: undefined,
      subject: "",
      message: "",
      preferredContact: undefined,
    },
  });

  const inquiryTypes = [
    { value: "general", label: "General Inquiry" },
    { value: "hiring", label: "Hiring & Staffing Solutions" },
    { value: "career", label: "Career Services & Advisory" },
    { value: "partnership", label: "Partnership Opportunities" },
    { value: "support", label: "Support & Technical Issues" },
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      primary: "hello@worknovas.com",
      secondary: "careers@worknovas.com",
      description: "We typically respond within 24 hours"
    },
    {
      icon: Phone,
      title: "Call Us",
      primary: "+1 (512) 555-0100",
      secondary: "+1 (415) 555-0200",
      description: "Monday - Friday, 9 AM - 6 PM CST"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      primary: "Austin, TX (Headquarters)",
      secondary: "California (Regional Office)",
      description: "Schedule an appointment in advance"
    },
    {
      icon: Clock,
      title: "Business Hours",
      primary: "Monday - Friday: 9 AM - 6 PM CST",
      secondary: "Saturday: 10 AM - 2 PM CST",
      description: "Closed Sundays and major holidays"
    }
  ];

  const offices = [
    {
      location: "Austin, TX",
      type: "Headquarters",
      address: "123 Tech Boulevard, Suite 400, Austin, TX 78701",
      phone: "+1 (512) 555-0100",
      email: "austin@worknovas.com"
    },
    {
      location: "California", 
      type: "Regional Office",
      address: "456 Innovation Drive, Suite 200, San Francisco, CA 94105",
      phone: "+1 (415) 555-0200",
      email: "california@worknovas.com"
    },
    {
      location: "New Delhi, India",
      type: "Development Center",
      address: "789 Tech Park, Sector 62, Noida, New Delhi 201301",
      phone: "+91 11 2345 6789",
      email: "delhi@worknovas.com"
    }
  ];

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      await apiRequest("POST", "/api/contact", data);
      
      toast({
        title: "Message Sent Successfully",
        description: "We'll get back to you within 24 hours.",
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: "Error Sending Message",
        description: "Please try again or contact us directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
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
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy to-teal py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="bg-white/20 text-white mb-6" data-testid="contact-badge">Contact Us</Badge>
                <h1 className="font-sora font-bold text-5xl lg:text-6xl text-white mb-6" data-testid="contact-title">
                  Let's start the conversation
                </h1>
                <p className="text-xl text-white/90 mb-8 max-w-3xl" data-testid="contact-description">
                  Ready to transform your team or accelerate your career? We're here to help. Reach out to discuss your needs and discover how WorkNovas can drive your success.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 bg-background border-b">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="text-center h-full" data-testid={`contact-info-${index}`}>
                      <CardHeader>
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <CardTitle className="text-lg">{info.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <p className="font-semibold text-navy">{info.primary}</p>
                          <p className="text-muted-foreground text-sm">{info.secondary}</p>
                          <p className="text-xs text-muted-foreground">{info.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form and Quick Actions */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-12">
                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-2xl" data-testid="contact-form-title">Send Us a Message</CardTitle>
                        <CardDescription>
                          Fill out the form below and we'll get back to you within 24 hours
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

                            <div className="grid grid-cols-2 gap-4">
                              <FormField
                                control={form.control}
                                name="company"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Company (Optional)</FormLabel>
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
                                    <FormLabel>Job Title (Optional)</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Engineering Manager" {...field} data-testid="input-job-title" />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <FormField
                                control={form.control}
                                name="inquiryType"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Inquiry Type</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl>
                                        <SelectTrigger data-testid="select-inquiry-type">
                                          <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        {inquiryTypes.map((type) => (
                                          <SelectItem key={type.value} value={type.value}>
                                            {type.label}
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
                                name="preferredContact"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Preferred Contact Method</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl>
                                        <SelectTrigger data-testid="select-preferred-contact">
                                          <SelectValue placeholder="How to reach you" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        <SelectItem value="email">Email</SelectItem>
                                        <SelectItem value="phone">Phone</SelectItem>
                                        <SelectItem value="either">Either</SelectItem>
                                      </SelectContent>
                                    </Select>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>

                            <FormField
                              control={form.control}
                              name="subject"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Subject</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Brief description of your inquiry" {...field} data-testid="input-subject" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="message"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Message</FormLabel>
                                  <FormControl>
                                    <Textarea 
                                      placeholder="Please provide details about your needs, timeline, and any specific requirements..."
                                      className="min-h-[120px]"
                                      {...field} 
                                      data-testid="textarea-message"
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <Button 
                              type="submit" 
                              className="w-full bg-primary text-primary-foreground"
                              disabled={isSubmitting}
                              data-testid="button-send-message"
                            >
                              {isSubmitting ? "Sending..." : "Send Message"}
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </form>
                        </Form>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Quick Actions Sidebar */}
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2" data-testid="quick-actions-title">
                          <MessageSquare className="w-5 h-5" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button className="w-full justify-start" variant="outline" data-testid="button-schedule-consultation">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Consultation
                        </Button>
                        <Button className="w-full justify-start" variant="outline" data-testid="button-submit-job">
                          <Briefcase className="w-4 h-4 mr-2" />
                          Submit Job Requirement
                        </Button>
                        <Button className="w-full justify-start" variant="outline" data-testid="button-upload-resume">
                          <Users className="w-4 h-4 mr-2" />
                          Upload Resume
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle>Response Time</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">General Inquiries:</span>
                            <span className="font-semibold">24 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Urgent Hiring:</span>
                            <span className="font-semibold">4 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Career Services:</span>
                            <span className="font-semibold">12 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Partnerships:</span>
                            <span className="font-semibold">48 hours</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2 
                  className="font-sora font-bold text-4xl text-navy mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  data-testid="offices-heading"
                >
                  Our Offices
                </motion.h2>
                <motion.p 
                  className="text-xl text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Visit us at any of our global locations
                </motion.p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {offices.map((office, index) => (
                  <motion.div
                    key={office.location}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full" data-testid={`office-${index}`}>
                      <CardHeader>
                        <div className="flex items-center gap-3 mb-2">
                          <Building className="w-6 h-6 text-primary" />
                          <div>
                            <CardTitle className="text-lg">{office.location}</CardTitle>
                            <Badge variant="outline">{office.type}</Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <p className="text-sm text-muted-foreground">{office.address}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <p className="text-sm font-medium">{office.phone}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-muted-foreground" />
                          <p className="text-sm font-medium">{office.email}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
