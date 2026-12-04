
import {
  Check,
  List,
  MessageSquare,
  X,
} from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";

import type { ReactNode } from "react";

export type HistoryItemType =
  | "message"
  | "refused"
  | "approved";

export interface HistoryItem {
  id: string | number;
  title: string;
  date: string;
  author?: string;
  type?: HistoryItemType;
}

interface HistorySectionProps {
  history: HistoryItem[];
  title?: string;
  icon?: ReactNode;
  emptyMessage?: string;
  className?: string;
}

export function HistorySection({
  history,
  title = "Historique",
  icon = <List size={23} />,
  emptyMessage = "Aucun historique disponible.",
  className,
}: HistorySectionProps) {
  return (
    <WhiteCard className={className}>
      <SummaryHeader
        title={title}
        icon={icon}
        className="mb-6"
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      {history.length === 0 ? (
        <p className="py-6 text-center text-base text-[#667085]">
          {emptyMessage}
        </p>
      ) : (
        <div className="space-y-4">
          {history.map((item, index) => {
            const HistoryIcon =
              item.type === "message"
                ? MessageSquare
                : item.type === "refused"
                  ? X
                  : Check;

            return (
              <div key={item.id}>
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
                    <HistoryIcon size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-lg font-bold text-[#202A44]">
                      {item.title}
                    </p>

                    <p className="text-base text-[#667085]">
                      {item.date}
                      {item.author && ` · ${item.author}`}
                    </p>
                  </div>
                </div>

                {index !== history.length - 1 && (
                  <div className="ml-[22px] mt-4 h-px bg-[#DCE1EA]" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </WhiteCard>
  );
}
