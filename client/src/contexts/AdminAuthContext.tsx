import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocation } from 'wouter';

interface AdminAuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

interface AdminAuthProviderProps {
  children: ReactNode;
}

export function AdminAuthProvider({ children }: AdminAuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [, navigate] = useLocation();

  const checkAuth = async (): Promise<boolean> => {
    try {
      // Try to access a protected admin endpoint to verify authentication
      const response = await fetch('/api/admin/analytics', {
        credentials: 'include',
      });

      const authenticated = response.ok;
      setIsAuthenticated(authenticated);
      return authenticated;
    } catch (error) {
      console.error('Auth check failed:', error);
      setIsAuthenticated(false);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Get CSRF token for logout
      const csrfResponse = await fetch('/api/csrf-token', {
        credentials: 'include'
      });
      
      if (csrfResponse.ok) {
        const { token } = await csrfResponse.json();
        
        // Call logout endpoint
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: {
            'X-CSRF-Token': token
          },
          credentials: 'include',
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local auth state and redirect
      setIsAuthenticated(false);
      navigate('/admin/login');
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      // Only check auth if we're on an admin route
      const isAdminRoute = window.location.pathname.startsWith('/admin');

      if (!isAdminRoute) {
        // Not on an admin route, skip auth check
        setIsLoading(false);
        setIsAuthenticated(false);
        return;
      }

      setIsLoading(true);
      await checkAuth();
      setIsLoading(false);
    };

    initAuth();
  }, []);

  return (
    <AdminAuthContext.Provider value={{
      isAuthenticated,
      isLoading,
      logout,
      checkAuth
    }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}