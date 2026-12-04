
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InfoBadgeProps {
  label: string;
  icon?: ReactNode;
  className?: string;
}

export function InfoBadge({
  label,
  icon,
  className,
}: InfoBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full",
        "bg-[#F0F2F8] px-3 py-1.5",
        "text-sm font-semibold text-[#596579]",
        className
      )}
    >
      {icon && (
        <span className="shrink-0">
          {icon}
        </span>
      )}

      {label}
    </span>
  );
}
