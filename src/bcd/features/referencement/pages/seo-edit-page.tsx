
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { Breadcrumb } from "@/components/common/breadcrumb";

import { SeoModelEditor } from "../components/seo-model-editor";
import { seoModels } from "../data/seo.data";

import type { SeoModel, SeoModelFormData } from "../types/seo.types";
import { EventSaveBar } from "../../events/components/event-save-bar";

export function SeoEditPage() {
  const { seoId } = useParams<{ seoId: string }>();
  const navigate = useNavigate();

  const initialModel = seoModels.find((model) => model.id === seoId);

  const [model, setModel] = useState<SeoModel | undefined>(initialModel);

  if (!model) {
    return (
      <div className="rounded-xl bg-white p-8 text-center">
        <p className="text-lg text-[#667085]">
          Ce modèle de référencement est introuvable.
        </p>

        <AppButton
          variant="secondary"
          label="Retour au référencement"
          onClick={() => navigate("/bcd/settings/seo")}
          className="mt-4"
        />
      </div>
    );
  }

  const handleSave = (data: SeoModelFormData) => {
    setModel((current) =>
      current
        ? {
            ...current,
            ...data,
          }
        : current
    );

    const index = seoModels.findIndex((item) => item.id === model.id);

    if (index !== -1) {
      seoModels[index] = {
        ...seoModels[index],
        ...data,
      };
    }

    navigate("/bcd/settings/seo");
  };

  const handleCancel = () => {
    navigate("/bcd/settings/seo");
  };

  return (
    <div className="space-y-6 pb-24">
      <div>
        <Breadcrumb
          items={[
            {
              label: "Référencement",
              href: "/bcd/settings/seo",
            },
            {
              label: model.type,
            },
          ]}
          className="mb-3"
        />

        <SummaryHeader
          title={`Modifier le référencement : ${model.type}`}
          description="Personnalisez le modèle de titre, l’adresse et les règles d’indexation de ce type de contenu."
          titleClassName="text-3xl font-bold text-[#202A44]"
          descriptionClassName="max-w-[900px] text-lg leading-relaxed text-[#667085]"
        />
      </div>

      <SeoModelEditor
        key={model.id}
        model={model}
        onSave={handleSave}
      />

      <EventSaveBar
        onCancel={handleCancel}
        onSave={() =>
          document.getElementById("seo-save-trigger")?.click()
        }
      />

      <button
        id="seo-save-trigger"
        type="button"
        className="hidden"
        onClick={() => {
          const event = new CustomEvent("seo-save");
          window.dispatchEvent(event);
        }}
      />
    </div>
  );
}
