
import { Download, UsersRound } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { ImportSuccess } from "@/components/common/import-success";

interface ImportResultStepProps {
  importedCount: number;
  itemLabel: string;
  duplicatesCount: number;
  errorsCount: number;
  onDownloadReport: () => void;
  onViewCreated: () => void;
}

export function ImportResultStep({
  importedCount,
  itemLabel,
  duplicatesCount,
  errorsCount,
  onDownloadReport,
  onViewCreated,
}: ImportResultStepProps) {
  return (
    <ImportSuccess
      title={`${importedCount} ${itemLabel} importés`}
      description={`Chacun a reçu un email d’activation. ${duplicatesCount} doublons ont été ignorés ; les ${errorsCount} lignes en erreur sont dans le rapport. L’import est inscrit au journal.`}
      actions={
        <>
          <AppButton
  variant="outline-blue"
  label="Télécharger le rapport"
  icon={<Download size={19} />}
  onClick={onDownloadReport}
  className="h-14 min-w-0 rounded-lg px-6 text-base"
/>

          <AppButton
  variant="primary"
  label="Voir les comptes créés"
  icon={<UsersRound size={19} />}
  onClick={onViewCreated}
  className="h-14 rounded-lg px-6 text-base font-bold"
/>
        </>
      }
    />
  );
}
