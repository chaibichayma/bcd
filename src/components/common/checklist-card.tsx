
import type { ReactNode } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

interface ChecklistCardProps {
  title: string;
  items: ChecklistItem[];
  footer?: ReactNode;
  className?: string;
}

export function ChecklistCard({
  title,
  items,
  footer,
  className,
}: ChecklistCardProps) {
  const completedCount = items.filter(
    (item) => item.completed
  ).length;

  return (
    <section
      className={cn(
        "rounded-2xl border border-[#DDE3ED] bg-white p-7",
        className
      )}
    >
      {/* En-tête */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-3 text-xl font-bold text-[#202A44]">
          <CheckCircle2
            size={24}
            className="shrink-0 text-[#303A75]"
          />
          {title}
        </h3>

        <span className="shrink-0 text-xl font-bold text-[#303A75]">
          {completedCount} / {items.length}
        </span>
      </div>

      {/* Liste des vérifications */}
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3"
          >
            {item.completed ? (
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-[#16866A]"
              />
            ) : (
              <Circle
                size={19}
                className="mt-0.5 shrink-0 text-[#98A2B3]"
              />
            )}

            <span
              className={cn(
                "text-base leading-6",
                item.completed
                  ? "text-[#596579]"
                  : "text-[#98A2B3]"
              )}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>

      {/* Texte complémentaire */}
      {footer && (
        <div className="mt-5 text-sm leading-6 text-[#667085]">
          {footer}
        </div>
      )}
    </section>
  );
}
