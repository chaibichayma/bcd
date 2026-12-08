
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Send } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { Breadcrumb } from "@/components/common/breadcrumb";

import { EmailTemplateEditor } from "../components/email-template-editor";
import { EmailPreviewSection } from "../components/email-preview-section";

import { emailTemplates } from "../data/email-templates.data";
import { emailPreviewData } from "../data/email-preview.data";
import { getEmailTemplateBreadcrumbs } from "../data/email-template-breadcrumb.data";

import type { EmailTemplate } from "../types/email-templates.types";
import { EventSaveBar } from "../../events/components/event-save-bar";

export function EmailTemplateEditPage() {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();

  const initialTemplate = emailTemplates.find(
    (template) => template.id === templateId
  );

  const [template, setTemplate] = useState<EmailTemplate | undefined>(
    initialTemplate
  );

  if (!template || !initialTemplate) {
    return (
      <div className="rounded-xl bg-white p-8 text-center">
        <p className="text-lg text-[#667085]">
          Ce modèle d’email est introuvable.
        </p>

        <AppButton
          variant="secondary"
          label="Retour aux modèles"
          onClick={() => navigate("/bcd/settings/email-templates")}
          className="mt-4"
        />
      </div>
    );
  }

  const handleSave = () => {
    console.log("Modèle enregistré :", template);
  };

  const handleCancel = () => {
    setTemplate(initialTemplate);
  };

  const handleTemplateChange = (updated: EmailTemplate) => {
    setTemplate(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Breadcrumb
            items={getEmailTemplateBreadcrumbs(template.title)}
            className="mb-3 text-base"
          />

          <SummaryHeader
            title="Votre rendez-vous commence dans 15 minutes"
            description={`Déclencheur : ${template.trigger}`}
            titleClassName="text-3xl font-bold text-[#202A44]"
            descriptionClassName="max-w-[850px] text-lg leading-relaxed text-[#667085]"
          />
        </div>

        <AppButton
          variant="secondary"
          label="Envoyer un test"
          icon={<Send size={19} />}
          onClick={() => console.log("Envoyer un email de test")}
          className="h-[60px] px-6 text-lg"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
        <EmailTemplateEditor
          template={template}
          onChange={handleTemplateChange}
        />

        <EmailPreviewSection
          data={emailPreviewData}
          onButtonClick={() => console.log("Ouverture du rendez-vous")}
        />
      </div>

      <EventSaveBar
        onCancel={handleCancel}
        onSave={handleSave}
      />
    </div>
  );
}
