
import { useState, type ChangeEvent } from "react";
import { Search } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";

import type { SeoModel, SeoModelFormData } from "../types/seo.types";

interface SeoModelEditorProps {
  model: SeoModel;
  onSave: (data: SeoModelFormData) => void;
}

export function SeoModelEditor({
  model,
  onSave,
}: SeoModelEditorProps) {
  const [titleTemplate, setTitleTemplate] = useState(model.titleTemplate);
  const [urlTemplate, setUrlTemplate] = useState(model.urlTemplate);
  const [indexed, setIndexed] = useState(model.indexed);

  const handleSave = () => {
    onSave({
      titleTemplate,
      urlTemplate,
      indexed,
    });
  };

  return (
    <WhiteCard className="w-full">
      <div className="space-y-6">
        <SummaryHeader
          title="Modèle de référencement"
          icon={<Search size={23} className="text-[#303A75]" />}
          titleClassName="text-2xl font-bold text-[#202A44]"
        />

        <div className="space-y-5">
          <InputField
            label="Type de contenu"
            value={model.type}
            disabled
            className="text-lg"
            onChange={() => undefined}
          />

          <InputField
            label="Modèle de titre"
            value={titleTemplate}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setTitleTemplate(event.target.value)
            }
            placeholder="Ex. : {nom} | BCD"
            className="text-lg"
          />

          <InputField
            label="Modèle d’adresse"
            value={urlTemplate}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setUrlTemplate(event.target.value)
            }
            placeholder="Ex. : /structures/{nom}"
            className="text-lg"
          />

          <div className="rounded-xl border border-[#DDE3ED] bg-[#F8F9FC] p-5">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={indexed}
                onChange={(event) => setIndexed(event.target.checked)}
                className="size-5 accent-[#303A75]"
              />
              <span className="text-lg font-semibold text-[#202A44]">
                Autoriser l’indexation de ce type de contenu
              </span>
            </label>

            <p className="ml-8 mt-2 text-base text-[#667085]">
              Si cette option est activée, les moteurs de recherche pourront
              indexer les pages de ce type.
            </p>
          </div>
        </div>
      </div>
    </WhiteCard>
  );
}
