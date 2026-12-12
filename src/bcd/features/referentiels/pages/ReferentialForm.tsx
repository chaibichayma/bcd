
import { useState } from "react";
import { Languages, LayoutGrid } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { SummaryHeader } from "@/components/common/summary-header";
import { WhiteCard } from "@/components/common/white-card";
import { InputField } from "@/components/common/input-field";
import { ToggleField } from "@/components/common/toggle-field";
import { AppButton } from "@/components/common/app-button";

import type { ReferentialItem } from "../types/referentials.types";

interface ReferentialFormProps {
  item: ReferentialItem | null;
  tabLabel: string;
  onSave: (item: ReferentialItem) => void;
  onCancel: () => void;
}

export function ReferentialForm({
  item,
  tabLabel,
  onSave,
  onCancel,
}: ReferentialFormProps) {
  const isEdit = item !== null;

  const [label, setLabel] = useState(item?.label ?? "");
  const [english, setEnglish] = useState(item?.english ?? "");
  const [active, setActive] = useState(item?.active ?? true);

  const [errors, setErrors] = useState({
    label: "",
    english: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors = {
      label: label.trim() ? "" : "Le libellé français est obligatoire.",
      english: english.trim() ? "" : "Le libellé anglais est obligatoire.",
    };

    setErrors(newErrors);

    if (newErrors.label || newErrors.english) return;

    const savedItem: ReferentialItem = {
      id: item?.id ?? Date.now(),
      label: label.trim(),
      english: english.trim(),
      usages: item?.usages ?? 0,
      active,
    };

    onSave(savedItem);
  };

  return (
    <div className="w-full min-w-0 space-y-6 p-3 sm:p-4 md:p-6">
      <PageHeader
        title={isEdit ? "Modifier un référentiel" : "Ajouter un référentiel"}
        description={
          isEdit
            ? `Modifiez les informations de la valeur « ${item.label} » dans ${tabLabel}.`
            : `Ajoutez une nouvelle valeur au référentiel ${tabLabel}.`
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <WhiteCard className="space-y-7 p-4 sm:p-6 md:p-7">
          {/* INFORMATIONS DU RÉFÉRENTIEL */}
          <section className="space-y-5">
            <SummaryHeader
              title="Informations du référentiel"
              description="Renseignez les libellés dans les deux langues."
              icon={<LayoutGrid size={23} />}
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <InputField
                label="Libellé en français"
                required
                value={label}
                onChange={(event) => {
                  setLabel(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    label: "",
                  }));
                }}
                placeholder="Ex. Agriculture"
                error={errors.label}
              />

              <InputField
                label="Libellé en anglais"
                required
                value={english}
                onChange={(event) => {
                  setEnglish(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    english: "",
                  }));
                }}
                placeholder="Ex. Agriculture"
                error={errors.english}
              />
            </div>
          </section>

          <div className="border-t border-[#E8EBF0]" />

          {/* DISPONIBILITÉ */}
          <section className="space-y-5">
            <SummaryHeader
              title="Disponibilité"
              description="Définissez si cette valeur est disponible dans les formulaires et les filtres."
              icon={<Languages size={23} />}
            />

            <ToggleField
              title="Valeur active"
              value={active}
              onChange={setActive}
            />
          </section>
        </WhiteCard>

        {/* ACTIONS */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <AppButton
            type="button"
            variant="outline-blue"
            label="Annuler"
            onClick={onCancel}
            className="h-12 w-full px-6 sm:w-auto"
          />

          <AppButton
            type="submit"
            variant="primary"
            label={
              isEdit
                ? "Enregistrer les modifications"
                : "Ajouter le référentiel"
            }
            className="h-12 w-full px-6 sm:w-auto"
          />
        </div>
      </form>
    </div>
  );
}
