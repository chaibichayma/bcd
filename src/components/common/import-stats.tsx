
import { cn } from "@/lib/utils";

export interface ImportStat {
  id: string;
  label: string;
  value: string | number;
  className?: string;
}

interface ImportStatsProps {
  items: ImportStat[];
  className?: string;
}

export function ImportStats({
  items,
  className,
}: ImportStatsProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white sm:grid-cols-2 xl:grid-cols-4",
        className
      )}
    >
      {items.map((item, index) => (
        <div
          key={item.id}
          className={cn(
            "flex flex-col gap-3 p-5",
            index !== items.length - 1 &&
              "border-b border-[#DCE1EA] sm:border-r",
            item.className
          )}
        >
          <span className="text-lg font-medium text-[#667085]">
            {item.label}
          </span>

          <span className="text-3xl font-bold tabular-nums text-[#202A44]">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
