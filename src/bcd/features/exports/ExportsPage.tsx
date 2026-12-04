
import { List, Download } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { SummaryHeader } from "@/components/common/summary-header";
import { DataTable } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";

import { useExports } from "./hooks/use-exports";
import { ExportForm } from "./components/export-form";
import type { ExportRecord } from "./types/exports.types";

export default function ExportsPage() {
  const exportState = useExports();

  const columns = [
  {
    key: "name",
    header: "EXPORT",
    className: "min-w-[200px]",
    render: (row: ExportRecord) => (
      <div className="max-w-[200px]">
        <p className="font-semibold text-[#344054]">
          {row.name}
        </p>
        <p className="mt-1 text-base text-gray-500">
          {row.details}
        </p>
      </div>
    ),
  },
  {
    key: "rows",
    header: "LIGNES",
    align: "center" as const,
    className: "min-w-[75px] whitespace-nowrap",
    render: (row: ExportRecord) =>
      row.rows.toLocaleString("fr-FR"),
  },
  {
    key: "createdBy",
    header: "PAR",
    className: "min-w-[100px]",
    render: (row: ExportRecord) => (
      <div className="max-w-[110px]">
        {row.createdBy}
      </div>
    ),
  },
  {
    key: "status",
    header: "ÉTAT",
    className: "min-w-[350px]",
    render: (row: ExportRecord) => {
      if (row.status === "ready") {
        return (
          <div className="flex min-w-[330px] items-center justify-between gap-3">
            <StatusBadge status="success">
              Prêt · expire le {row.expiration}
            </StatusBadge>

            <AppButton
  variant="outline-blue"
  label="Télécharger"
  onClick={() => exportState.handleDownload(row)}
  className="h-[54px] min-w-0 shrink-0 rounded-lg px-5 text-lg"
/>
          </div>
        );
      }

      if (row.status === "processing") {
        return (
          <StatusBadge status="warning">
            En préparation
          </StatusBadge>
        );
      }

      return (
        <StatusBadge status="neutral">
          Expiré
        </StatusBadge>
      );
    },
  },
];

  return (
    <div className="space-y-7">
      <PageHeader
        title="Exports"
        description="Un export reprend exactement les filtres de l’écran d’où il part. Les fichiers restent disponibles 7 jours."
      />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.7fr_1fr]">
        {/* Nouvel export */}
        <ExportForm
          dataType={exportState.dataType}
          onDataTypeChange={exportState.setDataType}
          format={exportState.format}
          onFormatChange={exportState.setFormat}
          includePrivateFields={exportState.includePrivateFields}
          onPrivateFieldsChange={exportState.setIncludePrivateFields}
          filteredCount={exportState.filteredCount}
          isPreparing={exportState.isPreparing}
          onPrepare={exportState.handlePrepareExport}
        />

        {/* Exports récents */}
        <section className="min-w-0 rounded-2xl border border-gray-200 bg-white p-6">
          <SummaryHeader
            title="Vos exports récents"
            icon={<List className="h-6 w-6 text-[#303A75]" />}
          />

          <div className="mt-5 overflow-hidden rounded-xl border border-gray-200">
            <DataTable
              columns={columns}
              data={exportState.exports}
              getRowKey={(row: ExportRecord) => row.id}
              emptyMessage="Aucun export récent."
              
            />
          </div>
        </section>
      </div>
    </div>
  );
}
