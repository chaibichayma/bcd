
import {
  CheckCircle2,
  AlertTriangle,
  Clock3,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type AttendanceStatus =
  | "present"
  | "absent"
  | "pending"
  | "free";

export interface AttendanceItem {
  id: string | number;
  number: number;
  status: AttendanceStatus;
}

interface AttendanceStatusGridProps {
  items: AttendanceItem[];
  className?: string;
  onItemClick?: (item: AttendanceItem) => void;
}

const statusConfig = {
  present: {
    label: "Présents",
    icon: CheckCircle2,
    iconClass: "text-[#168B68]",
    cardClass: "border-[#B9DCCF] bg-[#EAF5F0]",
  },
  absent: {
    label: "Un absent",
    icon: AlertTriangle,
    iconClass: "text-[#A77A0B]",
    cardClass: "border-[#E6CE8C] bg-[#FBF5E5]",
  },
  pending: {
    label: "À pointer",
    icon: Clock3,
    iconClass: "text-[#667085]",
    cardClass: "border-dashed border-[#C8CDD6] bg-white",
  },
  free: {
    label: "Libre",
    icon: X,
    iconClass: "text-[#667085]",
    cardClass: "border-[#DCE1EA] bg-[#F2F3F6]",
  },
};

const legendItems: AttendanceStatus[] = [
  "present",
  "absent",
  "pending",
  "free",
];

export function AttendanceStatusGrid({
  items,
  className,
  onItemClick,
}: AttendanceStatusGridProps) {
  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {legendItems.map((status) => {
          const config = statusConfig[status];
          const Icon = config.icon;

          return (
            <div key={status} className="flex items-center gap-2">
              <Icon
                size={17}
                className={config.iconClass}
              />
              <span className="text-base text-[#48566A]">
                {status === "present"
                  ? "Présents"
                  : status === "absent"
                    ? "Un absent"
                    : status === "pending"
                      ? "À pointer"
                      : "Libre"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Attendance cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => {
          const config = statusConfig[item.status];
          const Icon = config.icon;

          return (
            <div
              key={item.id}
              onClick={() => onItemClick?.(item)}
              className={cn(
                "min-h-[94px] rounded-xl border p-3 transition-colors",
                config.cardClass,
                onItemClick && "cursor-pointer hover:brightness-95"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#202A44]">
                  {item.number}
                </span>

                <Icon
                  size={17}
                  className={config.iconClass}
                />
              </div>

              <p className="mt-2 text-base font-semibold text-[#48566A]">
                {config.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
