
import { LayoutGrid } from "lucide-react";

import { DataTable } from "@/components/common/data-table";
import { ToggleField } from "@/components/common/toggle-field";

import type { DataTableColumn } from "@/components/common/data-table";
import type { ReferentialItem } from "../types/referentials.types";

interface ReferentialsTableProps {
  data: ReferentialItem[];
  onToggle: (id: number, active: boolean) => void;
}

export function ReferentialsTable({
  data,
  onToggle,
}: ReferentialsTableProps) {
  const columns: DataTableColumn<ReferentialItem>[] = [
    {
      key: "label",
      header: "LIBELLÉ",
      render: (item: ReferentialItem) => (
        <div className="flex items-center gap-2 font-semibold text-[#505B73]">
          <LayoutGrid
            size={16}
            className="shrink-0 text-[#667085]"
          />
          <span>{item.label}</span>
        </div>
      ),
    },
    {
      key: "english",
      header: "ENGLISH",
      render: (item: ReferentialItem) => (
        <span className="text-[#596579]">
          {item.english}
        </span>
      ),
    },
    {
      key: "usages",
      header: "UTILISATIONS",
      align: "right",
      render: (item: ReferentialItem) => (
        <span className="text-[#596579]">
          {item.usages}
        </span>
      ),
    },
    {
      key: "active",
      header: "ACTIF",
      render: (item: ReferentialItem) => (
        <ToggleField
          title=""
          value={item.active}
          onChange={(value: boolean) => onToggle(item.id, value)}
          className="border-0 bg-transparent p-0"
        />
      ),
    },
  ];

  return (
    <DataTable<ReferentialItem>
      columns={columns}
      data={data}
      getRowKey={(item: ReferentialItem) => item.id}
      emptyMessage="Aucune valeur disponible dans ce référentiel."
    />
  );
}
