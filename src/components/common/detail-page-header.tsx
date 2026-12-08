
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
        "flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between",
        className
      )}
    >
      <div className="flex min-w-0 items-start gap-5">
        <div className="shrink-0">
          {dateBadge}
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <SummaryHeader
            title={title}
            titleClassName="text-[38px] font-bold tracking-tight text-[#202A44]"
            className="!mb-0"
          />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {metadata}
          </div>

          {status && (
            <div className="mt-1">
              {status}
            </div>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}
