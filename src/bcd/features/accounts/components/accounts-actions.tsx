
import type { ChangeEvent, RefObject } from "react";
import { AppButton } from "@/components/common/app-button";
import { Upload, Download, Plus } from "lucide-react";

interface AccountsActionsProps {
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
  onCreate: () => void;
  exportDisabled?: boolean;
}

export function AccountsActions({
  fileInputRef,
  onFileChange,
  onExport,
  onCreate,
  exportDisabled = false,
}: AccountsActionsProps) {
  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={onFileChange}
      />

      <div className="flex flex-wrap items-center gap-3">
        <AppButton
  variant="secondary"
  label="Importer des comptes"
  icon={<Upload size={18} />}
  onClick={() => fileInputRef.current?.click()}
/>

<AppButton
  variant="secondary"
  label="Exporter la sélection filtrée"
  icon={<Download size={18} />}
  onClick={onExport}
  disabled={exportDisabled}
/>

       <AppButton
  variant="primary"
  label="Créer un compte"
  icon={<Plus size={18} />}
  onClick={onCreate}
/>
      </div>
    </>
  );
}
