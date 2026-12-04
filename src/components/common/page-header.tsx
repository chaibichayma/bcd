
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
        'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6',
        className,
      )}
    >
      {/* Title and Description */}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[32px] font-bold tracking-tight text-foreground">
          {title}
        </h1>

        {description && (
          <p className="text-[18px] font-semibold text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {/* Optional Actions */}
      {actions && (
        <div className="flex items-center gap-2 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
