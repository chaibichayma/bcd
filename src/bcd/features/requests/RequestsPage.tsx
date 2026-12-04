
import { useEffect, useMemo, useState } from "react";
import { Building2, List, UserRound } from "lucide-react";
import { useNavigate } from "react-router";

import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Filters } from "@/components/common/filters";
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { Pagination } from "@/components/common/pagination";
import { AppButton } from "@/components/common/app-button";
import { StatusBadge } from "@/components/common/status-badge";
import { PageSkeleton } from "@/components/common/page-skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";

import { useRequests } from "./hooks/use-requests";
import type { Request } from "./types/requests.types";

export default function RequestsPage() {
  const requestsState = useRequests();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // ==========================================
  // CHARGEMENT INITIAL
  // ==========================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // ==========================================
  // RÉESSAYER
  // ==========================================

  const handleRetry = () => {
    setIsLoading(true);
    setHasError(false);

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  // ==========================================
  // INSTRUIRE UNE DEMANDE
  // ==========================================

  const handleReview = (request: Request) => {
  navigate(`/bcd/requests/${request.id}`);
};

  // ==========================================
  // COLONNES DU TABLEAU
  // ==========================================

  const columns = useMemo<DataTableColumn<Request>[]>(
    () => [
      {
        key: "name",
        header: "Demande",
        className: "min-w-[360px]",
        render: (request) => (
          <div className="flex items-center gap-3">
            <div
              className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                request.iconType === "structure"
                  ? "bg-[#326B99] text-white"
                  : "bg-[#E8EDF5] text-[#52658A]"
              }`}
            >
              {request.iconType === "structure" ? (
                <Building2 size={21} />
              ) : request.initials ? (
                <span className="text-sm font-bold">
                  {request.initials}
                </span>
              ) : (
                <UserRound size={22} />
              )}
            </div>

            <div className="min-w-0">
              <p className="font-semibold text-[#202943]">
                {request.name}
              </p>

              <p className="text-sm font-normal text-[#788397]">
                {request.description}
              </p>
            </div>
          </div>
        ),
      },
      {
        key: "receivedAt",
        header: "Reçue",
        showSortIcon: true,
        className: "min-w-[150px]",
      },
      {
        key: "waiting",
        header: "Attente",
        className: "min-w-[120px]",
      },
      {
        key: "status",
        header: "Statut",
        className: "min-w-[260px]",
        render: (request) => (
          <StatusBadge status={request.status} />
        ),
      },
      {
        key: "action",
        header: "",
        align: "right",
        className: "min-w-[125px]",
        render: (request) => (
          <AppButton
  variant="outline-blue"
  label={
    request.status === "no_response"
      ? "Traiter"
      : "Instruire"
  }
  onClick={() => handleReview(request)}
  className="h-12 min-w-0 rounded-lg px-5 text-base"
/>
        ),
      },
    ],
    []
  );

  // ==========================================
  // RÉINITIALISER LA RECHERCHE ET LES FILTRES
  // ==========================================

  const handleReset = () => {
    requestsState.setSearch("");
    requestsState.setStatus("");
    requestsState.setActiveTab("all");
  };

  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (
    <div className="w-full min-w-0 space-y-6 overflow-x-hidden p-6">
      {/* En-tête */}
      <PageHeader
        title="Demandes à instruire"
        description="Vérifications et affiliations restées sans réponse. Le demandeur est prévenu automatiquement de chaque décision."
      />

      {/* Onglets */}
      <FilterTabs
        tabs={requestsState.tabs}
        value={requestsState.activeTab}
        onChange={requestsState.setActiveTab}
        size="large"
      />

      {/* Recherche et filtres */}
      <Filters
        searchValue={requestsState.search}
        onSearchChange={requestsState.setSearch}
        searchPlaceholder="Demandeur, structure..."
        filters={requestsState.filters}
      />

      {/* Chargement, erreur ou résultats */}
      {isLoading ? (
        <PageSkeleton variant="table" rows={6} />
      ) : hasError ? (
        <ErrorState
          title="La liste des demandes n'a pas pu être chargée"
          description="Vos filtres sont conservés. Réessayez ; si le problème persiste, vérifiez votre connexion."
          actionLabel="Réessayer"
          onRetry={handleRetry}
        />
      ) : requestsState.filteredRequests.length > 0 ? (
        <>
          {/* Nombre de résultats */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-700">
                {requestsState.filteredRequests.length} demandes
              </span>{" "}
              correspondent à vos critères.
            </p>
          </div>

          {/* Tableau et pagination */}
          <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">
            <DataTable
              columns={columns}
              data={requestsState.paginatedRequests}
              getRowKey={(request) => request.id}
              emptyMessage="Aucune demande à afficher."
            />

            {/* Pagination */}
            <div className="border-t border-gray-200 p-4">
              <Pagination
                currentPage={requestsState.currentPage}
                totalItems={requestsState.filteredRequests.length}
                pageSize={requestsState.pageSize}
                totalPages={requestsState.totalPages}
                onPageChange={requestsState.setCurrentPage}
              />
            </div>
          </div>
        </>
      ) : (
        /* Aucun résultat */
        <EmptyState
          title="Aucune demande en attente"
          description="Tout est instruit. Les nouvelles demandes apparaîtront ici et dans le compteur du menu."
          actionLabel="Voir les demandes décidées"
          actionIcon={<List size={18} />}
          onAction={handleReset}
        />
      )}
    </div>
  );
}


