
import { useState } from "react";
import { Check, Bell } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { ToggleField } from "@/components/common/toggle-field";

import { INITIAL_ADMIN_ALERTS } from "../../data/settings.data";
import type { AdminAlertsSettings } from "../../types/settings.types";

export function AdminAlertsSection() {
  const [settings, setSettings] =
    useState<AdminAlertsSettings>(INITIAL_ADMIN_ALERTS);

  const handleChange = (
    field: keyof AdminAlertsSettings,
    value: boolean
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Alertes de l'administration :", settings);

    // À connecter à l'API backend.
  };

  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-5 pt-5 sm:px-7 sm:pt-6"
      contentClassName="space-y-5 px-5 pb-6 sm:px-7 sm:pb-7"
      footerClassName="flex-col items-start px-5 py-4 sm:flex-row sm:items-center sm:px-7"
      header={
        <SummaryHeader
          title="Alertes de l’administration"
          icon={<Bell size={23} />}
          className="!mb-0"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <>
          <InfoNote
            message={`Enregistré le ${settings.savedAt}`}
          />

          <AppButton
            variant="primary"
            label="Enregistrer"
            icon={<Check size={18} />}
            onClick={handleSave}
            className="w-full sm:w-auto"
          />
        </>
      }
    >
      <div className="space-y-3">
        {/* Alertes par email */}
        <ToggleField
          title="Recevoir les alertes de mes domaines par email"
          description="Doublées dans le centre de notifications."
          value={settings.emailAlertsEnabled}
          onChange={(value) =>
            handleChange("emailAlertsEnabled", value)
          }
          variant="default"
          className="min-h-[106px] items-center"
        />

        {/* Résumé quotidien */}
        <ToggleField
          title="Résumé quotidien plutôt qu’un email par alerte"
          description="Envoyé à 8 h 00."
          value={settings.dailySummaryEnabled}
          onChange={(value) =>
            handleChange("dailySummaryEnabled", value)
          }
          variant="default"
          className="min-h-[106px] items-center"
        />
      </div>
    </DetailsCard>
  );
}
