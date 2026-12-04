
import type { ReactNode } from "react";
import { AppButton } from "./app-button";

export interface StructureItem {
  id: string | number;
  name: string;
  description: string;
  icon: ReactNode;
}

interface StructureListProps {
  items: StructureItem[];
  buttonLabel?: string;
  onView?: (item: StructureItem) => void;
  className?: string;
}

export function StructureList({
  items,
  buttonLabel = "Voir la fiche",
  onView,
  className,
}: StructureListProps) {
  return (
    <div className={className}>
      {items.map((item: StructureItem) => (
        <div
          key={item.id}
          className="flex items-center justify-between gap-4 border-b border-gray-200 py-3 last:border-b-0"
        >
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#34415F] text-white">
              {item.icon}
            </div>

            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-gray-900">
                {item.name}
              </p>

              <p className="truncate text-base text-gray-500">
                {item.description}
              </p>
            </div>
          </div>

          <AppButton
            variant="outline-blue"
            label={buttonLabel}
            onClick={() => onView?.(item)}
            className="h-[54px] min-w-[157px] rounded-lg px-5 text-[18px]"
          />
        </div>
      ))}
    </div>
  );
}
