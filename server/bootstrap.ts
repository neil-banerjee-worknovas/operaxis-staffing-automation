import * as Sentry from "@sentry/node";
import { nodeProfilingIntegration } from "@sentry/profiling-node";

// Initialize Sentry at the very start of the application
// This must be imported before any other modules
export function initSentry() {
  // Only initialize if SENTRY_DSN is provided
  if (!process.env.SENTRY_DSN) {
    console.warn('⚠️  SENTRY_DSN not configured - error tracking disabled');
    return;
  }

  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    integrations: [
      nodeProfilingIntegration(),
    ],
    // Performance monitoring
    tracesSampleRate: 1.0, // 100% of transactions for sampling in production
    
    // Profiling
    profilesSampleRate: 0.1, // 10% of transactions for profiling
    
    // Environment and release tracking
    environment: process.env.NODE_ENV || "development",
    release: process.env.GIT_SHA || process.env.REPL_SLUG || "local",
    
    // Attach server name for multi-instance deployments
    serverName: process.env.REPL_ID || 'local-dev',
    
    // Filter out health check noise
    beforeSend(event, hint) {
      // Don't send health check errors to Sentry
      if (event.request?.url?.includes('/health')) {
        return null;
      }
      return event;
    },
  });

  console.log('✅ Sentry error tracking initialized');
}

// Export Sentry for use in error handlers
export { Sentry };
