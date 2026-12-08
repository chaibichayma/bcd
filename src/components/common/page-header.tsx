
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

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
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6',
        className,
      )}
    >
      {/* Title and Description */}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[32px] font-bold tracking-tight text-foreground">
          {title}
        </h1>

        {description && (
          <p className="whitespace-pre-line text-[18px] font-semibold leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {/* Optional Actions */}
      {actions && (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
