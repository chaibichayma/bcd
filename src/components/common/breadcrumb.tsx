
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import type { BreadcrumbItem } from "@/features/events/types/breadcrumb.types";
import { cn } from "@/lib/utils";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({
  items,
  className,
}: BreadcrumbProps) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={cn("flex items-center gap-2", className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div
            key={`${item.label}-${index}`}
            className="flex min-w-0 items-center gap-2"
          >
            {isLast ? (
              <span
                aria-current="page"
                className="truncate text-lg font-medium text-[#667085]"
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.href ?? "#"}
                className="truncate text-lg font-semibold text-[#39709B] transition-colors hover:text-[#781C1C]"
              >
                {item.label}
              </Link>
            )}

            {!isLast && (
              <ChevronRight
                size={18}
                className="shrink-0 text-[#667085]"
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
