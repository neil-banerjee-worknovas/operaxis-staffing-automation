import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Users, 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Phone,
  DollarSign,
  Calendar,
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface Enrollment {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  planId: string;
  successFee: string;
  totalAmount: string;
  paidAmount: string;
  paymentType: string;
  status: string;
  stripePaymentIntentId: string;
  createdAt: Date;
  updatedAt: Date;
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800", 
  active: "bg-green-100 text-green-800",
  completed: "bg-purple-100 text-purple-800",
  cancelled: "bg-red-100 text-red-800"
};

const statusIcons = {
  pending: Clock,
  confirmed: CheckCircle,
  active: CheckCircle,
  completed: CheckCircle,
  cancelled: AlertTriangle
};

const EnrollmentDetailsDialog = ({ enrollment }: { enrollment: Enrollment }) => {
  const { toast } = useToast();

  const updateEnrollmentMutation = useMutation({
    mutationFn: async (data: { status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/enrollments/${enrollment.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/enrollments"] });
      toast({
        title: "Enrollment Updated",
        description: "Status updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed", 
        description: error.message || "Failed to update enrollment",
        variant: "destructive",
      });
    }
  });

  const handleStatusUpdate = (newStatus: string) => {
    updateEnrollmentMutation.mutate({ status: newStatus });
  };

  return (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle>
          {enrollment.firstName} {enrollment.lastName}
        </DialogTitle>
        <DialogDescription>
          View and manage enrollment details, status, and payment information.
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Contact Details</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{enrollment.email}</span>
              </div>
              {enrollment.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{enrollment.phone}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Payment Details</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  ${enrollment.paidAmount} / ${enrollment.totalAmount}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Plan: {enrollment.planId === 'full' ? 'Pay in Full' : 'Split Payment'} | 
                Success Fee: {enrollment.successFee}%
              </div>
            </div>
          </div>
        </div>

        {/* Status Management */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Status Management</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm">Current Status:</span>
              <Badge className={statusColors[enrollment.status as keyof typeof statusColors]}>
                {enrollment.status}
              </Badge>
            </div>
            <Select onValueChange={handleStatusUpdate} defaultValue={enrollment.status}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Timeline</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>Enrolled: {new Date(enrollment.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>Last Updated: {new Date(enrollment.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Payment Information</h3>
          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
            <div className="text-sm space-y-1">
              <div>Payment Intent: <code className="text-xs bg-gray-200 dark:bg-gray-700 px-1 rounded">{enrollment.stripePaymentIntentId}</code></div>
              <div>Payment Type: {enrollment.paymentType}</div>
            </div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
};

export default function AdminEnrollments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: enrollments, isLoading } = useQuery<Enrollment[]>({
    queryKey: ["/api/admin/enrollments"],
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });

  // Filter enrollments
  const filteredEnrollments = enrollments?.filter(enrollment => {
    const matchesSearch = !searchTerm || 
      `${enrollment.firstName} ${enrollment.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enrollment.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || enrollment.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  }) || [];

  const statusCounts = enrollments?.reduce((acc, enrollment) => {
    acc[enrollment.status] = (acc[enrollment.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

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
                <Users className="w-8 h-8 text-primary" />
                Career Advisory Enrollments
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage and track all Career Advisory program participants
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{enrollments?.length || 0}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </CardContent>
          </Card>
          {Object.entries(statusCounts).map(([status, count]) => {
            const StatusIcon = statusIcons[status as keyof typeof statusIcons];
            return (
              <Card key={status} className="text-center">
                <CardContent className="p-4">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <StatusIcon className="w-4 h-4" />
                    <div className="text-2xl font-bold">{count}</div>
                  </div>
                  <div className="text-xs text-muted-foreground capitalize">{status}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="search-enrollments"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Enrollments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Enrollments ({filteredEnrollments.length})</CardTitle>
            <CardDescription>
              Click on any enrollment to view details and manage status
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Enrolled</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEnrollments.map((enrollment) => {
                  const StatusIcon = statusIcons[enrollment.status as keyof typeof statusIcons];
                  
                  return (
                    <TableRow key={enrollment.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {enrollment.firstName} {enrollment.lastName}
                          </div>
                          {enrollment.phone && (
                            <div className="text-sm text-muted-foreground">{enrollment.phone}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{enrollment.email}</span>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm font-medium">
                            {enrollment.planId === 'full' ? 'Pay in Full' : 'Split Payment'}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Success Fee: {enrollment.successFee}%
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">${enrollment.paidAmount}</div>
                          <div className="text-xs text-muted-foreground">
                            of ${enrollment.totalAmount}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <Badge className={statusColors[enrollment.status as keyof typeof statusColors]}>
                            {enrollment.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {new Date(enrollment.createdAt).toLocaleDateString()}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" data-testid={`view-enrollment-${enrollment.id}`}>
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <EnrollmentDetailsDialog enrollment={enrollment} />
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {filteredEnrollments.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No enrollments found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}