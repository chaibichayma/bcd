
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Plus, GripVertical } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";
import {
  HistorySection,
  type HistoryItem,
} from "@/components/common/history-section";
import { StatusBadge } from "@/components/common/status-badge";
import { ToggleField } from "@/components/common/toggle-field";

import { carouselSlides } from "../data/carousel-page.data";
import type { CarouselSlide } from "../types/carousel.types";

export function CarouselPage() {
  const navigate = useNavigate();

  const [slides, setSlides] = useState<CarouselSlide[]>(carouselSlides);

  const activeCount = slides.filter((slide) => slide.active).length;

  // Activer ou désactiver une diapositive
  const handleToggle = (
    id: string | number,
    value: boolean
  ): void => {
    if (value && activeCount >= 5) return;

    setSlides((previous) =>
      previous.map((slide) =>
        slide.id === id
          ? { ...slide, active: value }
          : slide
      )
    );
  };

  // Ajouter une diapositive
  const handleAddSlide = (): void => {
    navigate("/bcd/carousel/new");
  };

  return (
    <div className="w-full space-y-6">

      {/* En-tête */}
      <SummaryHeader
        title="Carrousel de l’accueil"
        description="De 3 à 5 diapositives actives, dans l’ordre ci-dessous. C’est la première chose qu’un visiteur voit."
        actions={
          <>
            <AppButton
              variant="outline-blue"
              label="Voir l’accueil"
              icon={<Eye size={20} />}
              onClick={() => navigate("/")}
              className="h-[60px] px-6 text-lg"
            />

            <AppButton
  variant="primary"
  label="Ajouter une diapositive"
  icon={<Plus size={20} />}
  onClick={handleAddSlide}
  className="h-[60px] px-6 text-lg"
/>
          </>
        }
      />

      {/* Information */}
      <InfoNote
        variant="muted"
        message={`${activeCount} diapositives actives sur 5 possibles. En dessous de 3, le carrousel laisse place à une image fixe. Glissez une ligne pour changer l’ordre, ou utilisez les flèches.`}
      />

      {/* Liste des diapositives */}
      <HistorySection
        history={slides}
        showHeader={false}
        renderItem={(item: HistoryItem, index: number) => {
          const slide = item as CarouselSlide;

          return (
            <div className="flex items-center gap-4">

              {/* Numéro et poignée */}
              <div className="flex shrink-0 items-center gap-3">
                <GripVertical
                  size={19}
                  className="cursor-grab text-[#667085]"
                />

                <span className="flex size-9 items-center justify-center rounded-full bg-[#E9EDF5] text-base font-bold text-[#303A75]">
                  {index + 1}
                </span>
              </div>

              {/* Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="h-[68px] w-[165px] shrink-0 rounded-xl object-cover"
              />

              {/* Informations */}
              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold text-[#202A44]">
                  {slide.title}
                </p>

                <p className="text-base text-[#667085]">
                  {slide.description}
                </p>
              </div>

              {/* Statut */}
              <div className="shrink-0">
                <StatusBadge
                  status={slide.active ? "active" : "neutral"}
                  label={slide.active ? "Active" : "Inactive"}
                />
              </div>

              {/* Activation */}
              <div className="shrink-0">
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
          );
        }}
      />
    </div>
  );
}
