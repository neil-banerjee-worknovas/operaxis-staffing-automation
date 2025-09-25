import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NotFound from "@/pages/not-found";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import AdminProtectedRoute from "@/components/auth/AdminProtectedRoute";
import { useAnalytics } from "@/hooks/useAnalytics";

// Lazy load pages for better performance
const Home = lazy(() => import("@/pages/Home"));
const Employers = lazy(() => import("@/pages/Employers"));
const Candidates = lazy(() => import("@/pages/Candidates"));
const Services = lazy(() => import("@/pages/Services"));
const CareerAdvisory = lazy(() => import("@/pages/CareerAdvisory"));
const CareerAdvisoryCheckout = lazy(() => import("@/pages/CareerAdvisoryCheckout"));
const CareerAdvisorySuccessFee = lazy(() => import("@/pages/CareerAdvisorySuccessFee"));
const CaseStudies = lazy(() => import("@/pages/CaseStudies"));
const Jobs = lazy(() => import("@/pages/Jobs"));
const JobApplication = lazy(() => import("@/pages/JobApplication"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/PrivacyPolicy"));
const EEO = lazy(() => import("@/pages/EEOStatement"));
const Accessibility = lazy(() => import("@/pages/Accessibility"));
const Terms = lazy(() => import("@/pages/TermsOfService"));
// AI Career OS Pages
const ATSScanner = lazy(() => import("@/pages/ATSScanner"));
const ATSReport = lazy(() => import("@/pages/ATSReport"));
const AICareerOptimizer = lazy(() => import("@/pages/AICareerOptimizer"));
const AICareerOptimizerResults = lazy(() => import("@/pages/AICareerOptimizerResults"));

// Admin Dashboard Pages
const AdminLogin = lazy(() => import("@/pages/AdminLogin"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const AdminEnrollments = lazy(() => import("@/pages/AdminEnrollments"));
const AdminContacts = lazy(() => import("@/pages/AdminContacts"));
const AdminJobs = lazy(() => import("@/pages/AdminJobs"));
const AdminAIOptimizer = lazy(() => import("@/pages/AdminAIOptimizer"));
const AdminActivity = lazy(() => import("@/pages/AdminActivity"));
const AdminBilling = lazy(() => import("@/pages/AdminBilling"));
const AdminSecurity = lazy(() => import("@/pages/AdminSecurity"));
const AdminAnalytics = lazy(() => import("@/pages/AdminAnalytics"));
const AdminJobApplications = lazy(() => import("@/pages/AdminJobApplications"));
const AdminUrgentHiring = lazy(() => import("@/pages/AdminUrgentHiring"));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <motion.div
      className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/employers" component={Employers} />
          <Route path="/candidates" component={Candidates} />
          <Route path="/services" component={Services} />
          <Route path="/career-advisory" component={CareerAdvisory} />
          <Route path="/career-advisory/checkout" component={CareerAdvisoryCheckout} />
          <Route path="/career-advisory/success-fee" component={CareerAdvisorySuccessFee} />
          <Route path="/case-studies" component={CaseStudies} />
          <Route path="/jobs" component={Jobs} />
          <Route path="/jobs/:jobId/apply" component={JobApplication} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/legal/privacy" component={Privacy} />
          <Route path="/legal/eeo" component={EEO} />
          <Route path="/legal/accessibility" component={Accessibility} />
          <Route path="/legal/terms" component={Terms} />
          {/* AI Career OS Routes */}
          <Route path="/ats-scanner" component={ATSScanner} />
          <Route path="/ats-report/:slug" component={ATSReport} />
          <Route path="/optimizer" component={AICareerOptimizer} />
          <Route path="/ai-career-optimizer" component={AICareerOptimizer} />
          <Route path="/optimizer/results" component={AICareerOptimizerResults} />
          
          {/* Admin Dashboard Routes */}
          <Route path="/admin/login" component={AdminLogin} />
          <Route path="/admin">
            {() => (
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/enrollments">
            {() => (
              <AdminProtectedRoute>
                <AdminEnrollments />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/contacts">
            {() => (
              <AdminProtectedRoute>
                <AdminContacts />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/jobs">
            {() => (
              <AdminProtectedRoute>
                <AdminJobs />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/ai-optimizer">
            {() => (
              <AdminProtectedRoute>
                <AdminAIOptimizer />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/activity">
            {() => (
              <AdminProtectedRoute>
                <AdminActivity />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/billing">
            {() => (
              <AdminProtectedRoute>
                <AdminBilling />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/security">
            {() => (
              <AdminProtectedRoute>
                <AdminSecurity />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/analytics">
            {() => (
              <AdminProtectedRoute>
                <AdminAnalytics />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/job-applications">
            {() => (
              <AdminProtectedRoute>
                <AdminJobApplications />
              </AdminProtectedRoute>
            )}
          </Route>
          <Route path="/admin/urgent-hiring">
            {() => (
              <AdminProtectedRoute>
                <AdminUrgentHiring />
              </AdminProtectedRoute>
            )}
          </Route>
          
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </AnimatePresence>
  );
}

function App() {
  // Initialize analytics tracking
  useAnalytics();

  return (
    <QueryClientProvider client={queryClient}>
      <AdminAuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AdminAuthProvider>
    </QueryClientProvider>
  );
}

export default App;
