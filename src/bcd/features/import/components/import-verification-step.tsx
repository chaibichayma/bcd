
import { ImportStats } from "@/components/common/import-stats";
import { ImportAlert } from "@/components/common/import-alert";

import { ImportReviewTable } from "./import-review-table";
import { ImportFooter } from "./import-footer";

import type { ImportRow, ImportSummary } from "../types/import.types";

interface ImportVerificationStepProps {
  rows: ImportRow[];
  summary: ImportSummary;
  showErrorsOnly: boolean;
  onToggleErrors: () => void;
  onReplaceFile: () => void;
  onImport: () => void;
  isLoading: boolean;
  itemLabel: string;
}

export function ImportVerificationStep({
  rows,
  summary,
  showErrorsOnly,
  onToggleErrors,
  onReplaceFile,
  onImport,
  isLoading,
  itemLabel,
}: ImportVerificationStepProps) {
  const stats = [
    { id: "read", label: "Lignes lues", value: summary.read },
    { id: "ready", label: "Prêtes", value: summary.ready },
    {
      id: "duplicates",
      label: "Doublons ignorés",
      value: summary.duplicates,
    },
    { id: "errors", label: "Erreurs", value: summary.errors },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ImportStats items={stats} />

      {summary.errors > 0 && (
        <ImportAlert
          variant="warning"
          title={`${summary.errors} lignes en erreur.`}
        >
          Vous pouvez importer les {summary.ready} lignes prêtes
          maintenant et traiter les autres plus tard, ou corriger
          le fichier et le déposer à nouveau.
        </ImportAlert>
      )}

      <ImportReviewTable
        rows={rows}
        totalRows={summary.read}
        showErrorsOnly={showErrorsOnly}
        onToggleErrors={onToggleErrors}
      />

      <ImportFooter
        readyCount={summary.ready}
        itemLabel={itemLabel}
        onReplaceFile={onReplaceFile}
        onImport={onImport}
        isLoading={isLoading}
      />
    </div>
  );
}
