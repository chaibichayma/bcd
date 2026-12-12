import { useState } from "react";
import { Check, Cookie } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { ToggleField } from "@/components/common/toggle-field";
import { SelectField } from "@/components/common/select-field";

import {
  INITIAL_COOKIES,
  CONSENT_DURATION_OPTIONS,
  RETENTION_OPTIONS,
} from "../../data/settings.data";

import type { CookieSettings } from "../../types/settings.types";

export function CookiesSection() {
  const [cookies, setCookies] =
    useState<CookieSettings>(INITIAL_COOKIES);

  const handleChange = (
    field: keyof CookieSettings,
    value: string | boolean
  ) => {
    setCookies((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Cookies et données à enregistrer :", cookies);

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
          title="Cookies et données"
          icon={<Cookie size={23} />}
          className="!mb-0"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <>
          <InfoNote
            message={`Enregistré le ${cookies.savedAt}`}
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
      <div className="space-y-5">

        {/* Mesure d'audience */}
        <ToggleField
          title="Mesure d’audience"
          description="Seulement après consentement. Alimente l’onglet Audience du tableau de bord."
          value={cookies.analyticsEnabled}
          onChange={(value) =>
            handleChange("analyticsEnabled", value)
          }
          variant="default"
          className="min-h-[106px] items-center"
        />

        {/* Paramètres de conservation */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">

          <SelectField
            label="Durée du consentement"
            value={cookies.consentDuration}
            options={CONSENT_DURATION_OPTIONS}
            onChange={(value) =>
              handleChange("consentDuration", value)
            }
          />

          <SelectField
            label="Conservation d’un compte inactif"
            value={cookies.inactiveAccountRetention}
            options={RETENTION_OPTIONS}
            onChange={(value) =>
              handleChange("inactiveAccountRetention", value)
            }
          />

          <SelectField
            label="Conservation du journal"
            value={cookies.journalRetention}
            options={RETENTION_OPTIONS}
            onChange={(value) =>
              handleChange("journalRetention", value)
            }
          />

          <SelectField
            label="Message supprimé, conservé pour la loi"
            value={cookies.deletedMessageRetention}
            options={RETENTION_OPTIONS}
            onChange={(value) =>
              handleChange("deletedMessageRetention", value)
            }
          />

        </div>
      </div>
    </DetailsCard>
  );
}