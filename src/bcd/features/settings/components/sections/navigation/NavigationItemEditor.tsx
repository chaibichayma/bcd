
import { Check, X } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { InputField } from "@/components/common/input-field";

interface NavigationItemEditorProps {
  title: string;
  links: string;
  onLinksChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

export function NavigationItemEditor({
  title,
  links,
  onLinksChange,
  onSave,
  onCancel,
}: NavigationItemEditorProps) {
  return (
    <div className="mt-5 rounded-xl border border-[#DDE3ED] bg-[#F8F9FC] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[#202A44]">
          Modifier : {title}
        </h3>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg p-2 text-[#667085] transition hover:bg-gray-200"
          aria-label="Fermer"
        >
          <X size={19} />
        </button>
      </div>

      <InputField
        label="Liens de navigation"
        value={links}
        onChange={(event) => onLinksChange(event.target.value)}
        placeholder="Lien 1, Lien 2, Lien 3"
        description="Sépare les différents liens par une virgule."
      />

      <div className="mt-4 flex flex-col-reverse justify-end gap-2 sm:flex-row">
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
