
import { Navigate, Route, Routes } from 'react-router';
import { authRoutes } from './auth-routes';

/**
 * Handles all authentication related routes.
 * This component is mounted at /auth/* in the main application router.
 */
export function AuthRouting() {
  return (
    <Routes>
      {/* Default authentication page */}
      <Route index element={<Navigate to="sign-in" replace />} />

      {authRoutes.map((route) => {
        // Remove the "auth/" prefix from the route path
        const basePath = route.path?.replace(/^auth\//, '') || '';

        return (
          <Route
            key={route.path}
            path={basePath}
            element={route.element}
          >
            {route.children?.map((childRoute) => (
              <Route
                key={childRoute.path}
                path={childRoute.path}
                element={childRoute.element}
              />
            ))}
          </Route>
        );
      })}
    </Routes>
  );
}
