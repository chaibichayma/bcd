
import { useMemo, useState } from "react";
import { FileText, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { Pagination } from "@/components/common/pagination";
import { StatusBadge } from "@/components/common/status-badge";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import { createTableActionColumns } from "@/components/common/table-action-columns";

import { initialFixedPages } from "../data/pages.data";
import type { FixedPage } from "../types/pages.types";

const PAGE_SIZE = 10;

export default function FixedPagesPage() {
  const navigate = useNavigate();

  const [pages, setPages] = useState<FixedPage[]>(initialFixedPages);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedPage, setSelectedPage] =
    useState<FixedPage | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
    useState(false);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(pages.length / PAGE_SIZE)
  );

  const currentPages = useMemo(
    () =>
      pages.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
      ),
    [pages, currentPage]
  );


  // VOIR UNE PAGE
  const handleViewPage = (page: FixedPage) => {
    navigate(`/bcd/pages/${page.id}`);
  };


// AJOUTER UNE PAGE
const handleCreatePage = () => {
  navigate("/bcd/pages/new", {
    state: { mode: "create" },
  });
};

// MODIFIER UNE PAGE
const handleEditPage = (page: FixedPage) => {
  navigate("/bcd/pages/new", {
    state: {
      mode: "edit",
      page,
    },
  });
};

  // OUVRIR LA CONFIRMATION DE SUPPRESSION
  const handleDeletePage = (page: FixedPage) => {
    setSelectedPage(page);
    setIsDeleteDialogOpen(true);
  };

  // CONFIRMER LA SUPPRESSION
  const handleConfirmDelete = () => {
    if (!selectedPage) return;

    const updatedPages = pages.filter(
      (page) => page.id !== selectedPage.id
    );

    setPages(updatedPages);

    // Revenir à la page précédente si nécessaire
    const newTotalPages = Math.max(
      1,
      Math.ceil(updatedPages.length / PAGE_SIZE)
    );

    if (currentPage > newTotalPages) {
      setCurrentPage(newTotalPages);
    }

    setSelectedPage(null);
    setIsDeleteDialogOpen(false);
  };

  // FERMER LA CONFIRMATION
  const handleCloseDeleteDialog = () => {
    setSelectedPage(null);
    setIsDeleteDialogOpen(false);
  };

  // COLONNES D'ACTIONS RÉUTILISABLES
  const actionColumns = createTableActionColumns<FixedPage>({
    onDelete: handleDeletePage,
    onEdit: handleEditPage,
  });

  // COLONNES DU TABLEAU
  const columns: DataTableColumn<FixedPage>[] = [
    {
      key: "page",
      header: "Page",
      className: "min-w-[260px]",
      render: (page) => (
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
            <FileText size={20} />
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <span className="break-words font-bold text-[#202A44]">
              {page.title}
            </span>

            <span className="break-all text-sm text-[#667085]">
              {page.slug}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "locations",
      header: "Emplacement",
      className: "min-w-[280px]",
      render: (page) => (
        <span className="whitespace-normal break-words leading-6">
          {page.locations.join(", ")}
        </span>
      ),
    },
    {
      key: "status",
      header: "État",
      className: "min-w-[150px]",
      render: (page) => (
        <StatusBadge
          status={page.status}
          label={
            page.status === "published"
              ? "Publiée"
              : "Brouillon"
          }
        />
      ),
    },
    {
      key: "modifiedAt",
      header: "Modifiée",
      showSortIcon: true,
      className: "min-w-[160px] whitespace-nowrap",
      render: (page) => (
        <span className="whitespace-nowrap">
          {page.modifiedAt}
        </span>
      ),
    },

    // BOUTONS SUPPRIMER ET MODIFIER
    ...actionColumns,
  ];

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="w-full min-w-0">
        <PageHeader
          title="Pages fixes"
          description="Les pages institutionnelles du site, construites par blocs aux couleurs de BCD."
          actions={
            <AppButton
              variant="primary"
              label="Nouvelle page"
              icon={<Plus size={21} />}
              onClick={handleCreatePage}
              className="w-full whitespace-nowrap sm:w-auto"
            />
          }
        />
      </div>

      {/* RÉSULTATS */}
      {currentPages.length > 0 ? (
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* TABLEAU */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">

            {/* SCROLL HORIZONTAL */}
            <div className="w-full min-w-0 overflow-x-auto overscroll-x-contain">
              <DataTable<FixedPage>
                columns={columns}
                data={currentPages}
                getRowKey={(page) => page.id}
                emptyMessage="Aucune page disponible."
              />
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-[#E1E5EB] p-3 sm:p-4">
              <Pagination
                currentPage={currentPage}
                totalItems={pages.length}
                pageSize={PAGE_SIZE}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                className="w-full min-w-0 flex-col items-start sm:flex-row sm:items-center"
              />
            </div>

          </section>
        </div>
      ) : (
        <div className="w-full min-w-0 rounded-2xl border border-[#DDE2EA] bg-white p-8 text-center">
          <FileText
            size={30}
            className="mx-auto mb-3 text-[#303A75]"
          />
          <p className="font-semibold text-[#202A44]">
            Aucune page fixe disponible.
          </p>
        </div>
      )}

      {/* CONFIRMATION DE SUPPRESSION */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmer la suppression"
        description={
          <>
            Êtes-vous sûre de vouloir supprimer la page{" "}
            <strong>{selectedPage?.title}</strong> ?
            Cette action est irréversible.
          </>
        }
        confirmLabel="Confirmer la suppression"
        cancelLabel="Annuler"
        variant="danger"
      />

    </div>
  );
}
