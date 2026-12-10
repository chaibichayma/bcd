
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CategoryItem {
  id: string | number;
  title: string;
  description: string;
  icon?: ReactNode;
}

interface CategoryGridProps {
  items: CategoryItem[];
  columns?: 1 | 2 | 3;
  className?: string;
  onItemClick?: (item: CategoryItem) => void;
}

export function CategoryGrid({
  items,
  columns = 2,
  className,
  onItemClick,
}: CategoryGridProps) {
  const gridColumns = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
  };

  return (
    <div
      className={cn(
        "grid gap-4",
        gridColumns[columns],
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => onItemClick?.(item)}
          className={cn(
            "rounded-xl border border-[#DDE2E8] bg-[#FCFCFD] p-5",
            "transition-colors",
            onItemClick && "cursor-pointer hover:bg-[#F7F8FC]"
          )}
        >
          <div className="mb-2 flex items-center gap-3">
            {item.icon && (
              <span className="flex shrink-0 items-center justify-center text-[#344275]">
                {item.icon}
              </span>
            )}

            <h3 className="text-lg font-bold text-[#202A44]">
              {item.title}
            </h3>
          </div>

          <p className="text-base leading-7 text-[#667085]">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
