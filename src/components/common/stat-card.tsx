
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Minus,
} from 'lucide-react';

import { cn } from '@/lib/utils';

type TrendType = 'positive' | 'negative' | 'neutral';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;

  trend?: {
    value: string;
    label?: string;
    type: TrendType;
  };

  description?: string;
  className?: string;
}

const trendStyles: Record<TrendType, string> = {
  positive: 'text-success',
  negative: 'text-destructive',
  neutral: 'text-muted-foreground',
};

const trendIcons: Record<TrendType, LucideIcon> = {
  positive: ArrowUpRight,
  negative: ArrowDownRight,
  neutral: Minus,
};

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  description,
  className,
}: StatCardProps) {
  const TrendIcon = trend
    ? trendIcons[trend.type]
    : null;

  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card p-5',
        'flex flex-col gap-4',
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-semibold text-muted-foreground">
          {title}
        </span>

        {Icon && (
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-6" />
          </div>
        )}
      </div>

      {/* Value */}
      <div className="flex flex-col gap-2">
        <span className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
          {value}
        </span>

        {/* Trend */}
        {trend && TrendIcon && (
          <div
            className={cn(
              'flex items-center gap-1 text-base font-semibold',
              trendStyles[trend.type],
            )}
          >
            <TrendIcon className="size-4" />

            <span>{trend.value}</span>

            {trend.label && (
              <span className="font-medium text-muted-foreground">
                {trend.label}
              </span>
            )}
          </div>
        )}

        {description && (
          <p className="text-sm font-medium text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
