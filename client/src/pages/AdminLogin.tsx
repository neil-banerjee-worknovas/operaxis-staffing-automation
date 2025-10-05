import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff,
  Shield,
  AlertTriangle,
  Smartphone
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [requiresTwoFactor, setRequiresTwoFactor] = useState(false);
  const [requires2FASetup, setRequires2FASetup] = useState(false);
  const [userId, setUserId] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [twoFactorSecret, setTwoFactorSecret] = useState("");
  const { toast } = useToast();
  const { isAuthenticated, checkAuth } = useAdminAuth();
  const [, navigate] = useLocation();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      // Get CSRF token first
      const csrfResponse = await fetch("/api/csrf-token", {
        credentials: "include"
      });
      
      if (!csrfResponse.ok) {
        throw new Error("Failed to get CSRF token");
      }
      
      const { token } = await csrfResponse.json();

      // Submit login
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": token
        },
        credentials: "include",
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      // Check if 2FA setup is required (mandatory for all admins)
      if (result.requires2FASetup) {
        setUserId(result.userId);
        // Immediately trigger 2FA setup
        await initiate2FASetup(result.userId);
        return;
      }

      // Check if 2FA verification is required
      if (result.requiresTwoFactor) {
        setRequiresTwoFactor(true);
        setUserId(result.userId);
        setIsLoading(false);
        toast({
          title: "Two-Factor Authentication Required",
          description: "Please enter the code from your authenticator app.",
        });
        return;
      }

      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard!",
      });

      // Small delay to ensure session cookie is processed by browser
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Re-check authentication and navigate
      const authResult = await checkAuth();
      if (authResult) {
        navigate("/admin");
      } else {
        // If auth check fails, try once more with longer delay
        console.log("First auth check failed, retrying...");
        await new Promise(resolve => setTimeout(resolve, 500));
        const secondAuthResult = await checkAuth();
        if (secondAuthResult) {
          navigate("/admin");
        } else {
          toast({
            title: "Authentication Error",
            description: "Login succeeded but session verification failed. Please try again.",
            variant: "destructive",
          });
        }
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast({
        title: "Login failed",
        description: error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const initiate2FASetup = async (userId: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/2fa/forced-setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Send cookies including setup_token
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to initiate 2FA setup");
      }

      setQrCodeUrl(result.qrCode);
      setTwoFactorSecret(result.secret);
      setRequires2FASetup(true);
      setIsLoading(false);
      
      toast({
        title: "2FA Setup Required",
        description: "Please scan the QR code with Google Authenticator to enable two-factor authentication.",
      });
    } catch (error: any) {
      console.error("2FA setup error:", error);
      toast({
        title: "Setup failed",
        description: error.message || "Failed to initiate 2FA setup. Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  const completeForcedSetup = async () => {
    if (twoFactorCode.length !== 6) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/2fa/complete-forced-setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ 
          secret: twoFactorSecret,
          token: twoFactorCode 
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Setup failed");
      }

      toast({
        title: "2FA Enabled Successfully",
        description: "Two-factor authentication is now enabled. Logging you in...",
      });

      // Small delay to ensure session cookie is processed
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Re-check authentication and navigate
      const authResult = await checkAuth();
      if (authResult) {
        navigate("/admin");
      } else {
        toast({
          title: "Authentication Error",
          description: "2FA enabled but session verification failed. Please try logging in again.",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("2FA setup completion error:", error);
      toast({
        title: "Setup failed",
        description: error.message || "Invalid verification code. Please try again.",
        variant: "destructive",
      });
      setTwoFactorCode("");
    } finally {
      setIsLoading(false);
    }
  };

  const onVerify2FA = async () => {
    if (twoFactorCode.length !== 6) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/login/verify-2fa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ 
          userId, 
          token: twoFactorCode 
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Verification failed");
      }

      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard!",
      });

      // Small delay to ensure session cookie is processed by browser
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Re-check authentication and navigate
      const authResult = await checkAuth();
      if (authResult) {
        navigate("/admin");
      } else {
        toast({
          title: "Authentication Error",
          description: "Login succeeded but session verification failed. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("2FA verification error:", error);
      toast({
        title: "Verification failed",
        description: error.message || "Invalid verification code. Please try again.",
        variant: "destructive",
      });
      setTwoFactorCode("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-lg">
          <CardHeader className="space-y-1 text-center">
            <Link href="/">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <img 
                  src="/worknovas-logo.png" 
                  alt="WorkNovas Technologies" 
                  className="h-12 w-auto"
                />
                <span className="font-bold text-xl text-ink">WorkNovas Technologies</span>
              </div>
            </Link>
            <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
              {requires2FASetup ? (
                <>
                  <AlertTriangle className="w-6 h-6 text-orange-500" />
                  Security Setup Required
                </>
              ) : requiresTwoFactor ? (
                <>
                  <Smartphone className="w-6 h-6 text-primary" />
                  Two-Factor Authentication
                </>
              ) : (
                <>
                  <Shield className="w-6 h-6 text-primary" />
                  Admin Login
                </>
              )}
            </CardTitle>
            <CardDescription>
              {requires2FASetup 
                ? "Two-factor authentication is mandatory for all admins. Set it up now to continue."
                : requiresTwoFactor 
                  ? "Enter the 6-digit code from your authenticator app"
                  : "Enter your credentials to access the admin dashboard"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {requires2FASetup ? (
              // Forced 2FA Setup UI
              <div className="space-y-6">
                <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
                  <p className="text-sm text-orange-800 dark:text-orange-300">
                    <strong>Security Policy:</strong> All admin accounts must have two-factor authentication enabled.
                  </p>
                </div>

                {qrCodeUrl && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-sm font-medium mb-3">Step 1: Scan this QR code with Google Authenticator</p>
                      <div className="flex justify-center p-4 bg-white rounded-lg">
                        <img 
                          src={qrCodeUrl} 
                          alt="2FA QR Code" 
                          className="w-48 h-48"
                          data-testid="img-qr-code"
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Or enter this code manually:</p>
                      <code className="text-xs bg-muted px-3 py-1 rounded font-mono" data-testid="text-secret">
                        {twoFactorSecret}
                      </code>
                    </div>

                    <div className="text-center space-y-3">
                      <Label className="text-sm font-medium">
                        Step 2: Enter the 6-digit code from your app
                      </Label>
                      <div className="flex justify-center">
                        <InputOTP 
                          maxLength={6} 
                          value={twoFactorCode}
                          onChange={setTwoFactorCode}
                          data-testid="input-otp-setup"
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
                  </div>
                )}

                <Button 
                  className="w-full" 
                  onClick={completeForcedSetup}
                  disabled={twoFactorCode.length !== 6 || isLoading}
                  data-testid="button-complete-setup"
                >
                  {isLoading ? "Enabling 2FA..." : "Enable 2FA & Login"}
                </Button>
              </div>
            ) : requiresTwoFactor ? (
              // 2FA Verification UI
              <div className="space-y-6">
                <div className="text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Smartphone className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">
                      Enter the 6-digit code from Google Authenticator
                    </Label>
                  </div>
                  <div className="flex justify-center">
                    <InputOTP 
                      maxLength={6} 
                      value={twoFactorCode}
                      onChange={setTwoFactorCode}
                      data-testid="input-otp-login"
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

                <div className="space-y-2">
                  <Button 
                    className="w-full" 
                    onClick={onVerify2FA}
                    disabled={twoFactorCode.length !== 6 || isLoading}
                    data-testid="button-verify-login"
                  >
                    {isLoading ? "Verifying..." : "Verify & Sign In"}
                  </Button>
                  <Button 
                    variant="ghost"
                    className="w-full" 
                    onClick={() => {
                      setRequiresTwoFactor(false);
                      setUserId("");
                      setTwoFactorCode("");
                    }}
                    disabled={isLoading}
                    data-testid="button-back-to-login"
                  >
                    ← Back to Login
                  </Button>
                </div>
              </div>
            ) : (
              // Login Form UI
              <>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Username</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input
                                {...field}
                                type="text"
                                placeholder="Enter your username"
                                className="pl-10"
                                disabled={isLoading}
                                data-testid="input-username"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input
                                {...field}
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="pl-10 pr-10"
                                disabled={isLoading}
                                data-testid="input-password"
                              />
                              <button
                                type="button"
                                className="absolute right-1 top-1 h-8 w-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted rounded-sm transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={isLoading}
                                data-testid="button-show-password"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                              >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={isLoading}
                      data-testid="button-login"
                    >
                      {isLoading ? "Signing in..." : "Sign In"}
                    </Button>
                  </form>
                </Form>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    <span>Admin access only</span>
                  </div>
                </div>

                <div className="text-center">
                  <Link href="/">
                    <Button variant="ghost" size="sm">
                      ← Back to WorkNovas Technologies
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}