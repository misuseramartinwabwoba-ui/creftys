export type UserRole = 'user' | 'agent' | 'owner';

export interface UserSession {
  phone: string;
  name: string;
  role: UserRole;
  trustLevel: string;
}

export function getSession(): UserSession | null {
  try {
    const stored = localStorage.getItem('ownit-user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function setSession(session: UserSession): void {
  localStorage.setItem('ownit-user', JSON.stringify(session));
  localStorage.setItem('ownit-agent-phone', session.phone);
  localStorage.setItem('ownit-agent-name', session.name);
}

export function clearSession(): void {
  localStorage.removeItem('ownit-user');
  localStorage.removeItem('ownit-agent-phone');
  localStorage.removeItem('ownit-agent-name');
}

export function getRoleBadge(role: UserRole): { label: string; color: string } {
  switch (role) {
    case 'agent': return { label: 'Agent', color: 'bg-blue-100 text-blue-700' };
    case 'owner': return { label: 'Owner/Seller', color: 'bg-amber-100 text-amber-700' };
    default: return { label: 'User', color: 'bg-slate-100 text-slate-600' };
  }
}
