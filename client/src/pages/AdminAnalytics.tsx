import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  TrendingUp, 
  BarChart, 
  ArrowLeft,
  Users,
  DollarSign,
  Target,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  PieChart,
  Activity
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AnalyticsData {
  overview: {
    totalUsers: number;
    totalRevenue: number;
    conversionRate: number;
    growthRate: number;
  };
  userActivity: {
    dailyActiveUsers: number;
    weeklyActiveUsers: number;
    monthlyActiveUsers: number;
    averageSessionDuration: number;
  };
  servicePerformance: Array<{
    service: string;
    usage: number;
    revenue: number;
    satisfaction: number;
  }>;
  revenueBreakdown: {
    careerAdvisory: number;
    staffingServices: number;
    aiOptimizer: number;
    other: number;
  };
  monthlyTrends: Array<{
    month: string;
    users: number;
    revenue: number;
    conversions: number;
  }>;
  geographicData: Array<{
    location: string;
    users: number;
    revenue: number;
  }>;
  conversionFunnel: {
    visitors: number;
    signups: number;
    trials: number;
    conversions: number;
  };
}

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState("30days");
  const [metric, setMetric] = useState("all");

  // Fetch comprehensive analytics data
  const { data: analyticsData, isLoading, isError, refetch } = useQuery<AnalyticsData>({
    queryKey: ["/api/admin/analytics/detailed", timeRange, metric],
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
    retry: 3,
    retryDelay: 2000,
  });

  // Handle loading and error states with fallback data
  if (isLoading && !analyticsData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  // Use fallback data if error occurs
  const fallbackData = {
    overview: {
      totalUsers: 0,
      totalRevenue: 0,
      conversionRate: 0,
      growthRate: 0
    },
    userActivity: {
      dailyActiveUsers: 0,
      weeklyActiveUsers: 0,
      monthlyActiveUsers: 0,
      averageSessionDuration: 0
    },
    servicePerformance: [],
    revenueBreakdown: {
      careerAdvisory: 0,
      staffingServices: 0,
      aiOptimizer: 0,
      other: 0
    },
    monthlyTrends: [],
    geographicData: [],
    conversionFunnel: {
      visitors: 0,
      signups: 0,
      trials: 0,
      conversions: 0
    }
  };

  const data = analyticsData || fallbackData;
  const hasDataError = isError && !analyticsData;

  const formatCurrency = (amount: number) => `$${amount.toLocaleString()}`;
  const formatPercent = (value: number) => `${value.toFixed(1)}%`;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-ink flex items-center gap-2">
                <TrendingUp className="w-8 h-8 text-primary" />
                Advanced Analytics
              </h1>
              <p className="text-muted-foreground mt-1">
                Comprehensive business insights and performance metrics
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => refetch()}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Data Error Warning */}
        {hasDataError && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800">⚠️ Unable to load analytics data. Showing empty state.</p>
          </div>
        )}

        {/* Filters */}
        <div className="flex items-center gap-4 mb-6">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="1year">Last year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={metric} onValueChange={setMetric}>
            <SelectTrigger className="w-[160px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Metrics" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Metrics</SelectItem>
              <SelectItem value="revenue">Revenue</SelectItem>
              <SelectItem value="users">Users</SelectItem>
              <SelectItem value="conversion">Conversion</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{data.overview.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">{formatCurrency(data.overview.totalRevenue)}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  <p className="text-2xl font-bold">{formatPercent(data.overview.conversionRate)}</p>
                </div>
                <Target className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Growth Rate</p>
                  <p className="text-2xl font-bold">{formatPercent(data.overview.growthRate)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* User Activity Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                User Activity
              </CardTitle>
              <CardDescription>Active user engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Daily Active Users</span>
                  <span className="font-bold">{data.userActivity.dailyActiveUsers.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Weekly Active Users</span>
                  <span className="font-bold">{data.userActivity.weeklyActiveUsers.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Monthly Active Users</span>
                  <span className="font-bold">{data.userActivity.monthlyActiveUsers.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg. Session Duration</span>
                  <span className="font-bold">{data.userActivity.averageSessionDuration} min</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Revenue Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Revenue Breakdown
              </CardTitle>
              <CardDescription>Revenue distribution by service</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Career Advisory</span>
                  </div>
                  <span className="font-bold">{formatCurrency(data.revenueBreakdown.careerAdvisory)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Staffing Services</span>
                  </div>
                  <span className="font-bold">{formatCurrency(data.revenueBreakdown.staffingServices)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">AI CareerCatalyst</span>
                  </div>
                  <span className="font-bold">{formatCurrency(data.revenueBreakdown.aiOptimizer)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    <span className="text-sm">Other Services</span>
                  </div>
                  <span className="font-bold">{formatCurrency(data.revenueBreakdown.other)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Service Performance */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="w-5 h-5" />
              Service Performance
            </CardTitle>
            <CardDescription>Usage metrics and satisfaction scores by service</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.servicePerformance.length > 0 ? (
                data.servicePerformance.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-medium">{service.service}</h3>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="text-sm text-muted-foreground">
                          Usage: <span className="font-medium">{service.usage.toLocaleString()}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Revenue: <span className="font-medium">{formatCurrency(service.revenue)}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      {formatPercent(service.satisfaction)} satisfaction
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <BarChart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No service performance data available</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Conversion Funnel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Conversion Funnel
            </CardTitle>
            <CardDescription>Customer journey and conversion analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <p className="font-bold text-xl">{data.conversionFunnel.visitors.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Visitors</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <p className="font-bold text-xl">{data.conversionFunnel.signups.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Sign-ups</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-8 h-8 text-orange-600" />
                </div>
                <p className="font-bold text-xl">{data.conversionFunnel.trials.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Trials</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <p className="font-bold text-xl">{data.conversionFunnel.conversions.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Conversions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}