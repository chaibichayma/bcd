
import { Navigate, Route, Routes } from 'react-router';

import { RequireAuth } from '@/auth/require-auth';
import { AdminLayout } from '@/bcd/app/layouts/admin/AdminLayout';
import { ErrorRouting } from '@/errors/error-routing';

// Authentication pages
import { SignInPage } from '../bcd/features/auth/pages/SignInPage';
import { ForgotPasswordPage } from '../bcd/features/auth/pages/ForgotPasswordPage';
import { EmailSentPage } from '../bcd/features/auth/pages/EmailSentPage';
import { ResetPasswordPage } from '../bcd/features/auth/pages/ResetPasswordPage';
import { PasswordUpdatedPage } from '../bcd/features/auth/pages/PasswordUpdatedPage';

// Dashboard
import BCDDashboardPage from '@/bcd/features/dashboard/pages/DashboardPage';
import DashboardAudiencePage from '@/bcd/features/dashboard/pages/dashboard-audience-page';

// Accounts
import AccountsPage from '@/bcd/features/accounts/pages/AccountsPage';
import AccountDetailsPage from '@/bcd/features/accounts/pages/account-details-page';

// Requests
import RequestsPage from '@/bcd/features/requests/RequestsPage';
import RequestDetailsPage from '@/bcd/features/requests/RequestDetailsPage';
import { OrganizationRequestsPage } from '../bcd/features/organization/organization-requests-page';

// Structures
import StructuresPage from '@/bcd/features/structures/StructuresPage';

// Duplicates / Import / Export
import DuplicatesPage from '@/bcd/features/duplicates/DuplicatesPage';
import ImportPage from '@/bcd/features/import/ImportPage';
import ExportsPage from '@/bcd/features/exports/ExportsPage';

// Events
import { NetworkingEventsPage } from '../bcd/features/events/pages/networking-events-page';
import { NetworkingEventDetailsPage } from '../bcd/features/events/pages/networking-event-details-page';

// Member content
import { MemberContentPage } from '../bcd/features/member-content/pages/member-content-page';

// News
import { NewsPage } from '../bcd/features/news/pages/news-page';
import { NewNewsPage } from '../bcd/features/news/pages/new-news-page';

// Carousel
import { CarouselPage } from '../bcd/features/carousel/pages/carousel-page';
import { NewCarouselSlidePage } from '../bcd/features/carousel/pages/new-carousel-slide-page';

// Media
import { MediaPage } from '../bcd/features/media/pages/media-page';

// Messages
import { MessageModerationPage } from '../bcd/features/messages/pages/message-moderation-page';
import { ContactMessagesPage } from '../bcd/features/messages-contact/pages/contact-messages-page';
import { DiffusionGeneralePage } from '../bcd/features/Diffusion_generale/pages/diffusion-generale-page';

// Settings
import { ReferentialsPage } from '../bcd/features/referentiels/pages/referentials-page';
import { EmailTemplateEditPage } from '../bcd/features/Modeles_email/pages/email-template-edit-page';
import { EmailTemplatesPage } from '../bcd/features/Modeles_email/pages/email-templates-page';
import { SeoPage } from '../bcd/features/referencement/pages/seo-page';
import { SeoEditPage } from '../bcd/features/referencement/pages/seo-edit-page';
import { AdministratorsPage } from '../bcd/features/administrateurs/pages/administrators-page';
import AjouterModifierCompte from '../bcd/features/accounts/pages/ajouter-modifier-compte';
import AjouterModifierDemande from '../bcd/features/requests/types/AjouterModifierDemande';
import AjouterModifierEvent from '../bcd/features/events/pages/AjouterModifierEvent';
import NotificationsPage from '../bcd/features/notifications/pages/NotificationsPage';
import ActivityPage from '../bcd/features/journal_activite/pages/ActivityPage';
import FixedPagesPage from '../bcd/features/pages_fixes/pages/FixedPagesPage';
import SettingsPage from '../bcd/features/settings/pages/SettingsPage';
import AccountFormPage from '../bcd/features/accounts/pages/AccountFormPage';
import NewsFormPage from '../bcd/features/news/pages/NewsFormPage';
import NewFixedPagePage from '../bcd/features/pages_fixes/pages/NewFixedPagePage';
import { NewContactMessagePage } from '../bcd/features/member-content/pages/NewContactMessagePage';

export function AppRoutingSetup() {
  return (
    <Routes>

      {/* Default route: Sign In */}
      <Route
        path="/"
        element={<Navigate to="/auth/sign-in" replace />}
      />

      {/* Authentication */}
      <Route path="/auth/sign-in" element={<SignInPage />} />
      <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/auth/email-sent" element={<EmailSentPage />} />
      <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
      <Route path="/auth/password-updated" element={<PasswordUpdatedPage />} />

      {/* Error pages */}
      <Route path="/error/*" element={<ErrorRouting />} />

      {/* Protected BCD application */}
      <Route element={<RequireAuth />}>
        <Route path="/bcd" element={<AdminLayout />}>

          {/* Default BCD page */}
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {/* Dashboard */}
          <Route path="dashboard" element={<BCDDashboardPage />} />
          <Route path="dashboard/audience" element={<DashboardAudiencePage />} />

          {/* Accounts */}
          <Route path="accounts" element={<AccountsPage />} />
          <Route path="accounts/:id" element={<AccountDetailsPage />} />

          {/* Requests */}
          <Route path="requests" element={<RequestsPage />} />
          <Route path="requests/:id" element={<RequestDetailsPage />} />
          <Route path="events/requests" element={<OrganizationRequestsPage />} />

          {/* Structures */}
          <Route path="structures" element={<StructuresPage />} />

          {/* Duplicates */}
          <Route path="duplicates" element={<DuplicatesPage />} />

          {/* Import / Export */}
          <Route path="import" element={<ImportPage />} />
          <Route path="exports" element={<ExportsPage />} />

          {/* Events */}
          <Route path="events/networking" element={<NetworkingEventsPage />} />
          <Route path="events/networking/:id" element={<NetworkingEventDetailsPage />} />

          {/* Member content */}
          <Route path="member-content" element={<MemberContentPage />} />

          {/* News */}
          <Route path="news" element={<NewsPage />} />
          <Route path="news/new" element={<NewNewsPage />} />

          {/* Carousel */}
          <Route path="carousel" element={<CarouselPage />} />
          <Route path="carousel/new" element={<NewCarouselSlidePage />} />

          {/* Media */}
          <Route path="media" element={<MediaPage />} />

          {/* Messages */}
          <Route path="messages/moderation" element={<MessageModerationPage />} />
          <Route path="messages/contact" element={<ContactMessagesPage />} />
          <Route path="messages/broadcast" element={<DiffusionGeneralePage />} />

          {/* Settings */}
          <Route path="settings/referentials" element={<ReferentialsPage />} />

          <Route path="settings/email-templates" element={<EmailTemplatesPage />} />
          <Route path="settings/email-templates/:templateId" element={<EmailTemplateEditPage />} />

          <Route path="settings/seo" element={<SeoPage />} />
          <Route path="settings/seo/:seoId/edit" element={<SeoEditPage />} />

          <Route path="settings/administrators" element={<AdministratorsPage />} />

          <Route
  path="/bcd/accounts/create"
  element={<AjouterModifierCompte />}
/>

<Route
  path="/bcd/accounts/:id/edit"
  element={<AjouterModifierCompte />}
/>

<Route
  path="/bcd/requests/create"
  element={<AjouterModifierDemande />}
/>

<Route
  path="/bcd/requests/:id/edit"
  element={<AjouterModifierDemande />}
/>

<Route
  path="/bcd/events/networking/create"
  element={<AjouterModifierEvent />}
/>

<Route
  path="/bcd/events/networking/:id/edit"
  element={<AjouterModifierEvent />}
/>

<Route
  path="/bcd/notifications"
  element={<NotificationsPage />}
/>

<Route
  path="/bcd/activity"
  element={<ActivityPage />}
/>

<Route
  path="/bcd/pages"
  element={<FixedPagesPage />}
/>

<Route
  path="/bcd/settings/general"
  element={<SettingsPage />}
/>

<Route
  path="/bcd/accounts/create"
  element={<AccountFormPage />}
/>

<Route
  path="/bcd/accounts/:id/edit"
  element={<AccountFormPage />}
/>

{/* ACTUALITÉS */}
<Route
  path="/bcd/news/create"
  element={<NewsFormPage />}
/>

<Route
  path="/bcd/news/:id/edit"
  element={<NewsFormPage />}
/>

{/* RESSOURCES */}
<Route
  path="/bcd/resources/create"
  element={<NewsFormPage />}
/>

<Route
  path="/bcd/resources/:id/edit"
  element={<NewsFormPage />}
/>

<Route
  path="/bcd/pages/new"
  element={<NewFixedPagePage />}
/>

<Route
  path="/bcd/messages/new"
  element={<NewContactMessagePage />}
/>

        </Route>
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={<Navigate to="/error/404" replace />}
      />

    </Routes>
  );
}
