
import { Navigate, Outlet } from 'react-router';

import { useAuth } from './context/auth-context';
import { ScreenLoader } from '@/components/common/screen-loader';

export const RequireAuth = () => {
  const { loading } = useAuth();

  const isAuthenticated =
    localStorage.getItem('demo_authenticated') === 'true';

  if (loading) {
    return <ScreenLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  return <Outlet />;
};
