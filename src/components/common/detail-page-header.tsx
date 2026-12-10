
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SummaryHeader } from "@/components/common/summary-header";

interface DetailPageHeaderProps {
  title: string;
  dateBadge: ReactNode;
  metadata: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function DetailPageHeader({
  title,
  dateBadge,
  metadata,
  status,
  actions,
  className,
}: DetailPageHeaderProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 max-w-full flex-col items-start gap-5",
        "xl:flex-row xl:justify-between",
        className
      )}
    >
      {/* Date et informations */}
      <div className="flex w-full min-w-0 max-w-full flex-col items-start gap-4 xl:flex-row xl:gap-5">

        {/* Date */}
        <div className="w-fit max-w-full shrink-0">
          {dateBadge}
        </div>

        {/* Titre, métadonnées et statut */}
        <div className="flex w-full min-w-0 max-w-full flex-1 flex-col items-start gap-3">

          {/* Titre */}
          <div className="w-full min-w-0 max-w-full">
            <SummaryHeader
              title={title}
              titleClassName="w-full max-w-full whitespace-normal break-words text-2xl font-bold leading-tight tracking-tight text-[#202A44] sm:text-3xl xl:text-[38px]"
              className="!mb-0 !w-full min-w-0"
            />
          </div>

          {/* Métadonnées */}
          <div className="flex w-full min-w-0 max-w-full flex-col items-start gap-3 xl:flex-row xl:flex-wrap xl:items-center xl:gap-x-5 xl:gap-y-2">
            {metadata}
          </div>

          {/* Statut */}
          {status && (
            <div className="mt-1 flex w-full min-w-0 max-w-full flex-wrap items-start">
              {status}
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      {actions && (
        <div className="flex w-full min-w-0 max-w-full flex-col items-start gap-3 xl:w-auto xl:shrink-0 xl:flex-row xl:flex-wrap xl:items-center">
          {actions}
        </div>
      )}
    </div>
  );
}
