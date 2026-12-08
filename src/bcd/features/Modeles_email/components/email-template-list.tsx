
import { Mail } from "lucide-react";

import { HistorySection } from "@/components/common/history-section";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";

import type { HistoryItem } from "@/components/common/history-section";
import type { EmailTemplate } from "../types/email-templates.types";

interface EmailTemplateListProps {
  category: string;
  templates: EmailTemplate[];
  onEdit: (template: EmailTemplate) => void;
}

export function EmailTemplateList({
  category,
  templates,
  onEdit,
}: EmailTemplateListProps) {
  const history: HistoryItem[] = templates.map((template) => ({
    id: template.id,
    title: template.title,
    description: `Déclencheur : ${template.trigger} · ${template.lastModified}`,
  }));

  return (
    <HistorySection
      title={category}
      icon={<Mail size={23} />}
      history={history}
      emptyMessage="Aucun modèle dans cette catégorie."
      renderItem={(item: HistoryItem) => {
        const template = templates.find(
          (entry) => entry.id === String(item.id)
        );

        if (!template) return null;

        return (
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
              <Mail size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold text-[#202A44]">
                {template.title}
              </p>

              <p className="text-base text-[#667085]">
                Déclencheur : {template.trigger} · {template.lastModified}
              </p>
            </div>

            <StatusBadge
              status="success"
              label={template.status === "translated" ? "FR + EN" : "À traduire"}
            />

            <AppButton
              variant="secondary"
              label="Modifier"
              onClick={() => onEdit(template)}
              className="h-14 px-5 text-lg"
            />
          </div>
        );
      }}
    />
  );
}
