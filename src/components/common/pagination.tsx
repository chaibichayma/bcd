
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppButton } from "@/components/common/app-button";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize?: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize = 25,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const startItem =
    totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(currentPage * pageSize, totalItems);

  const getPages = (): (number | "...")[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  const pages = getPages();

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4",
        className
      )}
    >
      {/* Informations */}
      <p className="text-sm font-medium text-gray-500">
        {startItem} à {endItem} sur {totalItems}
      </p>

      {/* Navigation */}
      <div className="flex items-center gap-1.5">
        {pages.map((page, index) =>
          page === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="flex size-10 items-center justify-center text-sm font-semibold text-gray-600"
            >
              ...
            </span>
          ) : (
            <AppButton
  key={page}
  type="button"
  size="sm"
  variant={currentPage === page ? "primary" : "outline-blue"}
  label={String(page)}
  onClick={() => onPageChange(page)}
  aria-label={`Page ${page}`}
  aria-current={currentPage === page ? "page" : undefined}
  className="size-10 min-w-0 rounded-lg p-0 text-sm font-semibold"
/>
          )
        )}

        {/* Page suivante */}
        <AppButton
  type="button"
  size="sm"
  variant="outline-blue"
  icon={<ChevronRight size={22} strokeWidth={2.5} />}
  label=""
  onClick={() =>
    onPageChange(Math.min(currentPage + 1, totalPages))
  }
  disabled={currentPage >= totalPages}
  aria-label="Page suivante"
  className="size-10 min-w-0 rounded-lg p-0"
/>
      </div>
    </div>
  );
}
