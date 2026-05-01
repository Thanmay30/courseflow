import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import type { Role } from '../api/types';

type Props = {
  allow: Role;
};

/**
 * Restricts a route subtree to users with a specific role. Should be used
 * inside a ProtectedRoute so unauthenticated users have already been
 * redirected. Wrong-role users are bounced back to /dashboard.
 */
export function RoleRoute({ allow }: Props) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allow) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
