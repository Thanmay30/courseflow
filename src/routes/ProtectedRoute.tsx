import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import { LoadingState } from '../components/feedback/LoadingState';

/**
 * Blocks unauthenticated users from a route subtree. While auth state is
 * still loading we show a spinner instead of bouncing the user, so a
 * page refresh on a protected page does not flicker through /login.
 */
export function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingState label="Checking your session" />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
