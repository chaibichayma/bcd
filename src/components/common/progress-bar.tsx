
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  trackClassName?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  trackClassName,
  barClassName,
}: ProgressBarProps) {
  const percentage =
    max > 0
      ? Math.min(Math.max((value / max) * 100, 0), 100)
      : 0;

  return (
    <div
      className={cn(
        "h-5 w-full overflow-hidden rounded-full bg-[#E5EAF1]",
        trackClassName
      )}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full bg-[#303A75] transition-all duration-500",
          className,
          barClassName
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
