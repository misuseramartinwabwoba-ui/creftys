export type UserRole = 'seeker' | 'broker' | 'agency' | 'admin' | 'private_owner';

export function getDashboardRoute(role: UserRole | string): string {
  switch (role) {
    case 'seeker': return '/dashboard';
    case 'broker': return '/broker/dashboard';
    case 'agency': return '/agency/dashboard';
    case 'private_owner': return '/owner/dashboard';
    case 'admin': return '/admin';
    default: return '/dashboard';
  }
}

export function getPrimaryCtaLabel(role: UserRole | string): string {
  switch (role) {
    case 'seeker': return 'Saved Homes';
    case 'broker':
    case 'agency':
    case 'private_owner': return 'List Property';
    default: return 'Dashboard';
  }
}

// Session management mocks (frontend-only)
let mockSession: { user: any; isAuthenticated: boolean } = { user: null, isAuthenticated: false };

export function getSession() {
  return mockSession;
}

export function setSession(user: any, isAuthenticated: boolean = true) {
  mockSession = { user, isAuthenticated };
}

export function clearSession() {
  mockSession = { user: null, isAuthenticated: false };
}

export function getRoleBadge(role: string) {
  const badges: Record<string, string> = {
    seeker: 'Property Seeker',
    broker: 'Licensed Broker',
    agency: 'Real Estate Agency',
    admin: 'Platform Admin',
    private_owner: 'Private Owner',
  };
  return badges[role] || 'User';
}
