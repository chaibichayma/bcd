
import { Check, Upload } from "lucide-react";

import { AppButton } from "@/components/common/app-button";

interface ImportFooterProps {
  readyCount: number;
  itemLabel: string;
  onReplaceFile: () => void;
  onImport: () => void;
  isLoading?: boolean;
}

export function ImportFooter({
  readyCount,
  itemLabel,
  onReplaceFile,
  onImport,
  isLoading = false,
}: ImportFooterProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#DCE1EA] bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <p className="text-base text-[#667085]">
        Aucun compte n’est créé avant votre confirmation.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <AppButton
  variant="outline-blue"
  label="Déposer un fichier corrigé"
  icon={<Upload size={19} />}
  onClick={onReplaceFile}
  className="h-14 min-w-0 rounded-lg px-5 text-base"
/>

        <AppButton
  variant="primary"
  label={`Importer ${readyCount} ${itemLabel}`}
  icon={<Check size={19} />}
  onClick={onImport}
  disabled={readyCount === 0 || isLoading}
  isLoading={isLoading}
  className="h-14 rounded-lg px-6 text-base font-bold"
/>
      </div>
    </div>
  );
}
