import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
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
  X
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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

const AdminSidebar = ({ onClose }: { onClose?: () => void }) => {
  const [location] = useLocation();

  const navigation = [
    { name: "Overview", href: "/admin", icon: BarChart3 },
    { name: "Enrollments", href: "/admin/enrollments", icon: Users },
    { name: "Jobs", href: "/admin/jobs", icon: Briefcase },
    { name: "AI Optimizer", href: "/admin/ai-optimizer", icon: Brain },
    { name: "Contacts", href: "/admin/contacts", icon: Mail },
    { name: "Analytics", href: "/admin/analytics", icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
        <Link href="/">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="font-bold text-lg text-ink">WorkNovas Admin</span>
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
        <Button variant="ghost" className="w-full justify-start" size="sm">
          <Settings className="w-4 h-4 mr-3" />
          Settings
        </Button>
        <Button variant="ghost" className="w-full justify-start" size="sm">
          <LogOut className="w-4 h-4 mr-3" />
          Logout
        </Button>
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
  const { data: analytics, isLoading } = useQuery<AnalyticsData>({
    queryKey: ["/api/admin/analytics"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading || !analytics) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const { overview, enrollments } = analytics;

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
                    <CardTitle className="text-base">AI Optimizer</CardTitle>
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
            </div>

            {/* Enrollment Status Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment Status</CardTitle>
                  <CardDescription>Current status of all enrollments</CardDescription>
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