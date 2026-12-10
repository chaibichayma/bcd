
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "mb-6 flex w-full min-w-0 flex-col gap-3",
        "sm:flex-row sm:items-end sm:justify-between sm:gap-4",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h1 className="break-words text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="whitespace-pre-line break-words text-sm font-semibold leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
