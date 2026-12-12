
import { useState } from "react";

import { SettingsSidebar } from "../components/SettingsSidebar";

import { IdentitySection } from "../components/sections/IdentitySection";
import { NavigationSection } from "../components/sections/NavigationSection";
import { PartnersSection } from "../components/sections/PartnersSection";
import { CookiesSection } from "../components/sections/CookiesSection";
import { DefaultEventsSection } from "../components/sections/DefaultEventsSection";
import { VideoConferenceSection } from "../components/sections/VideoConferenceSection";
import { MessagingSection } from "../components/sections/MessagingSection";
import { SenderAddressesSection } from "../components/sections/SenderAddressesSection";
import { AdminAlertsSection } from "../components/sections/AdminAlertsSection";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("identity");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "identity":
        return <IdentitySection />;

      case "navigation":
        return <NavigationSection />;

      case "partners":
        return <PartnersSection />;

      case "cookies":
        return <CookiesSection />;

      case "default-events":
        return <DefaultEventsSection />;

      case "video-conference":
        return <VideoConferenceSection />;

      case "messaging":
        return <MessagingSection />;

      case "sender-addresses":
        return <SenderAddressesSection />;

      case "admin-alerts":
        return <AdminAlertsSection />;

      default:
        return <IdentitySection />;
    }
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#202A44]">
          Réglages
        </h1>

        <p className="mt-2 max-w-3xl text-lg text-[#667085]">
          Les réglages de toute la plateforme. Chaque section
          s'enregistre séparément ; chaque changement est inscrit au journal.
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-start">
        <SettingsSidebar
          activeSection={activeSection}
          onSectionClick={setActiveSection}
        />

        <main className="min-w-0 flex-1">
          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
}
