
import type { PlatformIdentity } from "../../../types/settings.types";
import { Flag, Check } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { InputField } from "@/components/common/input-field";

import { IdentityLogo } from "./IdentityLogo";

interface IdentityFormProps {
  values: PlatformIdentity;
  onChange: (field: keyof PlatformIdentity, value: string) => void;
  onSave: () => void;
}

export function IdentityForm({
  values,
  onChange,
  onSave,
}: IdentityFormProps) {
  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-5 pt-5 sm:px-7 sm:pt-6"
      contentClassName="space-y-6 px-5 pb-6 sm:px-7 sm:pb-7"
      footerClassName="flex-col items-start px-5 py-4 sm:flex-row sm:items-center sm:px-7"
      header={
        <SummaryHeader
          title="Identité"
          icon={<Flag size={23} />}
          className="!mb-0"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <>
          <InfoNote
            message={`Enregistré le ${values.savedAt}`}
          />

          <AppButton
            variant="primary"
            label="Enregistrer"
            icon={<Check size={18} />}
            onClick={onSave}
            className="w-full sm:w-auto"
          />
        </>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
          <InputField
            label="Nom de la plateforme"
            name="platformName"
            value={values.platformName}
            onChange={(e) =>
              onChange("platformName", e.target.value)
            }
            placeholder="Nom de la plateforme"
          />

          <InputField
            label="Nom court"
            name="shortName"
            value={values.shortName}
            onChange={(e) =>
              onChange("shortName", e.target.value)
            }
            placeholder="Nom court"
          />

          <InputField
            label="Porteur"
            name="owner"
            value={values.owner}
            onChange={(e) =>
              onChange("owner", e.target.value)
            }
            placeholder="Nom du porteur"
          />

          <InputField
            label="Email de contact public"
            name="contactEmail"
            type="email"
            value={values.contactEmail}
            onChange={(e) =>
              onChange("contactEmail", e.target.value)
            }
            placeholder="contact@exemple.com"
          />
        </div>

        <IdentityLogo logo={values.logo} />
      </div>
    </DetailsCard>
  );
}
