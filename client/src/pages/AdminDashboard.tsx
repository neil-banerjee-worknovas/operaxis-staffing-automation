import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { 
  Users, 
  Briefcase, 
  Brain, 
  Mail, 
  BarChart3, 
  DollarSign, 
  TrendingUp,
  Activity,
  Settings,
  LogOut,
  Menu,
  X,
  CreditCard,
  Shield,
  Clock
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logoSrc from "@assets/worknovas-logo_1758639732999.png";

interface AnalyticsData {
  overview: {
    totalEnrollments: number;
    activeEnrollments: number;
    totalRevenue: number;
    totalContacts: number;
    totalJobs: number;
    totalApplications: number;
  };
  enrollments: {
    byStatus: Record<string, number>;
    byPlan: Record<string, number>;
    monthlyTrends: Array<{
      month: string;
      enrollments: number;
      revenue: number;
    }>;
  };
  contacts: {
    byType: Record<string, number>;
    byStatus: Record<string, number>;
  };
  jobs: {
    byCategory: Record<string, number>;
    applicationsByStatus: Record<string, number>;
  };
}

const LogoutButton = ({ onClose }: { onClose?: () => void }) => {
  const { toast } = useToast();
  const { logout } = useAdminAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  const handleLogout = async () => {
    if (isLoggingOut) return;
    
    setIsLoggingOut(true);
    if (onClose) onClose();
    
    try {
      await logout();
      toast({
        title: "Logged out successfully",
        description: "You have been securely logged out."
      });
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Logout failed",
        description: "There was an issue logging out. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoggingOut(false);
    }
  };
  
  return (
    <Button 
      variant="ghost" 
      className="w-full justify-start" 
      size="sm"
      onClick={handleLogout}
      disabled={isLoggingOut}
      data-testid="button-logout"
    >
      <LogOut className="w-4 h-4 mr-3" />
      {isLoggingOut ? "Logging out..." : "Logout"}
    </Button>
  );
};

const AdminSidebar = ({ onClose }: { onClose?: () => void }) => {
  const [location] = useLocation();

  const navigation = [
    { name: "Overview", href: "/admin", icon: BarChart3 },
    { name: "Enrollments", href: "/admin/enrollments", icon: Users },
    { name: "Jobs", href: "/admin/jobs", icon: Briefcase },
    { name: "CareerCatalyst AI", href: "/admin/ai-optimizer", icon: Brain },
    { name: "Contacts", href: "/admin/contacts", icon: Mail },
    { name: "Billing", href: "/admin/billing", icon: CreditCard },
    { name: "Security", href: "/admin/security", icon: Shield },
    { name: "Analytics", href: "/admin/analytics", icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
        <Link href="/">
          <div className="flex items-center space-x-2">
            <img
              src={logoSrc}
              alt="WorkNovas Technologies"
              className="h-8 w-auto object-contain"
            />
            <span className="font-bold text-lg text-ink">Admin Console</span>
          </div>
        </Link>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose} className="lg:hidden">
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href || (item.href !== "/admin" && location.startsWith(item.href));
          
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
                onClick={onClose}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
        <Link href="/admin/activity">
          <Button variant="ghost" className="w-full justify-start" size="sm" onClick={onClose}>
            <Clock className="w-4 h-4 mr-3" />
            Activity
          </Button>
        </Link>
        <Link href="/admin/security">
          <Button variant="ghost" className="w-full justify-start" size="sm" onClick={onClose}>
            <Settings className="w-4 h-4 mr-3" />
            Settings
          </Button>
        </Link>
        <LogoutButton onClose={onClose} />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, description, icon: Icon, trend }: {
  title: string;
  value: string | number;
  description: string;
  icon: any;
  trend?: string;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <div className="flex items-center space-x-2">
        <p className="text-xs text-muted-foreground">{description}</p>
        {trend && (
          <Badge variant={trend.startsWith('+') ? 'default' : 'secondary'} className="text-xs">
            {trend}
          </Badge>
        )}
      </div>
    </CardContent>
  </Card>
);

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch analytics data
  const { data: analytics, isLoading, isError } = useQuery<AnalyticsData>({
    queryKey: ["/api/admin/analytics"],
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes for better performance
    retry: 3,
    retryDelay: 2000,
  });

  // Show loading only on initial load
  if (isLoading && !analytics) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  // Show error state or fallback data
  if (isError && !analytics) {
    // Use fallback data if analytics fails
    const fallbackAnalytics = {
      overview: {
        totalRevenue: 0,
        activeEnrollments: 0,
        totalEnrollments: 0,
        totalContacts: 0,
        totalApplications: 0,
        totalJobs: 0
      },
      enrollments: {
        byStatus: { pending: 0, confirmed: 0, active: 0, completed: 0 },
        byPlan: { full: 0, "2x": 0, "3x": 0 }
      }
    };
    
    const { overview, enrollments } = fallbackAnalytics;
    
    return (
      <div className="min-h-screen bg-background flex">
        {/* Dashboard content with fallback data */}
        <div className="hidden lg:flex w-64 flex-col">
          <AdminSidebar />
        </div>
        <div className="flex-1 p-6">
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800">⚠️ Analytics data temporarily unavailable. Showing basic dashboard.</p>
          </div>
          <h1 className="text-2xl font-bold mb-6">Business Overview</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Revenue" value="$0" description="Loading..." icon={DollarSign} />
            <StatCard title="Active Enrollments" value="0" description="Loading..." icon={Users} />
            <StatCard title="Contact Inquiries" value="0" description="Loading..." icon={Mail} />
            <StatCard title="Job Applications" value="0" description="Loading..." icon={Briefcase} />
          </div>
        </div>
      </div>
    );
  }

  const { overview, enrollments } = analytics || { overview: { totalRevenue: 0, activeEnrollments: 0, totalEnrollments: 0, totalContacts: 0, totalApplications: 0, totalJobs: 0 }, enrollments: { byStatus: {}, byPlan: {} } };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 flex-col">
        <AdminSidebar />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden fixed top-4 left-4 z-50"
            style={{ display: "none" }}
          >
            <Menu className="w-4 h-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <AdminSidebar onClose={() => setSidebarOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-ink">Business Overview</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor your business performance and key metrics
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                <Activity className="w-3 h-3 mr-1" />
                Live Data
              </Badge>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Total Revenue"
                value={`$${overview.totalRevenue.toLocaleString()}`}
                description="Career Advisory earnings"
                icon={DollarSign}
              />
              <StatCard
                title="Active Enrollments"
                value={overview.activeEnrollments}
                description={`${overview.totalEnrollments} total enrollments`}
                icon={Users}
              />
              <StatCard
                title="Contact Inquiries"
                value={overview.totalContacts}
                description="New business leads"
                icon={Mail}
              />
              <StatCard
                title="Job Applications"
                value={overview.totalApplications}
                description={`${overview.totalJobs} active positions`}
                icon={Briefcase}
              />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/admin/enrollments">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <Users className="h-5 w-5 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-base">Manage Enrollments</CardTitle>
                    <CardDescription>
                      View and update Career Advisory participants
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin/jobs">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-base">Job Management</CardTitle>
                    <CardDescription>
                      Post jobs and review applications
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin/ai-optimizer">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <Brain className="h-5 w-5 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-base">CareerCatalyst AI</CardTitle>
                    <CardDescription>
                      Monitor AI resume optimization activity
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin/contacts">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <Mail className="h-5 w-5 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-base">Contact Inquiries</CardTitle>
                    <CardDescription>
                      Respond to client inquiries
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/admin/job-applications">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <Users className="h-5 w-5 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-base">Job Applications</CardTitle>
                    <CardDescription>
                      Manage and review job applications from candidates
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            </div>

            {/* Enrollment Status Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Inquiries</CardTitle>
                  <CardDescription>Current status of all contact inquiries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(enrollments.byStatus).map(([status, count]) => (
                      <div key={status} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            status === 'active' ? 'bg-green-500' :
                            status === 'confirmed' ? 'bg-blue-500' :
                            status === 'pending' ? 'bg-yellow-500' :
                            'bg-gray-500'
                          }`} />
                          <span className="text-sm capitalize">{status}</span>
                        </div>
                        <Badge variant="outline">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Plans</CardTitle>
                  <CardDescription>Distribution of chosen payment options</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(enrollments.byPlan).map(([plan, count]) => (
                      <div key={plan} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-sm">
                            {plan === 'full' ? 'Pay in Full ($1,500)' : 
                             plan === '2x' ? 'Split Payment (2 × $750)' :
                             `3 Payments (3 × $500)`}
                          </span>
                        </div>
                        <Badge variant="outline">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}