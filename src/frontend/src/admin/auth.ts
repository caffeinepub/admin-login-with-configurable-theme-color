// Admin authentication utility
// Handles fixed-credential admin login with session persistence

const ADMIN_EMAIL = 'Akhandayogadana@gmail.com';
const ADMIN_PASSWORD = 'Akhand@2026';
const SESSION_KEY = 'admin_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface AdminSession {
  isAuthenticated: boolean;
  timestamp: number;
}

export function validateAdminCredentials(email: string, password: string): boolean {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export function createAdminSession(): void {
  const session: AdminSession = {
    isAuthenticated: true,
    timestamp: Date.now(),
  };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Failed to create admin session:', error);
  }
}

export function getAdminSession(): AdminSession | null {
  try {
    const sessionData = localStorage.getItem(SESSION_KEY);
    if (!sessionData) return null;

    const session: AdminSession = JSON.parse(sessionData);
    
    // Check if session has expired
    if (Date.now() - session.timestamp > SESSION_DURATION) {
      clearAdminSession();
      return null;
    }

    return session;
  } catch (error) {
    console.error('Failed to retrieve admin session:', error);
    return null;
  }
}

export function clearAdminSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear admin session:', error);
  }
}

export function isAdminAuthenticated(): boolean {
  const session = getAdminSession();
  return session?.isAuthenticated ?? false;
}

