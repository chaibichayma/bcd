
import { useEffect, useMemo, useState } from "react";
import { Building2, List, Plus, UserRound } from "lucide-react";
import { useNavigate } from "react-router";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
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
import { createTableActionColumns } from "../../../components/common/table-action-columns";

export default function RequestsPage() {
  const requestsState = useRequests();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);

  // CHARGEMENT INITIAL
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // INSTRUIRE UNE DEMANDE
  const handleReview = (request: Request) => {
    navigate(`/bcd/requests/${request.id}`);
  };

  // SUPPRIMER UNE DEMANDE
  // OUVRIR LA CONFIRMATION DE SUPPRESSION
const handleDeleteRequest = (request: Request) => {
  setSelectedRequest(request);
  setIsDeleteDialogOpen(true);
};

// CONFIRMER LA SUPPRESSION
const handleConfirmDelete = () => {
  if (!selectedRequest) return;

  console.log("Supprimer la demande :", selectedRequest);

  // À connecter au backend

  setSelectedRequest(null);
  setIsDeleteDialogOpen(false);
};

// FERMER LA CONFIRMATION
const handleCloseDeleteDialog = () => {
  setSelectedRequest(null);
  setIsDeleteDialogOpen(false);
};

  // MODIFIER UNE DEMANDE
  // MODIFIER UNE DEMANDE
const handleEditRequest = (request: Request) => {
  navigate(`/bcd/requests/${request.id}/edit`, {
    state: { request },
  });
};

// CRÉER UNE DEMANDE
const handleCreateDemande = () => {
  navigate("/bcd/requests/create");
};

  // COLONNES PRINCIPALES DU TABLEAU
  const columns = useMemo<DataTableColumn<Request>[]>(
    () => [
      {
        key: "name",
        header: "Demande",
        render: (request) => (
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-11 ${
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
              <p className="break-words font-semibold text-[#202943]">
                {request.name}
              </p>
              <p className="break-words text-sm font-normal text-[#788397]">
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
      },
      {
        key: "waiting",
        header: "Attente",
      },
      {
        key: "status",
        header: "Statut",
        render: (request) => (
          <StatusBadge status={request.status} />
        ),
      },
      {
        key: "action",
        header: "",
        align: "right",
        render: (request) => (
          <AppButton
            variant="outline-blue"
            label={
              request.status === "no_response"
                ? "Traiter"
                : "Instruire"
            }
            onClick={() => handleReview(request)}
            className="h-10 whitespace-nowrap rounded-lg px-3 text-sm sm:h-12 sm:px-5 sm:text-base"
          />
        ),
      },
    ],
    [navigate]
  );

  // COLONNES SUPPRIMER ET MODIFIER
  const actionColumns = useMemo(
    () =>
      createTableActionColumns<Request>({
        onDelete: handleDeleteRequest,
        onEdit: handleEditRequest,
      }),
    []
  );

  // COLONNES FINALES
  const finalColumns = [...columns, ...actionColumns];

  // RÉESSAYER
  const handleRetry = () => {
    setIsLoading(true);
    setHasError(false);

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  // RÉINITIALISER LA RECHERCHE ET LES FILTRES
  const handleReset = () => {
    requestsState.setSearch("");
    requestsState.setStatus("");
    requestsState.setActiveTab("all");
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <PageHeader
        title="Demandes à instruire"
        description="Vérifications et affiliations restées sans réponse. Le demandeur est prévenu automatiquement de chaque décision."

        actions={
          <AppButton
            variant="primary"
            label="Créer une demande"
            icon={<Plus size={21} />}
            onClick={handleCreateDemande}
            className="h-[50px] whitespace-nowrap px-7 text-xl"
          />
        }
      />

      {/* ONGLETS */}
      <div className="w-full min-w-0">
        <FilterTabs
          tabs={requestsState.tabs}
          value={requestsState.activeTab}
          onChange={requestsState.setActiveTab}
          size="large"
          className="max-w-full"
        />
      </div>

      {/* RECHERCHE ET FILTRES */}
      <div className="w-full min-w-0">
        <Filters
          searchValue={requestsState.search}
          onSearchChange={requestsState.setSearch}
          searchPlaceholder="Demandeur, structure..."
          filters={requestsState.filters}
          className="w-full min-w-0"
        />
      </div>

      {/* CHARGEMENT, ERREUR OU RÉSULTATS */}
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
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* NOMBRE DE RÉSULTATS */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <p className="break-words text-sm text-gray-500">
              <span className="font-bold text-gray-700">
                {requestsState.filteredRequests.length} demandes
              </span>{" "}
              correspondent à vos critères.
            </p>
          </div>

          {/* TABLEAU ET PAGINATION */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">

            {/* TABLEAU */}
            <div className="w-full min-w-0 overflow-x-auto">
              <DataTable
                columns={finalColumns}
                data={requestsState.paginatedRequests}
                getRowKey={(request) => request.id}
                emptyMessage="Aucune demande à afficher."
                className="w-full"
              />
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-gray-200 p-3 sm:p-4">
              <Pagination
                currentPage={requestsState.currentPage}
                totalItems={requestsState.filteredRequests.length}
                pageSize={requestsState.pageSize}
                totalPages={requestsState.totalPages}
                onPageChange={requestsState.setCurrentPage}
              />
            </div>

          </section>
        </div>
      ) : (
        /* AUCUN RÉSULTAT */
        <EmptyState
          title="Aucune demande en attente"
          description="Tout est instruit. Les nouvelles demandes apparaîtront ici et dans le compteur du menu."
          actionLabel="Voir les demandes décidées"
          actionIcon={<List size={18} />}
          onAction={handleReset}
        />
      )}

      {/* CONFIRMATION DE SUPPRESSION */}
<ConfirmationDialog
  open={isDeleteDialogOpen}
  onClose={handleCloseDeleteDialog}
  onConfirm={handleConfirmDelete}
  title="Confirmer la suppression"
  description={
    <>
      Êtes-vous sûre de vouloir supprimer la demande de{" "}
      <strong className="font-semibold text-[#202943]">
        {selectedRequest?.name}
      </strong>
      ? Cette action est irréversible.
    </>
  }
  confirmLabel="Supprimer la demande"
  cancelLabel="Annuler"
  variant="danger"
/>
    </div>
  );
}
