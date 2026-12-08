
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { SummaryHeader } from "@/components/common/summary-header";

import { EmailTemplateList } from "../components/email-template-list";
import { emailTemplates } from "../data/email-templates.data";

import type { EmailTemplate } from "../types/email-templates.types";

export function EmailTemplatesPage() {
  const navigate = useNavigate();

  const categories = useMemo(
    () => [...new Set(emailTemplates.map((template) => template.category))],
    []
  );

  const handleEdit = (template: EmailTemplate) => {
    navigate(`/bcd/settings/email-templates/${template.id}`);
  };

  return (
    <div className="space-y-6">
      <SummaryHeader
        title="Modèles d’emails"
        description="Tous les emails envoyés par la plateforme, en français et en anglais. Les champs automatiques sont remplacés à l’envoi."
        titleClassName="text-3xl font-bold text-[#202A44]"
        descriptionClassName="max-w-[850px] text-lg leading-relaxed text-[#667085]"
      />

      <div className="space-y-6">
        {categories.map((category) => {
          const categoryTemplates = emailTemplates.filter(
            (template) => template.category === category
          );

          return (
            <EmailTemplateList
              key={category}
              category={category}
              templates={categoryTemplates}
              onEdit={handleEdit}
            />
          );
        })}
      </div>
    </div>
  );
}
