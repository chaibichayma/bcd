
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormSectionProps {
  title: string;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function FormSection({
  title,
  icon,
  actions,
  children,
  className,
  contentClassName,
}: FormSectionProps) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-[#DDE3ED] bg-white p-7",
        className
      )}
    >
      {/* En-tête */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-[#202A44]">
          {icon && <span className="shrink-0">{icon}</span>}
          {title}
        </h2>

        {actions && (
          <div className="flex items-center gap-3">
            {actions}
          </div>
        )}
      </div>

      {/* Contenu */}
      <div className={cn("space-y-6", contentClassName)}>
        {children}
      </div>
    </section>
  );
}
