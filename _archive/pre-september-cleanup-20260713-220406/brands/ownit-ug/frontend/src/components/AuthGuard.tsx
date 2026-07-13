import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

interface AuthGuardProps {
  children: JSX.Element;
  roles?: string[];
}

export function AuthGuard({ children, roles }: AuthGuardProps) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}