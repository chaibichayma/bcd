
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Plus, GripVertical } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

import {
  HistorySection,
  type HistoryItem,
} from "@/components/common/history-section";

import { StatusBadge } from "@/components/common/status-badge";
import { ToggleField } from "@/components/common/toggle-field";

import { createTableActionColumns } from "@/components/common/table-action-columns";

import { carouselSlides } from "../data/carousel-page.data";
import type { CarouselSlide } from "../types/carousel.types";

export function CarouselPage() {
  const navigate = useNavigate();

  const [slides, setSlides] = useState<CarouselSlide[]>(carouselSlides);

  const [selectedSlide, setSelectedSlide] =
    useState<CarouselSlide | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
    useState(false);

  const activeCount = slides.filter((slide) => slide.active).length;

  // ACTIVER OU DÉSACTIVER UNE DIAPOSITIVE
  const handleToggle = (
    id: string | number,
    value: boolean
  ): void => {
    const currentSlide = slides.find((slide) => slide.id === id);

    if (!currentSlide) return;

    if (value && !currentSlide.active && activeCount >= 5) return;

    setSlides((previous) =>
      previous.map((slide) =>
        slide.id === id ? { ...slide, active: value } : slide
      )
    );
  };

  // AJOUTER UNE DIAPOSITIVE
  // AJOUTER UNE DIAPOSITIVE
const handleAddSlide = (): void => {
  navigate("/bcd/carousel/new", {
    state: { mode: "create" },
  });
};

// MODIFIER UNE DIAPOSITIVE
const handleEditSlide = (slide: CarouselSlide): void => {
  navigate("/bcd/carousel/new", {
    state: {
      mode: "edit",
      slide,
    },
  });
};

  // OUVRIR LA CONFIRMATION DE SUPPRESSION
  const handleDeleteSlide = (slide: CarouselSlide): void => {
    setSelectedSlide(slide);
    setIsDeleteDialogOpen(true);
  };

  // CONFIRMER LA SUPPRESSION
  const handleConfirmDelete = (): void => {
    if (!selectedSlide) return;

    setSlides((previous) =>
      previous.filter((slide) => slide.id !== selectedSlide.id)
    );

    setSelectedSlide(null);
    setIsDeleteDialogOpen(false);
  };

  // FERMER LA CONFIRMATION
  const handleCloseDeleteDialog = (): void => {
    setSelectedSlide(null);
    setIsDeleteDialogOpen(false);
  };

  // COLONNES D'ACTIONS RÉUTILISABLES
  const actionColumns = createTableActionColumns<CarouselSlide>({
    onDelete: handleDeleteSlide,
    onEdit: handleEditSlide,
  });

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

        <div className="w-full min-w-0 flex-1">
          <PageHeader
            title="Carrousel de l’accueil"
            description="De 3 à 5 diapositives actives, dans l’ordre ci-dessous. C’est la première chose qu’un visiteur voit."
          />
        </div>

        {/* ACTIONS PRINCIPALES */}
        <div className="flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">

          <AppButton
            variant="outline-blue"
            label="Voir l’accueil"
            icon={<Eye size={20} />}
            onClick={() => navigate("/")}
            className="h-10 w-full px-4 text-sm sm:h-12 sm:w-auto sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
          />

          <AppButton
            variant="primary"
            label="Ajouter une diapositive"
            icon={<Plus size={20} />}
            onClick={handleAddSlide}
            className="h-10 w-full px-4 text-sm sm:h-12 sm:w-auto sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
          />

        </div>
      </div>

      {/* INFORMATION */}
      <div className="w-full min-w-0">
        <InfoNote
          variant="muted"
          message={`${activeCount} diapositives actives sur 5 possibles. En dessous de 3, le carrousel laisse place à une image fixe. Glissez une ligne pour changer l’ordre, ou utilisez les flèches.`}
        />
      </div>

      {/* LISTE DES DIAPOSITIVES */}
      <div className="w-full min-w-0">
        <HistorySection
          history={slides}
          showHeader={false}
          renderItem={(item: HistoryItem, index: number) => {
            const slide = item as CarouselSlide;

            return (
              <div className="flex w-full min-w-0 flex-col gap-3">

                {/* INFORMATIONS DE LA DIAPOSITIVE */}
                <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">

                  {/* NUMÉRO ET POIGNÉE */}
                  <div className="flex shrink-0 items-center gap-3">
                    <GripVertical
                      size={19}
                      className="cursor-grab text-[#667085]"
                    />

                    <span className="flex size-9 items-center justify-center rounded-full bg-[#E9EDF5] text-base font-bold text-[#303A75]">
                      {index + 1}
                    </span>
                  </div>

                  {/* IMAGE ET INFORMATIONS */}
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-16 w-24 shrink-0 rounded-xl object-cover sm:h-[68px] sm:w-[165px]"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="break-words text-base font-bold text-[#202A44] sm:text-lg">
                        {slide.title}
                      </p>

                      <p className="break-words text-sm text-[#667085] sm:text-base">
                        {slide.description}
                      </p>
                    </div>
                  </div>

                  {/* STATUT ET ACTIVATION */}
                  <div className="flex w-full shrink-0 items-center justify-between gap-4 border-t border-[#E1E5EB] pt-3 sm:w-auto sm:justify-end sm:border-0 sm:pt-0">
                    <StatusBadge
                      status={slide.active ? "active" : "neutral"}
                      label={slide.active ? "Active" : "Inactive"}
                    />

                    <ToggleField
                      title=""
                      value={slide.active}
                      variant="minimal"
                      onChange={(value: boolean) =>
                        handleToggle(slide.id, value)
                      }
                    />
                  </div>
                </div>

                {/* ACTIONS RÉUTILISABLES */}
                <div className="flex justify-end gap-3 border-t border-gray-100 pt-3">
                  {actionColumns.map((column) => (
                    <div key={column.key}>
                      {column.render(slide)}
                    </div>
                  ))}
                </div>

              </div>
            );
          }}
        />
      </div>

      {/* CONFIRMATION DE SUPPRESSION */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmer la suppression"
        description={
          <>
            Êtes-vous sûre de vouloir supprimer la diapositive{" "}
            <strong>{selectedSlide?.title}</strong> ?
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
