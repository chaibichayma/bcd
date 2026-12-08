
import { Eye, List, ChevronRight } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { HistorySection } from "@/components/common/history-section";

import type { HistoryItem } from "@/components/common/history-section";

interface RecentConsultationsProps {
  consultations: HistoryItem[];
  onOpenJournal?: () => void;
  className?: string;
}

export function RecentConsultations({
  consultations,
  onOpenJournal,
  className,
}: RecentConsultationsProps) {
  return (
    <WhiteCard className={className}>
      <SummaryHeader
        title="Consultations récentes"
        icon={<List size={23} />}
        actions={
          <AppButton
            variant="tertiary"
            label="Journal"
            icon={<ChevronRight size={19} />}
            onClick={onOpenJournal}
            className="h-auto px-1 py-1 text-lg font-semibold text-[#39709B]"
          />
        }
        className="mb-6"
      />

      <HistorySection
        history={consultations}
        showHeader={false}
        emptyMessage="Aucune consultation récente."
        renderItem={(item) => (
          <div className="flex items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
              <Eye size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold text-[#202A44]">
                {item.title}
              </p>

              <p className="text-lg leading-7 text-[#667085]">
                {item.description}
              </p>
            </div>
          </div>
        )}
      />
    </WhiteCard>
  );
}
