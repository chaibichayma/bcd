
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
import { NetworkingEventsPage } from '../bcd/features/events/pages/networking-events-page';
import { NetworkingEventDetailsPage } from '../bcd/features/events/pages/networking-event-details-page';
import { MemberContentPage } from '../bcd/features/member-content/pages/member-content-page';
import { NewsPage } from '../bcd/features/news/pages/news-page';
import { NewNewsPage } from '../bcd/features/news/pages/new-news-page';
import { CarouselPage } from '../bcd/features/carousel/pages/carousel-page';
import { NewCarouselSlidePage } from '../bcd/features/carousel/pages/new-carousel-slide-page';
import { MediaPage } from '../bcd/features/media/pages/media-page';
import { MessageModerationPage } from '../bcd/features/messages/pages/message-moderation-page';
import { ContactMessagesPage } from '../bcd/features/messages-contact/pages/contact-messages-page';
import { DiffusionGeneralePage } from '../bcd/features/Diffusion_generale/pages/diffusion-generale-page';
import { ReferentialsPage } from '../bcd/features/referentiels/pages/referentials-page';
import { EmailTemplateEditPage } from '../bcd/features/Modeles_email/pages/email-template-edit-page';
import { EmailTemplatesPage } from '../bcd/features/Modeles_email/pages/email-templates-page';
import { SeoPage } from '../bcd/features/referencement/pages/seo-page';
import { SeoEditPage } from '../bcd/features/referencement/pages/seo-edit-page';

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
<Route
  path="/bcd/events/networking"
  element={<NetworkingEventsPage />}
/>

<Route
  path="/bcd/events/networking/:id"
  element={<NetworkingEventDetailsPage />}
/>

<Route
  path="/bcd/member-content"
  element={<MemberContentPage />}
/>

<Route
  path="/bcd/news"
  element={<NewsPage />}
/>

<Route
  path="/bcd/news/new"
  element={<NewNewsPage />}
/>
<Route path="carousel" element={<CarouselPage />} />
<Route path="carousel/new" element={<NewCarouselSlidePage />} />
<Route path="media" element={<MediaPage />} />
<Route
  path="messages/moderation"
  element={<MessageModerationPage />}
/>

<Route
  path="/bcd/messages/contact"
  element={<ContactMessagesPage />}
/>

<Route
  path="/bcd/messages/broadcast"
  element={<DiffusionGeneralePage />}
/>

<Route
  path="/bcd/settings/referentials"
  element={<ReferentialsPage />}
/>

<Route
  path="/bcd/settings/email-templates"
  element={<EmailTemplatesPage />}
/>

<Route
  path="/bcd/settings/email-templates/:templateId"
  element={<EmailTemplateEditPage />}
/>

<Route path="/bcd/settings/seo" element={<SeoPage />} />
<Route path="/bcd/settings/seo/:seoId/edit" element={<SeoEditPage />} />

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
