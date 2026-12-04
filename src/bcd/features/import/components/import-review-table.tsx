
import { CheckCircle2, Hourglass, X } from "lucide-react";

import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";

import type { ImportRow } from "../types/import.types";
import { AppButton } from "@/components/common/app-button";

interface ImportReviewTableProps {
  rows: ImportRow[];
  totalRows: number;
  showErrorsOnly: boolean;
  onToggleErrors: () => void;
}

function ResultBadge({ row }: { row: ImportRow }) {
  const config = {
    ready: {
      label: "Prête",
      icon: <CheckCircle2 size={15} />,
      className: "bg-[#E8F6EF] text-[#16734F]",
    },
    duplicate: {
      label: "Doublon",
      icon: <Hourglass size={15} />,
      className: "bg-[#FFF5DF] text-[#876311]",
    },
    error: {
      label: "Erreur",
      icon: <X size={15} />,
      className: "bg-[#FDECEF] text-[#A51D32]",
    },
  }[row.status];

  return (
    <div className="flex flex-col items-start gap-1.5">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${config.className}`}
      >
        {config.icon}
        {config.label}
      </span>

      {row.message && row.status !== "ready" && (
        <span className="text-sm font-medium text-[#667085]">
          {row.message}
        </span>
      )}
    </div>
  );
}

export function ImportReviewTable({
  rows,
  totalRows,
  showErrorsOnly,
  onToggleErrors,
}: ImportReviewTableProps) {
  const columns: DataTableColumn<ImportRow>[] = [
    {
      key: "line",
      header: "Ligne",
      align: "right",
      className: "w-[90px]",
      render: (row) => row.line,
    },
    {
      key: "name",
      header: "Structure",
      className: "min-w-[300px]",
      render: (row) => (
        <div className="flex flex-col gap-1">
          <span className="font-bold text-[#596579]">
            {row.name}
          </span>
          <span className="text-[#667085]">
            {row.email}
          </span>
        </div>
      ),
    },
    {
      key: "country",
      header: "Pays",
      render: (row) => row.country,
    },
    {
      key: "status",
      header: "Résultat",
      render: (row) => <ResultBadge row={row} />,
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
      <DataTable
        columns={columns}
        data={rows}
        getRowKey={(row) => row.id}
        emptyMessage="Aucune ligne à afficher."
        className="[&_tbody_tr]:min-h-[80px]"
      />

      <div className="flex flex-wrap items-center gap-3 border-t border-[#DCE1EA] px-5 py-4">
        <span className="text-base text-[#667085]">
          {rows.length > 0
            ? `Lignes ${rows[0].line} à ${rows[rows.length - 1].line} sur ${totalRows}`
            : `0 ligne sur ${totalRows}`}
        </span>

        <span className="text-gray-300">·</span>

        <AppButton
  variant="tertiary"
  label={
    showErrorsOnly
      ? "Afficher toutes les lignes"
      : "Afficher les erreurs seulement"
  }
  onClick={onToggleErrors}
  className="text-base font-bold"
/>
      </div>
    </div>
  );
}
