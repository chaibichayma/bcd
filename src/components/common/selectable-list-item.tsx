
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/common/status-badge";
import type { StatusType } from "@/components/common/status-badge";

interface SelectableListItemProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  status?: StatusType;
  statusLabel?: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function SelectableListItem({
  title,
  description,
  icon,
  status,
  statusLabel,
  selected = false,
  onClick,
  className,
}: SelectableListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-4 rounded-xl p-3 text-left transition-colors",
        selected
          ? "bg-[#EFF5FC]"
          : "bg-white hover:bg-[#F7F8FB]",
        className
      )}
    >
      {icon && (
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#303A75] text-white">
          {icon}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate text-lg font-bold text-[#202A44]">
          {title}
        </p>

        {description && (
          <p className="truncate text-base text-[#667085]">
            {description}
          </p>
        )}
      </div>

      {status && (
        <div className="shrink-0">
          <StatusBadge
            status={status}
            label={statusLabel}
          />
        </div>
      )}
    </button>
  );
}
