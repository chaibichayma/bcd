
import {
  Check,
  List,
  MessageSquare,
  Pencil,
  X,
} from "lucide-react";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";

export type HistoryItemType =
  | "message"
  | "refused"
  | "approved";

export interface HistoryItem {
  id: string | number;
  title: string;
  date?: string;
  author?: string;
  type?: HistoryItemType;
  description?: string;
  icon?: ReactNode;
  time?: string;
}

interface HistorySectionProps {
  history: HistoryItem[];
  title?: string;
  icon?: ReactNode;
  emptyMessage?: string;
  className?: string;
  onEditItem?: (item: HistoryItem) => void;
  onRemoveItem?: (item: HistoryItem) => void;
  showHeader?: boolean;
  variant?: "default" | "schedule";
  renderItem?: (item: HistoryItem, index: number) => ReactNode;
}

export function HistorySection({
  history,
  title = "Historique",
  variant = "default",
  icon = <List size={23} />,
  emptyMessage = "Aucun historique disponible.",
  className,
  onEditItem,
  onRemoveItem,
  showHeader = true,
  renderItem,
}: HistorySectionProps) {
  return (
    <WhiteCard className={className}>
      {showHeader && (
        <SummaryHeader
          title={title}
          icon={icon}
          className="mb-6"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      )}

      {history.length === 0 ? (
        <p className="py-6 text-center text-base text-[#667085]">
          {emptyMessage}
        </p>
      ) : (
        <div className="space-y-4">
          {history.map((item, index) => {
            if (renderItem) {
              return (
                <div key={item.id}>
                  {renderItem(item, index)}

                  {index !== history.length - 1 && (
                    <div className="mt-4 h-px bg-[#DCE1EA]" />
                  )}
                </div>
              );
            }

            const HistoryIcon =
              item.type === "message"
                ? MessageSquare
                : item.type === "refused"
                  ? X
                  : Check;

            return (
              <div key={item.id}>
                <div className="flex items-start gap-4">
                  {variant === "schedule" ? (
                    <>
                      <p className="w-[90px] shrink-0 pt-0.5 text-base text-[#667085]">
                        {item.time}
                      </p>

                      <p className="min-w-0 flex-1 text-lg font-bold text-[#202A44]">
                        {item.title}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
                        {item.icon ?? <HistoryIcon size={19} />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-bold text-[#202A44]">
                          {item.title}
                        </p>

                        <p className="text-base text-[#667085]">
                          {item.description ?? item.date}
                          {!item.description &&
                            item.author &&
                            ` · ${item.author}`}
                        </p>
                      </div>
                    </>
                  )}

                  {onEditItem && (
                    <button
                      type="button"
                      onClick={() => onEditItem(item)}
                      className="shrink-0 p-2 text-[#202A44] transition hover:text-[#303A75]"
                      aria-label={`Modifier ${item.title}`}
                    >
                      <Pencil size={19} />
                    </button>
                  )}

                  {onRemoveItem && (
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item)}
                      className="shrink-0 p-2 text-[#667085] transition hover:text-red-600"
                      aria-label={`Supprimer ${item.title}`}
                    >
                      <X size={19} />
                    </button>
                  )}
                </div>

                {index !== history.length - 1 && (
                  <div
                    className={cn(
                      "mt-4 h-px bg-[#DCE1EA]",
                      variant === "schedule"
                        ? "ml-[90px]"
                        : "ml-[22px]"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </WhiteCard>
  );
}
