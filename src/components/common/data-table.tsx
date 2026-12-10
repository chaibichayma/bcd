
import type { ReactNode } from "react";
import { ChevronDown, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  align?: "left" | "center" | "right";
  render?: (row: T) => ReactNode;
  className?: string;
  showSortIcon?: boolean;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowKey: (row: T) => string | number;
  className?: string;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  onDeleteRow?: (row: T) => void;
  onEditRow?: (row: T) => void;
}

export function DataTable<T>({
  columns,
  data,
  getRowKey,
  className,
  emptyMessage = "Aucune donnée disponible.",
  onRowClick,
  onDeleteRow,
  onEditRow,
}: DataTableProps<T>) {
  const alignment = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  // Ajout automatique des colonnes d'actions
  const actionColumns: DataTableColumn<T>[] = [
    ...(onDeleteRow
      ? [
          {
            key: "delete",
            header: "Supprimer",
            align: "center" as const,
            className: "whitespace-nowrap",
            render: (row: T) => (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onDeleteRow(row);
                }}
                aria-label="Supprimer"
                title="Supprimer"
                className="inline-flex size-9 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            ),
          },
        ]
      : []),

    ...(onEditRow
      ? [
          {
            key: "edit",
            header: "Modifier",
            align: "center" as const,
            className: "whitespace-nowrap",
            render: (row: T) => (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onEditRow(row);
                }}
                aria-label="Modifier"
                title="Modifier"
                className="inline-flex size-9 items-center justify-center rounded-lg text-[#596579] transition-colors hover:bg-[#EEF1F6] hover:text-[#303A75]"
              >
                <Pencil size={18} />
              </button>
            ),
          },
        ]
      : []),
  ];

  const tableColumns = [...columns, ...actionColumns];

  return (
    <div
      className={cn(
        "block w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain",
        className
      )}
    >
      <table className="w-full min-w-max table-auto border-collapse">
        <thead>
          <tr className="bg-[#F7F8FC]">
            {tableColumns.map((column) => (
              <th
                key={column.key}
                className={cn(
                  "whitespace-nowrap px-4 py-4",
                  "text-xs font-bold uppercase tracking-wide text-[#667085]",
                  alignment[column.align ?? "left"],
                  column.className
                )}
              >
                <div
                  className={cn(
                    "flex items-center gap-2",
                    column.align === "center" && "justify-center",
                    column.align === "right" && "justify-end"
                  )}
                >
                  {column.header}

                  {column.showSortIcon && (
                    <ChevronDown
                      size={15}
                      className="shrink-0 text-gray-500"
                    />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row) => (
              <tr
                key={getRowKey(row)}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  "border-b border-[#E1E5EB] last:border-b-0",
                  "bg-white transition-colors hover:bg-[#FAFBFD]",
                  onRowClick && "cursor-pointer"
                )}
              >
                {tableColumns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-4 py-4 align-middle",
                      "text-base font-medium text-[#596579]",
                      alignment[column.align ?? "left"],
                      column.className
                    )}
                    onClick={(event) => {
                      if (
                        column.key === "selection" ||
                        column.key === "delete" ||
                        column.key === "edit"
                      ) {
                        event.stopPropagation();
                      }
                    }}
                  >
                    {column.render
                      ? column.render(row)
                      : String(
                          (row as Record<string, unknown>)[column.key] ?? ""
                        )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={tableColumns.length}
                className="px-5 py-12 text-center text-base font-semibold text-gray-500"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
