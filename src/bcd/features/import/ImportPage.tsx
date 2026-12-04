
import { useState } from "react";

import { PageHeader } from "@/components/common/page-header";
import { ImportStepper } from "@/components/common/import-stepper";
import { PageSkeleton } from "@/components/common/page-skeleton";
import { ErrorState } from "@/components/common/error-state";

import { useImport } from "./hooks/use-import";

import { ImportFileStep } from "./components/import-file-step";
import { ImportVerificationStep } from "./components/import-verification-step";
import { ImportResultStep } from "./components/import-result-step";

const steps = [
  { id: 1, label: "Fichier" },
  { id: 2, label: "Vérification" },
  { id: 3, label: "Import" },
];

export default function ImportPage() {
  const importState = useImport();

  const [isPageLoading] = useState(false);

  const accountTypeLabel =
    importState.accountType === "persons"
      ? "Comptes de personnes"
      : "Structures avec leur administrateur";

  const activationEmailLabel =
    importState.activationEmail === "none"
      ? "Ne pas envoyer d'email"
      : "Envoyer à chaque compte créé";

  const handleDownloadTemplate = () => {
    // À connecter au téléchargement réel du modèle CSV.
    console.log("Télécharger le modèle CSV");
  };

  const handleDownloadReport = () => {
    // À connecter à la génération du rapport d'import.
    console.log("Télécharger le rapport");
  };

  const handleViewCreated = () => {
    // À connecter à la page des comptes ou structures créés.
    console.log("Afficher les comptes créés");
  };

  if (isPageLoading || importState.isLoading) {
    return <PageSkeleton variant="table" rows={5} />;
  }

  if (importState.hasError) {
    return (
      <ErrorState
        title="Impossible de traiter le fichier"
        description="Une erreur est survenue pendant le traitement. Veuillez réessayer."
        actionLabel="Réessayer"
        onRetry={importState.handleRetry}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <PageHeader
        title="Import en masse"
        description="Créer des comptes de personnes ou de structures à partir d’un fichier. Rien n’est importé sans votre vérification."
      />

      {/* Steps */}
      <ImportStepper
        steps={steps}
        currentStep={importState.currentStep}
      />

      {/* Step 1 */}
      {importState.currentStep === 1 && (
        <ImportFileStep
  file={importState.file}
  onFileChange={importState.setFile}
  accountType={importState.accountType}
  activationEmail={importState.activationEmail}
  onAccountTypeChange={importState.handleAccountTypeChange}
  onActivationEmailChange={importState.handleActivationEmailChange}
  onDownloadTemplate={handleDownloadTemplate}
  onNext={importState.handleNextStep}
/>
      )}

      {/* Step 2 */}
      {importState.currentStep === 2 && (
        <ImportVerificationStep
          rows={importState.rows}
          summary={importState.summary}
          showErrorsOnly={importState.showErrorsOnly}
          onToggleErrors={() =>
            importState.setShowErrorsOnly((previous) => !previous)
          }
          onReplaceFile={importState.handlePreviousStep}
          onImport={importState.handleImport}
          isLoading={importState.isLoading}
          itemLabel={importState.readyLabel}
        />
      )}

      {/* Step 3 */}
      {importState.currentStep === 3 && (
        <ImportResultStep
          importedCount={importState.summary.ready}
          itemLabel={importState.readyLabel}
          duplicatesCount={importState.summary.duplicates}
          errorsCount={importState.summary.errors}
          onDownloadReport={handleDownloadReport}
          onViewCreated={handleViewCreated}
        />
      )}
    </div>
  );
}
