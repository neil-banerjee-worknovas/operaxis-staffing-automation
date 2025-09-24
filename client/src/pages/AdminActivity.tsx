import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Activity,
  Search, 
  Filter, 
  ArrowLeft,
  Clock,
  User,
  Eye,
  Edit,
  Trash,
  Download,
  Plus,
  AlertCircle,
  CheckCircle,
  Calendar,
  Globe,
  Server,
  FileText,
  Users,
  Briefcase,
  Mail,
  Brain,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface ActivityLog {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  actor: string;
  metadata: {
    oldValue?: any;
    newValue?: any;
    userAgent?: string;
    ipAddress?: string;
    details?: string;
  };
  description: string;
  createdAt: Date;
}

const entityTypeIcons = {
  contact: Mail,
  enrollment: Users,
  job: Briefcase,
  optimizer_scan: Brain,
  job_application: FileText,
  user: User,
  system: Server
};

const entityTypeColors = {
  contact: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  enrollment: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  job: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  optimizer_scan: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  job_application: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
  user: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
  system: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
};

const actionIcons = {
  created: Plus,
  updated: Edit,
  status_changed: CheckCircle,
  downloaded: Download,
  viewed: Eye,
  deleted: Trash,
  login: User,
  logout: User
};

const actionColors = {
  created: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  updated: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  status_changed: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  downloaded: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  viewed: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
  deleted: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  login: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  logout: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
};

const ActivityCard = ({ activity, expanded, onToggle }: { 
  activity: ActivityLog; 
  expanded: boolean; 
  onToggle: () => void; 
}) => {
  const EntityIcon = entityTypeIcons[activity.entityType as keyof typeof entityTypeIcons] || FileText;
  const ActionIcon = actionIcons[activity.action as keyof typeof actionIcons] || Activity;
  
  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date(date));
  };

  const formatDifference = (oldValue: any, newValue: any) => {
    if (typeof oldValue === 'string' && typeof newValue === 'string') {
      return (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-red-600 dark:text-red-400">FROM:</span>
            <code className="text-xs bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">{oldValue}</code>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-green-600 dark:text-green-400">TO:</span>
            <code className="text-xs bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">{newValue}</code>
          </div>
        </div>
      );
    }
    
    return (
      <div className="space-y-2">
        <div>
          <span className="text-xs text-red-600 dark:text-red-400">Previous:</span>
          <pre className="text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded mt-1 overflow-auto">
            {JSON.stringify(oldValue, null, 2)}
          </pre>
        </div>
        <div>
          <span className="text-xs text-green-600 dark:text-green-400">Current:</span>
          <pre className="text-xs bg-green-50 dark:bg-green-900/20 p-2 rounded mt-1 overflow-auto">
            {JSON.stringify(newValue, null, 2)}
          </pre>
        </div>
      </div>
    );
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4 flex-1">
            <div className="flex items-center space-x-2">
              <EntityIcon className="w-4 h-4 text-muted-foreground" />
              <ActionIcon className="w-4 h-4 text-muted-foreground" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <Badge className={entityTypeColors[activity.entityType as keyof typeof entityTypeColors] || "bg-gray-100 text-gray-800"}>
                  {activity.entityType.replace('_', ' ')}
                </Badge>
                <Badge className={actionColors[activity.action as keyof typeof actionColors] || "bg-gray-100 text-gray-800"}>
                  {activity.action.replace('_', ' ')}
                </Badge>
                <span className="text-xs text-muted-foreground">by {activity.actor}</span>
              </div>
              
              <p className="text-sm text-foreground mb-2">{activity.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimestamp(activity.createdAt)}</span>
                  </div>
                  {activity.metadata.ipAddress && (
                    <div className="flex items-center space-x-1">
                      <Globe className="w-3 h-3" />
                      <span>{activity.metadata.ipAddress}</span>
                    </div>
                  )}
                </div>
                
                {(activity.metadata.oldValue || activity.metadata.newValue || activity.metadata.userAgent || activity.metadata.details) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onToggle}
                    className="h-6 px-2"
                    data-testid={`button-toggle-details-${activity.id}`}
                  >
                    <span className="text-xs mr-1">Details</span>
                    {expanded ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {expanded && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-border"
          >
            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-medium text-muted-foreground mb-2">Entity Details</h4>
                <div className="text-xs space-y-1">
                  <div><span className="font-medium">ID:</span> {activity.entityId}</div>
                  <div><span className="font-medium">Type:</span> {activity.entityType}</div>
                </div>
              </div>

              {(activity.metadata.oldValue || activity.metadata.newValue) && (
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-2">Changes</h4>
                  {formatDifference(activity.metadata.oldValue, activity.metadata.newValue)}
                </div>
              )}

              {activity.metadata.details && (
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-2">Additional Details</h4>
                  <p className="text-xs bg-muted p-2 rounded">{activity.metadata.details}</p>
                </div>
              )}

              {activity.metadata.userAgent && (
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-2">User Agent</h4>
                  <code className="text-xs bg-muted p-2 rounded block overflow-auto">
                    {activity.metadata.userAgent}
                  </code>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
};

export default function AdminActivity() {
  const [searchTerm, setSearchTerm] = useState("");
  const [entityTypeFilter, setEntityTypeFilter] = useState<string>("all");
  const [actionFilter, setActionFilter] = useState<string>("all");
  const [actorFilter, setActorFilter] = useState<string>("all");
  const [expandedActivities, setExpandedActivities] = useState<Set<string>>(new Set());

  const { data: activities, isLoading, error } = useQuery<ActivityLog[]>({
    queryKey: ["/api/admin/activity-logs", { 
      search: searchTerm, 
      entityType: entityTypeFilter, 
      action: actionFilter, 
      actor: actorFilter 
    }],
    refetchInterval: 5000, // Real-time updates every 5 seconds
  });

  const toggleActivityExpansion = (activityId: string) => {
    setExpandedActivities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(activityId)) {
        newSet.delete(activityId);
      } else {
        newSet.add(activityId);
      }
      return newSet;
    });
  };

  // Filter activities based on search and filters
  const filteredActivities = activities?.filter(activity => {
    const matchesSearch = !searchTerm || 
      activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.entityType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.action.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEntityType = entityTypeFilter === "all" || activity.entityType === entityTypeFilter;
    const matchesAction = actionFilter === "all" || activity.action === actionFilter;
    const matchesActor = actorFilter === "all" || activity.actor === actorFilter;
    
    return matchesSearch && matchesEntityType && matchesAction && matchesActor;
  });

  // Group activities by date
  const groupedActivities = filteredActivities?.reduce((groups, activity) => {
    const date = new Date(activity.createdAt).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(activity);
    return groups;
  }, {} as Record<string, ActivityLog[]>);

  // Get unique values for filters
  const uniqueEntityTypes = Array.from(new Set(activities?.map(a => a.entityType) || []));
  const uniqueActions = Array.from(new Set(activities?.map(a => a.action) || []));
  const uniqueActors = Array.from(new Set(activities?.map(a => a.actor) || []));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>Error Loading Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Unable to load activity logs. Please try again later.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="ghost" size="sm" data-testid="button-back">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Activity Logs</h1>
                <p className="text-muted-foreground mt-1">
                  Monitor all admin activities and system events in real-time
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">
                <Activity className="w-3 h-3 mr-1" />
                Live Updates
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {filteredActivities?.length || 0} Activities
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Filters & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search activities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Entity Type</label>
                <Select value={entityTypeFilter} onValueChange={setEntityTypeFilter}>
                  <SelectTrigger data-testid="select-entity-type">
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {uniqueEntityTypes.map(type => (
                      <SelectItem key={type} value={type}>
                        {type.replace('_', ' ')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Action</label>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger data-testid="select-action">
                    <SelectValue placeholder="All actions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    {uniqueActions.map(action => (
                      <SelectItem key={action} value={action}>
                        {action.replace('_', ' ')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Actor</label>
                <Select value={actorFilter} onValueChange={setActorFilter}>
                  <SelectTrigger data-testid="select-actor">
                    <SelectValue placeholder="All actors" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actors</SelectItem>
                    {uniqueActors.map(actor => (
                      <SelectItem key={actor} value={actor}>
                        {actor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button 
                  variant="secondary" 
                  onClick={() => {
                    setSearchTerm("");
                    setEntityTypeFilter("all");
                    setActionFilter("all");
                    setActorFilter("all");
                  }}
                  className="w-full"
                  data-testid="button-clear-filters"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <div className="space-y-6">
          {groupedActivities && Object.keys(groupedActivities).length > 0 ? (
            Object.entries(groupedActivities)
              .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
              .map(([date, dateActivities]) => (
                <div key={date}>
                  <div className="flex items-center space-x-4 mb-4">
                    <h2 className="text-lg font-semibold text-foreground">{date}</h2>
                    <Separator className="flex-1" />
                    <Badge variant="secondary" className="text-xs">
                      {dateActivities.length} activities
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {dateActivities
                      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                      .map((activity) => (
                        <motion.div
                          key={activity.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ActivityCard
                            activity={activity}
                            expanded={expandedActivities.has(activity.id)}
                            onToggle={() => toggleActivityExpansion(activity.id)}
                          />
                        </motion.div>
                      ))}
                  </div>
                </div>
              ))
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No Activity Found</h3>
                <p className="text-muted-foreground">
                  {activities?.length === 0 
                    ? "No activity logs have been recorded yet."
                    : "No activities match your current filters."}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}