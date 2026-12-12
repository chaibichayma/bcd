import { Check, List } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";

import type { ReactNode } from "react";

interface NavigationCardProps {
  savedAt: string;
  history: HistoryItem[];
  editor?: ReactNode;
  onEditItem: (item: HistoryItem) => void;
  onSave: () => void;
}

export function NavigationCard({
  savedAt,
  history,
  editor,
  onEditItem,
  onSave,
}: NavigationCardProps) {
  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-5 pt-5 sm:px-7 sm:pt-6"
      contentClassName="space-y-5 px-5 pb-6 sm:px-7 sm:pb-7"
      footerClassName="flex-col items-start px-5 py-4 sm:flex-row sm:items-center sm:px-7"
      header={
        <SummaryHeader
          title="Navigation et pied de page"
          description="Les liens peuvent pointer vers une page fixe, une rubrique ou une adresse externe."
          icon={<List size={23} />}
          className="!mb-0"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <>
          <InfoNote message={`Enregistré le ${savedAt}`} />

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
      <HistorySection
        history={history}
        showHeader={false}
        onEditItem={onEditItem}
        className="!overflow-visible !border-0 !bg-transparent !p-0 !shadow-none"
      />

      {editor}
    </DetailsCard>
  );
}