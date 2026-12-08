import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SummaryHeaderProps {
  title: ReactNode;
  description?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export function SummaryHeader({
  title,
  description,
  icon,
  actions,
  className,
  titleClassName,
  descriptionClassName,
}: SummaryHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {icon && (
            <span className="shrink-0 text-[#303A75]">
              {icon}
            </span>
          )}

          <div
  className={cn(
    "min-w-0 text-2xl font-bold leading-tight text-[#202A44]",
    titleClassName
  )}
>
  {title}
</div>
        </div>

        {actions && (
          <div className="flex shrink-0 items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {description && (
        <p
          className={cn(
            "text-lg text-[#667085] whitespace-pre-line",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}