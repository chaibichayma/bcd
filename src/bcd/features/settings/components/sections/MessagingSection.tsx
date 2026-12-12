
import { useState } from "react";
import { Check, MessageSquare } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { InputField } from "@/components/common/input-field";

import { INITIAL_MESSAGING } from "../../data/settings.data";
import type { MessagingSettings } from "../../types/settings.types";

export function MessagingSection() {
  const [settings, setSettings] =
    useState<MessagingSettings>(INITIAL_MESSAGING);

  const handleChange = (value: string) => {
    setSettings((previous) => ({
      ...previous,
      dailyNewContactsLimit: value,
    }));
  };

  const handleSave = () => {
    console.log("Réglages de messagerie :", settings);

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
          title="Messagerie"
          icon={<MessageSquare size={23} />}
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
      <div className="max-w-xl space-y-1">
        <InputField
          label="Nouveaux contacts par jour, hors événement"
          name="dailyNewContactsLimit"
          type="number"
          min={0}
          value={settings.dailyNewContactsLimit}
          onChange={(e) => handleChange(e.target.value)}
        />

        <InfoNote
          message="Un échange devenu mutuel ne compte plus. Aucune limite entre participants d’un même événement de réseautage."
        />
      </div>
    </DetailsCard>
  );
}
