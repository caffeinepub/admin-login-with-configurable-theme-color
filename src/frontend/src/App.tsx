import React, { useEffect, useState } from 'react';
import { AdminLogin } from './pages/AdminLogin';
import { AdminThemeSettings } from './pages/AdminThemeSettings';
import { AdminRouteGuard } from './components/AdminRouteGuard';
import { isAdminAuthenticated } from './admin/auth';
import { useGetThemeColor } from './hooks/useQueries';
import { applyThemeColor } from './theme/applyThemeColor';

type View = 'login' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('login');
  const { data: themeColor } = useGetThemeColor();

  // Apply theme color on load
  useEffect(() => {
    if (themeColor && themeColor !== 'blue') {
      // If it's a hex color, apply it
      if (themeColor.startsWith('#')) {
        applyThemeColor(themeColor);
      }
    }
  }, [themeColor]);

  // Check authentication on mount
  useEffect(() => {
    if (isAdminAuthenticated()) {
      setCurrentView('settings');
    } else {
      setCurrentView('login');
    }
  }, []);

  const handleLoginSuccess = () => {
    setCurrentView('settings');
  };

  const handleLogout = () => {
    setCurrentView('login');
  };

  const handleNavigateToLogin = () => {
    setCurrentView('login');
  };

  if (currentView === 'login') {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <AdminRouteGuard onNavigateToLogin={handleNavigateToLogin}>
      <AdminThemeSettings onLogout={handleLogout} />
    </AdminRouteGuard>
  );
}

