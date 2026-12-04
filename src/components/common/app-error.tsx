
import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppErrorProps {
  title: string;
  description: string;
  className?: string;
}

export function AppError({
  title,
  description,
  className,
}: AppErrorProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-4 rounded-xl border',
        'border-red-200 bg-red-50 p-5',
        className,
      )}
    >
      {/* Error Icon */}
      <AlertTriangle
        className="mt-0.5 size-6 shrink-0 text-red-700"
        strokeWidth={2}
      />

      {/* Error Content */}
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold text-red-900">
          {title}
        </h3>

        <p className="text-base leading-relaxed text-red-900">
          {description}
        </p>
      </div>
    </div>
  );
}
