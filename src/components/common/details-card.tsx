
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { WhiteCard } from "@/components/common/white-card";
import { StatusBadge } from "@/components/common/status-badge";
import type { StatusType } from "@/components/common/status-badge";

interface DetailsCardProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  status?: StatusType;
  statusLabel?: string;

  header?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;

  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
}

export function DetailsCard({
  title,
  description,
  icon,
  status,
  statusLabel,
  header,
  children,
  footer,
  className,
  headerClassName,
  contentClassName,
  footerClassName,
}: DetailsCardProps) {
  return (
    <WhiteCard className={cn("!overflow-hidden !p-0", className)}>
      {/* Header personnalisé ou standard */}
      {header ? (
        <div className={headerClassName}>
          {header}
        </div>
      ) : title ? (
        <div
          className={cn(
            "flex flex-wrap items-center gap-3 px-7 pb-5 pt-6",
            headerClassName
          )}
        >
          {icon && (
            <div className="shrink-0 text-[#303A75]">
              {icon}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-[#202A44]">
              {title}
            </h2>

            {description && (
              <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          {status && (
            <StatusBadge status={status} label={statusLabel} />
          )}
        </div>
      ) : null}

      {/* Content */}
      <div className={cn("px-7 pb-7", contentClassName)}>
        {children}
      </div>

      {/* Footer optionnel */}
      {footer !== undefined && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-4",
            "border-t border-[#DDE3ED] bg-[#F8F9FC]",
            "px-7 py-5",
            footerClassName
          )}
        >
          {footer}
        </div>
      )}
    </WhiteCard>
  );
}
