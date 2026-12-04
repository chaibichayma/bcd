
import { useEffect, useState } from "react";
import { Users } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { PageSkeleton } from "@/components/common/page-skeleton";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";

import { useDuplicates } from "./hooks/use-duplicates";
import { duplicatesTabs } from "./data/duplicates-tabs.data";

import { DuplicateContent } from "./components/duplicate-content";
import { DuplicateActions } from "./components/duplicate-actions";

export default function DuplicatesPage() {
  const {
    activeTab,
    handleTabChange,
    structureDuplicates,
    retainedIds,
    handleSelectRetained,
    handleNotDuplicate,
    handleMerge,
  } = useDuplicates();

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const currentDuplicate = structureDuplicates[0];

  // Réinitialiser les états d'affichage au changement d'onglet
  useEffect(() => {
    setHasError(false);
    setIsLoading(false);
  }, [activeTab]);

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);

    // À remplacer par le nouvel appel API
    setIsLoading(false);
  };

  const handleReset = () => {
    handleTabChange("structures");
  };

  // Loading
  if (isLoading) {
    return <PageSkeleton variant="table" rows={4} />;
  }

  // Error
  if (hasError) {
    return (
      <ErrorState
        title="Impossible de charger les doublons"
        description="Une erreur est survenue lors du chargement des doublons. Veuillez réessayer."
        actionLabel="Réessayer"
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <PageHeader
        title="Doublons"
        description="Deux structures ou deux comptes qui désignent la même entité ou la même personne. La fusion regroupe tout sur la fiche conservée ; l’autre est supprimée. Action tracée au journal."
      />

      {/* Tabs */}
      <div className="w-fit max-w-full">
        <FilterTabs
          tabs={duplicatesTabs}
          value={activeTab}
          onChange={handleTabChange}
          size="large"
        />
      </div>

      {/* Structures */}
      {activeTab === "structures" && (
        <>
          {currentDuplicate ? (
            <section className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
              <div className="flex flex-col gap-6 p-7">
                <DuplicateContent
                  duplicate={currentDuplicate}
                  retainedId={
                    retainedIds[currentDuplicate.id] ??
                    currentDuplicate.retainedId
                  }
                  onSelectRetained={(structureId) =>
                    handleSelectRetained(
                      currentDuplicate.id,
                      structureId
                    )
                  }
                />
              </div>

              <DuplicateActions
                onNotDuplicate={() =>
                  handleNotDuplicate(currentDuplicate.id)
                }
                onMerge={() =>
                  handleMerge(currentDuplicate.id)
                }
              />
            </section>
          ) : (
            <EmptyState
              title="Aucun doublon de structure"
              description="Aucune structure en doublon ne nécessite actuellement votre intervention."
              actionLabel="Réinitialiser les filtres"
              actionIcon={<Users size={18} />}
              onAction={handleReset}
            />
          )}
        </>
      )}

      {/* Accounts */}
      {activeTab === "accounts" && (
        <EmptyState
          title="Aucun doublon de compte"
          description="Aucun compte en doublon ne nécessite actuellement votre intervention."
          actionLabel="Voir les structures"
          actionIcon={<Users size={18} />}
          onAction={handleReset}
        />
      )}
    </div>
  );
}
