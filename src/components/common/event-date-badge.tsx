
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
      className={`flex size-[58px] shrink-0 flex-col items-center justify-center rounded-xl bg-[#781C1C] text-white ${className ?? ""}`}
    >
      <span className="text-2xl font-bold leading-7">
        {day}
      </span>

      <span className="text-base font-semibold leading-5">
        {month}
      </span>
    </div>
  );
}
