
import { Pencil } from "lucide-react";
import { cn } from "@/lib/utils";

interface EventScheduleItemProps {
  date: string;
  hours: string;
  onEdit?: () => void;
  className?: string;
}

export function EventScheduleItem({
  date,
  hours,
  onEdit,
  className,
}: EventScheduleItemProps) {
  return (
    <div
      className={cn(
        "flex min-h-[74px] items-center justify-between gap-4",
        "rounded-xl border border-[#DDE3ED] bg-[#F8FAFC] px-4 py-4",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="text-lg font-bold text-[#202A44]">
          {date}
        </span>

        <span className="text-lg text-[#667085]">
          {hours}
        </span>
      </div>

      <button
        type="button"
        onClick={onEdit}
        aria-label={`Modifier les horaires du ${date}`}
        className="shrink-0 rounded-lg p-2 text-[#202A44] transition-colors hover:bg-[#E9ECF4]"
      >
        <Pencil size={20} />
      </button>
    </div>
  );
}
