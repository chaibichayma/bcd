
import { useState } from "react";
import { Check, Mail } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { InputField } from "@/components/common/input-field";

import { INITIAL_SENDER_ADDRESSES } from "../../data/settings.data";
import type { SenderAddressesSettings } from "../../types/settings.types";

export function SenderAddressesSection() {
  const [settings, setSettings] =
    useState<SenderAddressesSettings>(INITIAL_SENDER_ADDRESSES);

  const handleChange = (
    field: keyof SenderAddressesSettings,
    value: string
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Adresses d'envoi :", settings);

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
          title="Adresses d’envoi"
          icon={<Mail size={23} />}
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
      <div className="space-y-5">

        {/* Expéditeur des emails */}
        <div>
          <InputField
            label="Expéditeur des emails"
            name="senderEmail"
            value={settings.senderEmail}
            onChange={(e) =>
              handleChange("senderEmail", e.target.value)
            }
            placeholder="BCD <notifications@bcd.exemple>"
          />

          <InfoNote
            message="Domaine d’envoi à préciser par BCD."
            className="mt-1"
          />
        </div>

        {/* Adresse de réponse et copie des alertes */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
          <InputField
            label="Adresse de réponse"
            name="replyAddress"
            type="email"
            value={settings.replyAddress}
            onChange={(e) =>
              handleChange("replyAddress", e.target.value)
            }
            placeholder="contact@bcd.exemple"
          />

          <InputField
            label="Copie des alertes"
            name="alertCopy"
            type="email"
            value={settings.alertCopy}
            onChange={(e) =>
              handleChange("alertCopy", e.target.value)
            }
            placeholder="admin@bcd.exemple"
          />
        </div>

      </div>
    </DetailsCard>
  );
}
