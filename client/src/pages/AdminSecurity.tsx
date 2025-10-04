import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Shield, 
  Lock, 
  ArrowLeft,
  Users,
  AlertTriangle,
  CheckCircle,
  Key,
  Eye,
  Settings,
  Activity,
  FileText,
  RefreshCw,
  Smartphone
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useToast } from "@/hooks/use-toast";

interface SecurityData {
  overview: {
    activeUsers: number;
    failedLoginAttempts: number;
    securityIncidents: number;
    lastPasswordUpdate: string;
  };
  sessions: Array<{
    id: string;
    user: string;
    ipAddress: string;
    userAgent: string;
    lastActivity: string;
    status: string;
  }>;
  auditLog: Array<{
    id: string;
    user: string;
    action: string;
    resource: string;
    timestamp: string;
    ipAddress: string;
    result: string;
  }>;
  settings: {
    sessionTimeout: number;
    maxLoginAttempts: number;
    requireTwoFactor: boolean;
    passwordExpiryDays: number;
  };
}

export default function AdminSecurity() {
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [maxLoginAttempts, setMaxLoginAttempts] = useState(5);
  const [requireTwoFactor, setRequireTwoFactor] = useState(false);
  const [passwordExpiryDays, setPasswordExpiryDays] = useState(90);
  
  // Change password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // 2FA state
  const [show2FASetupDialog, setShow2FASetupDialog] = useState(false);
  const [show2FADisableDialog, setShow2FADisableDialog] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [twoFactorSecret, setTwoFactorSecret] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [disablePassword, setDisablePassword] = useState("");
  
  const { toast } = useToast();

  // Fetch security data
  const { data: securityData, isLoading, isError } = useQuery<SecurityData>({
    queryKey: ["/api/admin/security"],
    refetchInterval: 2 * 60 * 1000, // Refresh every 2 minutes
    retry: 3,
    retryDelay: 2000,
  });

  // Update security settings mutation
  const updateSettingsMutation = useMutation({
    mutationFn: async (settings: any) => {
      const response = await fetch('/api/admin/security/settings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update security settings');
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Settings updated",
        description: "Security settings have been saved successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Update failed",
        description: "Failed to update security settings. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: async (passwords: { currentPassword: string; newPassword: string }) => {
      const response = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(passwords),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to change password');
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Password changed",
        description: "Your password has been updated successfully.",
      });
      // Clear form
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    },
    onError: (error: any) => {
      toast({
        title: "Password change failed",
        description: error.message || "Failed to change password. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Setup 2FA mutation
  const setup2FAMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/admin/2fa/setup', {
        method: 'POST',
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error('Failed to setup 2FA');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      setQrCode(data.qrCode);
      setTwoFactorSecret(data.secret);
      setShow2FASetupDialog(true);
    },
    onError: () => {
      toast({
        title: "Setup failed",
        description: "Failed to setup 2FA. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Enable 2FA mutation
  const enable2FAMutation = useMutation({
    mutationFn: async ({ secret, token }: { secret: string; token: string }) => {
      const response = await fetch('/api/admin/2fa/enable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ secret, token }),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to enable 2FA');
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "2FA Enabled",
        description: "Two-factor authentication has been enabled successfully.",
      });
      setShow2FASetupDialog(false);
      setRequireTwoFactor(true);
      setVerificationCode("");
      setQrCode("");
      setTwoFactorSecret("");
      queryClient.invalidateQueries({ queryKey: ["/api/admin/security"] });
    },
    onError: (error: any) => {
      toast({
        title: "Verification failed",
        description: error.message || "Invalid verification code. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Disable 2FA mutation
  const disable2FAMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await fetch('/api/admin/2fa/disable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ password }),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to disable 2FA');
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "2FA Disabled",
        description: "Two-factor authentication has been disabled.",
      });
      setShow2FADisableDialog(false);
      setRequireTwoFactor(false);
      setDisablePassword("");
      queryClient.invalidateQueries({ queryKey: ["/api/admin/security"] });
    },
    onError: (error: any) => {
      toast({
        title: "Disable failed",
        description: error.message || "Failed to disable 2FA. Please check your password.",
        variant: "destructive",
      });
    }
  });

  // Handle loading and error states with fallback data
  if (isLoading && !securityData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  // Use fallback data if error occurs
  const fallbackData = {
    overview: {
      activeUsers: 0,
      failedLoginAttempts: 0,
      securityIncidents: 0,
      lastPasswordUpdate: 'Unknown'
    },
    sessions: [],
    auditLog: [],
    settings: {
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      requireTwoFactor: false,
      passwordExpiryDays: 90
    }
  };

  const data = securityData || fallbackData;
  const hasDataError = isError && !securityData;

  const handleSaveSettings = () => {
    updateSettingsMutation.mutate({
      sessionTimeout,
      maxLoginAttempts,
      requireTwoFactor,
      passwordExpiryDays
    });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast({
        title: "Validation error",
        description: "Please fill in all password fields.",
        variant: "destructive",
      });
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "New password and confirmation must match.",
        variant: "destructive",
      });
      return;
    }
    
    if (newPassword.length < 8) {
      toast({
        title: "Password too short",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      });
      return;
    }
    
    changePasswordMutation.mutate({
      currentPassword,
      newPassword
    });
  };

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
                <Shield className="w-8 h-8 text-primary" />
                Security Management
              </h1>
              <p className="text-muted-foreground mt-1">
                Monitor system security, user sessions, and access controls
              </p>
            </div>
          </div>
        </div>

        {/* Data Error Warning */}
        {hasDataError && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800">⚠️ Unable to load security data. Showing empty state.</p>
          </div>
        )}

        {/* Security Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                  <p className="text-2xl font-bold">{data.overview.activeUsers}</p>
                </div>
                <Users className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Failed Login Attempts</p>
                  <p className="text-2xl font-bold">{data.overview.failedLoginAttempts}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Security Incidents</p>
                  <p className="text-2xl font-bold">{data.overview.securityIncidents}</p>
                </div>
                <Shield className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Last Password Update</p>
                  <p className="text-sm font-medium">{data.overview.lastPasswordUpdate}</p>
                </div>
                <Key className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Change Password */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Change Password
              </CardTitle>
              <CardDescription>
                Update your admin account password
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    data-testid="input-current-password"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    data-testid="input-new-password"
                  />
                  <p className="text-xs text-muted-foreground">
                    Minimum 8 characters
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    data-testid="input-confirm-password"
                  />
                </div>
                
                <Button 
                  type="submit"
                  disabled={changePasswordMutation.isPending}
                  className="w-full"
                  data-testid="button-change-password"
                >
                  {changePasswordMutation.isPending ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Changing Password...
                    </>
                  ) : (
                    <>
                      <Key className="w-4 h-4 mr-2" />
                      Change Password
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Configure system security parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                <Input
                  id="session-timeout"
                  type="number"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(parseInt(e.target.value))}
                  min="5"
                  max="480"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
                <Input
                  id="max-login-attempts"
                  type="number"
                  value={maxLoginAttempts}
                  onChange={(e) => setMaxLoginAttempts(parseInt(e.target.value))}
                  min="3"
                  max="10"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password-expiry">Password Expiry (days)</Label>
                <Input
                  id="password-expiry"
                  type="number"
                  value={passwordExpiryDays}
                  onChange={(e) => setPasswordExpiryDays(parseInt(e.target.value))}
                  min="30"
                  max="365"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1 flex-1">
                  <Label htmlFor="two-factor">Require Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">
                    {requireTwoFactor 
                      ? "Google Authenticator 2FA is enabled for your account" 
                      : "Add an extra layer of security with Google Authenticator"}
                  </p>
                </div>
                <Switch
                  id="two-factor"
                  checked={requireTwoFactor}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setup2FAMutation.mutate();
                    } else {
                      setShow2FADisableDialog(true);
                    }
                  }}
                  data-testid="switch-two-factor"
                />
              </div>
              
              <Button 
                onClick={handleSaveSettings}
                disabled={updateSettingsMutation.isPending}
                className="w-full"
              >
                {updateSettingsMutation.isPending ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Save Settings
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Active Sessions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Active Sessions
              </CardTitle>
              <CardDescription>
                Monitor current user sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.sessions.length > 0 ? (
                  data.sessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-sm">{session.user}</p>
                          <p className="text-xs text-muted-foreground">{session.ipAddress}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={session.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {session.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{session.lastActivity}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No active sessions</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit Log */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Security Audit Log
            </CardTitle>
            <CardDescription>
              Recent security-related activities and access attempts
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Result</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.auditLog.map((log) => (
                  <TableRow key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <TableCell>
                      <span className="font-medium">{log.user}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{log.action}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{log.resource}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-mono">{log.ipAddress}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={
                        log.result === 'success' ? 'bg-green-100 text-green-800' :
                        log.result === 'failed' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }>
                        {log.result}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{log.timestamp}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {data.auditLog.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No audit log entries found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 2FA Setup Dialog */}
      <Dialog open={show2FASetupDialog} onOpenChange={setShow2FASetupDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              Enable Two-Factor Authentication
            </DialogTitle>
            <DialogDescription>
              Scan the QR code with Google Authenticator or enter the code manually
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {qrCode && (
              <div className="flex flex-col items-center space-y-4">
                <img 
                  src={qrCode} 
                  alt="2FA QR Code" 
                  className="w-48 h-48 border-2 border-border rounded-lg"
                  data-testid="img-qr-code"
                />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Or enter this code manually:</p>
                  <code className="text-xs bg-muted px-2 py-1 rounded font-mono" data-testid="text-secret-code">
                    {twoFactorSecret}
                  </code>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="verification-code">Enter verification code from your app</Label>
              <InputOTP 
                maxLength={6} 
                value={verificationCode}
                onChange={setVerificationCode}
                data-testid="input-otp-code"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShow2FASetupDialog(false);
                setQrCode("");
                setTwoFactorSecret("");
                setVerificationCode("");
              }}
              data-testid="button-cancel-2fa"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (verificationCode.length === 6) {
                  enable2FAMutation.mutate({ 
                    secret: twoFactorSecret, 
                    token: verificationCode 
                  });
                }
              }}
              disabled={verificationCode.length !== 6 || enable2FAMutation.isPending}
              data-testid="button-verify-2fa"
            >
              {enable2FAMutation.isPending ? "Verifying..." : "Verify & Enable"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 2FA Disable Dialog */}
      <Dialog open={show2FADisableDialog} onOpenChange={setShow2FADisableDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Disable Two-Factor Authentication
            </DialogTitle>
            <DialogDescription>
              Enter your password to disable 2FA. This will reduce your account security.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="disable-password">Current Password</Label>
              <Input
                id="disable-password"
                type="password"
                value={disablePassword}
                onChange={(e) => setDisablePassword(e.target.value)}
                placeholder="Enter your password"
                data-testid="input-disable-password"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShow2FADisableDialog(false);
                setDisablePassword("");
              }}
              data-testid="button-cancel-disable-2fa"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (disablePassword) {
                  disable2FAMutation.mutate(disablePassword);
                }
              }}
              disabled={!disablePassword || disable2FAMutation.isPending}
              data-testid="button-confirm-disable-2fa"
            >
              {disable2FAMutation.isPending ? "Disabling..." : "Disable 2FA"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}