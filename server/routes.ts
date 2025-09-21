import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-08-27.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Stripe payment intent for Career Advisory program
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, currency = "usd", metadata = {} } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency,
        metadata,
        automatic_payment_methods: {
          enabled: true,
        },
      });
      
      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id
      });
    } catch (error: any) {
      console.error("Payment intent creation failed:", error);
      res.status(500).json({ 
        message: "Error creating payment intent",
        error: error.message 
      });
    }
  });

  // Success fee invoice request
  app.post("/api/success-fee-invoice", async (req, res) => {
    try {
      const { 
        firstName, 
        lastName, 
        email, 
        company, 
        jobTitle, 
        annualSalary, 
        successFeeAmount,
        startDate,
        notes 
      } = req.body;

      // In a real application, you would:
      // 1. Store this in a database
      // 2. Generate an invoice 
      // 3. Send email notification
      // 4. Integrate with accounting system

      console.log("Invoice request received:", {
        name: `${firstName} ${lastName}`,
        email,
        company,
        jobTitle,
        annualSalary,
        successFeeAmount,
        startDate,
        notes
      });

      res.json({ 
        message: "Invoice request submitted successfully",
        invoiceId: `INV-${Date.now()}`,
        expectedDelivery: "1-2 business days"
      });
    } catch (error: any) {
      console.error("Invoice request failed:", error);
      res.status(500).json({ 
        message: "Error processing invoice request",
        error: error.message 
      });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { 
        firstName, 
        lastName, 
        email, 
        phone, 
        company, 
        jobTitle, 
        inquiryType, 
        subject, 
        message, 
        preferredContact 
      } = req.body;

      // In a real application, you would:
      // 1. Store in database
      // 2. Send email notifications
      // 3. Create CRM entry
      // 4. Auto-assign to appropriate team member

      console.log("Contact form submission:", {
        name: `${firstName} ${lastName}`,
        email,
        phone,
        company,
        jobTitle,
        inquiryType,
        subject,
        message,
        preferredContact
      });

      res.json({ 
        message: "Contact form submitted successfully",
        ticketId: `TICKET-${Date.now()}`,
        expectedResponse: "24 hours"
      });
    } catch (error: any) {
      console.error("Contact form submission failed:", error);
      res.status(500).json({ 
        message: "Error submitting contact form",
        error: error.message 
      });
    }
  });

  // API endpoints for JSON data
  app.get("/api/logos", async (req, res) => {
    try {
      const logos = await import("../client/src/data/logos.json");
      res.json(logos.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading logos data" });
    }
  });

  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await import("../client/src/data/testimonials.json");
      res.json(testimonials.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading testimonials data" });
    }
  });

  app.get("/api/candidate-stories", async (req, res) => {
    try {
      const stories = await import("../client/src/data/candidateStories.json");
      res.json(stories.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading candidate stories data" });
    }
  });

  app.get("/api/case-studies", async (req, res) => {
    try {
      const caseStudies = await import("../client/src/data/caseStudies.json");
      res.json(caseStudies.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading case studies data" });
    }
  });

  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await import("../client/src/data/jobs.json");
      res.json(jobs.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading jobs data" });
    }
  });

  app.get("/api/services", async (req, res) => {
    try {
      const services = await import("../client/src/data/services.json");
      res.json(services.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading services data" });
    }
  });

  app.get("/api/specialties", async (req, res) => {
    try {
      const specialties = await import("../client/src/data/specialties.json");
      res.json(specialties.default);
    } catch (error) {
      res.status(500).json({ message: "Error loading specialties data" });
    }
  });

  // Stripe webhook endpoint for handling payment events
  app.post("/api/stripe/webhook", async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    let event;

    try {
      // In production, you should verify the webhook signature
      event = stripe.webhooks.constructEvent(
        req.body, 
        sig, 
        process.env.STRIPE_WEBHOOK_SECRET || ""
      );
    } catch (err: any) {
      console.error(`Webhook signature verification failed:`, err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        console.log('Payment succeeded:', paymentIntent.id);
        // Update your database with successful payment
        break;
      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object;
        console.log('Payment failed:', failedPayment.id);
        // Handle failed payment
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}
