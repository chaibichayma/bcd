
import { Navigate, Route, Routes } from 'react-router';

import { AuthRouting } from '@/auth/auth-routing';
import { RequireAuth } from '@/auth/require-auth';
import { AdminLayout } from '@/bcd/app/layouts/admin/AdminLayout';
import { ErrorRouting } from '@/errors/error-routing';

import BCDDashboardPage from '@/bcd/features/dashboard/pages/DashboardPage';
import DashboardAudiencePage from '@/bcd/features/dashboard/pages/dashboard-audience-page';

import RequestsPage from '@/bcd/features/requests/RequestsPage';
import StructuresPage from '@/bcd/features/structures/StructuresPage';
import DuplicatesPage from '@/bcd/features/duplicates/DuplicatesPage';
import ImportPage from '@/bcd/features/import/ImportPage';
import ExportsPage from '@/bcd/features/exports/ExportsPage';
import AccountsPage from '@/bcd/features/accounts/pages/AccountsPage';
import AccountDetailsPage from '@/bcd/features/accounts/pages/account-details-page';
import RequestDetailsPage from '@/bcd/features/requests/RequestDetailsPage';
import { OrganizationRequestsPage } from '../bcd/features/organization/organization-requests-page';

export function AppRoutingSetup() {
  return (
    <Routes>

      {/* Authentication */}
      <Route path="/auth/*" element={<AuthRouting />} />

      {/* Error pages */}
      <Route path="/error/*" element={<ErrorRouting />} />

      {/* Protected BCD application */}
      <Route element={<RequireAuth />}>

        <Route path="/bcd" element={<AdminLayout />}>

          {/* Default page */}
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {/* Business dashboard */}
          <Route
            path="dashboard"
            element={<BCDDashboardPage />}
          />

          {/* Audience dashboard */}
          <Route
            path="dashboard/audience"
            element={<DashboardAudiencePage />}
          />

          <Route path="accounts" element={<AccountsPage />} />

          <Route path="structures" element={<StructuresPage />} />
          <Route path="duplicates" element={<DuplicatesPage />} />
          <Route path="import" element={<ImportPage />} />
          <Route path="exports" element={<ExportsPage />} />
          <Route
  path="accounts/:id"
  element={<AccountDetailsPage />}
/>

<Route path="requests" element={<RequestsPage />} />
<Route path="requests/:id" element={<RequestDetailsPage />} />
<Route
  path="events/requests"
  element={<OrganizationRequestsPage />}
/>

        </Route>

      </Route>

      {/* Root redirect */}
      <Route
        path="/"
        element={<Navigate to="/bcd/dashboard" replace />}
      />

      {/* 404 */}
      <Route
        path="*"
        element={<Navigate to="/error/404" replace />}
      />

    </Routes>
  );
}
