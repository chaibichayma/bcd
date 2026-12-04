
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChecklistItem {
  id: string | number;
  label: string;
  icon?: ReactNode;
}

interface InfoChecklistProps {
  title: string;
  items: ChecklistItem[];
  className?: string;
  itemClassName?: string;
}

export function InfoChecklist({
  title,
  items,
  className,
  itemClassName,
}: InfoChecklistProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Title */}
      <h3 className="text-xl font-bold text-[#202A44]">
        {title}
      </h3>

      {/* Checklist */}
      <ul className="flex flex-col gap-5">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "flex items-start gap-4 text-lg font-semibold leading-relaxed text-[#596579]",
              itemClassName
            )}
          >
            <span className="mt-1 shrink-0 text-[#42769B]">
              {item.icon ?? (
                <Check size={21} strokeWidth={2.4} />
              )}
            </span>

            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
