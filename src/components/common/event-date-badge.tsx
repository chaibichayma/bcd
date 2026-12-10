
import { cn } from "@/lib/utils";

interface EventDateBadgeProps {
  day: string | number;
  month: string;
  className?: string;
}

export function EventDateBadge({
  day,
  month,
  className,
}: EventDateBadgeProps) {
  return (
    <div
      className={cn(
        "flex size-[58px] max-w-full shrink-0 flex-col items-center justify-center",
        "overflow-hidden rounded-xl bg-[#781C1C] text-center text-white",
        className
      )}
    >
      <span className="max-w-full break-words text-2xl font-bold leading-7">
        {day}
      </span>

      <span className="max-w-full break-words text-base font-semibold leading-5">
        {month}
      </span>
    </div>
  );
}
