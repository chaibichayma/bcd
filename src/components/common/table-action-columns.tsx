
import type { DataTableColumn } from "@/components/common/data-table";

interface TableActionColumnsProps<T> {
  onDelete: (row: T) => void;
  onEdit: (row: T) => void;
}

export function createTableActionColumns<T>({
  onDelete,
  onEdit,
}: TableActionColumnsProps<T>): DataTableColumn<T>[] {
  return [
    {
      key: "delete",
      header: "Supprimer",
      align: "center",
      className: "whitespace-nowrap",
      render: (row: T) => (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(row);
          }}
          className="rounded-lg bg-[#FEECEC] px-4 py-2 text-sm font-semibold text-[#D65A5A] transition hover:bg-[#FBDADA] hover:text-[#B94141]"
        >
          Supprimer
        </button>
      ),
    },
    {
      key: "edit",
      header: "Modifier",
      align: "center",
      className: "whitespace-nowrap",
      render: (row: T) => (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(row);
          }}
          className="rounded-lg bg-[#E8F5E9] px-4 py-2 text-sm font-semibold text-[#2E7D32] transition hover:bg-[#D5EBD8] hover:text-[#1B5E20]"
        >
          Modifier
        </button>
      ),
    },
  ];
}
