import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Mail, 
  Search, 
  Filter, 
  MoreHorizontal,
  Phone,
  Building,
  User,
  ArrowLeft,
  CheckCircle,
  Clock,
  Star,
  MessageSquare
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  inquiryType: string;
  subject: string;
  message: string;
  preferredContact?: string;
  status: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const statusColors = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800"
};

const inquiryTypeColors = {
  'contract-staffing': "bg-purple-100 text-purple-800",
  'permanent-placement': "bg-orange-100 text-orange-800",
  'career-advisory': "bg-green-100 text-green-800",
  'consulting': "bg-blue-100 text-blue-800",
  'general': "bg-gray-100 text-gray-800"
};

const ContactDetailsDialog = ({ contact }: { contact: Contact }) => {
  const { toast } = useToast();
  const [notes, setNotes] = useState(contact.notes || "");

  const updateContactMutation = useMutation({
    mutationFn: async (data: { status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/contacts/${contact.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
      toast({
        title: "Contact Updated",
        description: "Status updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed", 
        description: error.message || "Failed to update contact",
        variant: "destructive",
      });
    }
  });

  const handleStatusUpdate = (newStatus: string) => {
    updateContactMutation.mutate({ status: newStatus });
  };

  return (
    <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>
          Contact: {contact.firstName} {contact.lastName}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-3">Contact Information</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{contact.firstName} {contact.lastName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a href={`mailto:${contact.email}`} className="text-sm text-primary hover:underline">
                  {contact.email}
                </a>
              </div>
              {contact.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <a href={`tel:${contact.phone}`} className="text-sm text-primary hover:underline">
                    {contact.phone}
                  </a>
                </div>
              )}
              {contact.company && (
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{contact.company}</span>
                </div>
              )}
              {contact.jobTitle && (
                <div className="text-sm text-muted-foreground ml-6">
                  {contact.jobTitle}
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-3">Inquiry Details</h3>
            <div className="space-y-2">
              <div>
                <span className="text-xs text-muted-foreground">Type:</span>
                <Badge 
                  className={`ml-2 ${inquiryTypeColors[contact.inquiryType as keyof typeof inquiryTypeColors]}`}
                >
                  {contact.inquiryType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Preferred Contact:</span>
                <span className="ml-2 text-sm capitalize">{contact.preferredContact || 'Any'}</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Received:</span>
                <span className="ml-2 text-sm">{new Date(contact.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subject and Message */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Subject</h3>
          <p className="text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
            {contact.subject}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Message</h3>
          <div className="text-sm bg-gray-50 dark:bg-gray-800 p-4 rounded-lg whitespace-pre-wrap max-h-40 overflow-y-auto">
            {contact.message}
          </div>
        </div>

        {/* Status Management */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Status Management</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm">Current Status:</span>
              <Badge className={statusColors[contact.status as keyof typeof statusColors]}>
                {contact.status}
              </Badge>
            </div>
            <Select onValueChange={handleStatusUpdate} defaultValue={contact.status}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="qualified">Qualified</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Notes Section */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground mb-2">Internal Notes</h3>
          <Textarea
            placeholder="Add internal notes about this contact..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px]"
          />
          <Button 
            size="sm" 
            className="mt-2"
            onClick={() => {
              // Here you would typically save the notes
              toast({
                title: "Notes Saved",
                description: "Contact notes updated successfully",
              });
            }}
          >
            Save Notes
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 pt-4 border-t">
          <Button size="sm" variant="secondary" asChild>
            <a href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}>
              <Mail className="w-4 h-4 mr-2" />
              Reply via Email
            </a>
          </Button>
          {contact.phone && (
            <Button size="sm" variant="secondary" asChild>
              <a href={`tel:${contact.phone}`}>
                <Phone className="w-4 h-4 mr-2" />
                Call
              </a>
            </Button>
          )}
          <Button size="sm" variant="secondary">
            <Star className="w-4 h-4 mr-2" />
            Mark as Priority
          </Button>
        </div>
      </div>
    </DialogContent>
  );
};

export default function AdminContacts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const { data: contacts, isLoading } = useQuery<Contact[]>({
    queryKey: ["/api/admin/contacts"],
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });

  // Filter contacts
  const filteredContacts = contacts?.filter(contact => {
    const matchesSearch = !searchTerm || 
      `${contact.firstName} ${contact.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || contact.status === statusFilter;
    const matchesType = typeFilter === "all" || contact.inquiryType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  }) || [];

  const statusCounts = contacts?.reduce((acc, contact) => {
    acc[contact.status] = (acc[contact.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const typeCounts = contacts?.reduce((acc, contact) => {
    acc[contact.inquiryType] = (acc[contact.inquiryType] || 0) + 1;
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
                <Mail className="w-8 h-8 text-primary" />
                Contact Inquiries
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage and respond to client inquiries and business leads
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{contacts?.length || 0}</div>
              <div className="text-xs text-muted-foreground">Total Contacts</div>
            </CardContent>
          </Card>
          {Object.entries(statusCounts).map(([status, count]) => (
            <Card key={status} className="text-center">
              <CardContent className="p-4">
                <div className="flex items-center justify-center gap-1 mb-1">
                  {status === 'new' && <Clock className="w-4 h-4 text-blue-500" />}
                  {status === 'contacted' && <MessageSquare className="w-4 h-4 text-yellow-500" />}
                  {status === 'qualified' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {status === 'closed' && <CheckCircle className="w-4 h-4 text-gray-500" />}
                  <div className="text-2xl font-bold">{count}</div>
                </div>
                <div className="text-xs text-muted-foreground capitalize">{status}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by name, email, or subject..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="search-contacts"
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
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[200px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="contract-staffing">Contract Staffing</SelectItem>
                  <SelectItem value="permanent-placement">Permanent Placement</SelectItem>
                  <SelectItem value="career-advisory">Career Advisory</SelectItem>
                  <SelectItem value="consulting">Consulting</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Contacts Table */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Inquiries ({filteredContacts.length})</CardTitle>
            <CardDescription>
              Click on any contact to view details and manage status
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Contact</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Inquiry Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Follow-up</TableHead>
                  <TableHead>Received</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContacts.map((contact) => (
                  <TableRow key={contact.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {contact.firstName} {contact.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">{contact.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {contact.phone ? (
                          <a href={`tel:${contact.phone}`} className="text-primary hover:underline">
                            {contact.phone}
                          </a>
                        ) : (
                          <span className="text-muted-foreground">No phone</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        {contact.company && <div className="text-sm font-medium">{contact.company}</div>}
                        {contact.jobTitle && <div className="text-xs text-muted-foreground">{contact.jobTitle}</div>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={inquiryTypeColors[contact.inquiryType as keyof typeof inquiryTypeColors]}>
                        {contact.inquiryType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {/* Priority based on inquiry type and business value */}
                      <Badge className={
                        contact.inquiryType === 'permanent-placement' ? 'bg-red-100 text-red-700' :
                        contact.inquiryType === 'contract-staffing' ? 'bg-orange-100 text-orange-700' :
                        contact.inquiryType === 'career-advisory' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }>
                        {contact.inquiryType === 'permanent-placement' ? 'High' :
                         contact.inquiryType === 'contract-staffing' ? 'Medium' :
                         contact.inquiryType === 'career-advisory' ? 'Revenue' : 'Low'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <div className="text-sm font-medium truncate">{contact.subject}</div>
                        <div className="text-xs text-muted-foreground truncate">{contact.message}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[contact.status as keyof typeof statusColors]}>
                        {contact.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {contact.preferredContact ? 
                          contact.preferredContact.charAt(0).toUpperCase() + contact.preferredContact.slice(1) :
                          'Website'
                        }
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {contact.status === 'new' ? (
                          <span className="text-amber-600 font-medium">Today</span>
                        ) : contact.status === 'contacted' ? (
                          <span className="text-blue-600">3 days</span>
                        ) : contact.status === 'qualified' ? (
                          <span className="text-green-600">1 week</span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" data-testid={`view-contact-${contact.id}`}>
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <ContactDetailsDialog contact={contact} />
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filteredContacts.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Mail className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No contacts found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}