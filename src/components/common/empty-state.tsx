
import type { ReactNode } from "react";
import { Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  actions?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = Search,
  actions,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-[#DDE2EA] bg-white p-5",
        className
      )}
    >
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D0D5DD] px-6 py-10 text-center">

        {/* Icon */}
        <div className="mb-5 flex size-[70px] items-center justify-center rounded-2xl bg-[#F0F2F8]">
          <Icon size={27} className="text-[#303A75]" />
        </div>

        {/* Title */}
        <h3 className="mb-2 text-xl font-bold text-[#252B42]">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="mb-6 max-w-[580px] text-base leading-7 text-[#667085]">
            {description}
          </p>
        )}

        {/* Actions */}
        {actions && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
