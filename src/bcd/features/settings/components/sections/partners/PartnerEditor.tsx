import { Check, X } from "lucide-react";

import type { Partner } from "../../../types/settings.types";

import { InputField } from "@/components/common/input-field";
import { AppButton } from "@/components/common/app-button";

interface PartnerEditorProps {
  partner: Partner;
  onChange: (field: keyof Partner, value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

export function PartnerEditor({
  partner,
  onChange,
  onSave,
  onCancel,
}: PartnerEditorProps) {
  return (
    <div className="mt-5 space-y-4 rounded-xl border border-[#DDE3ED] bg-[#F8F9FC] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[#202A44]">
          Modifier : {partner.name}
        </h3>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg p-2 text-[#667085] hover:bg-gray-200"
          aria-label="Fermer"
        >
          <X size={19} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField
          label="Nom"
          value={partner.name}
          onChange={(e) => onChange("name", e.target.value)}
        />

        <InputField
          label="Type"
          value={partner.type}
          onChange={(e) => onChange("type", e.target.value)}
          placeholder="Partenaire ou Sponsor"
        />

        <InputField
          label="URL du logo"
          value={partner.logo}
          onChange={(e) => onChange("logo", e.target.value)}
          placeholder="https://exemple.com/logo.png"
        />

        <InputField
          label="Site web"
          value={partner.website}
          onChange={(e) => onChange("website", e.target.value)}
          placeholder="https://exemple.com"
        />
      </div>

      <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
        <AppButton
          label="Annuler"
          variant="secondary"
          onClick={onCancel}
        />

        <AppButton
          label="Valider"
          icon={<Check size={17} />}
          onClick={onSave}
        />
      </div>
    </div>
  );
}