import React from 'react';
import { isAdminAuthenticated } from '../admin/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';

interface AdminRouteGuardProps {
  children: React.ReactNode;
  onNavigateToLogin: () => void;
}

export function AdminRouteGuard({ children, onNavigateToLogin }: AdminRouteGuardProps) {
  const isAuthenticated = isAdminAuthenticated();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
        <Card className="w-full max-w-md shadow-medium">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-2">
              <ShieldAlert className="w-6 h-6 text-destructive" />
            </div>
            <CardTitle className="text-2xl">Access Denied</CardTitle>
            <CardDescription>
              You need to be logged in as an administrator to access this page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={onNavigateToLogin} className="w-full" size="lg">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}

