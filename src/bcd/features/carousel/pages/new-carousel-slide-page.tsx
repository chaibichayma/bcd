
import { useRef, useState } from "react";
import { Eye, Pencil, Upload } from "lucide-react";
import type { ChangeEvent } from "react";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { InputField } from "@/components/common/input-field";
import { ImageInfoAction } from "@/components/common/image-info-action";
import { useNavigate, useLocation } from "react-router-dom";
import {
  initialCarouselSlideFormData,
  newCarouselSlidePageData,
} from "../data/new-carousel-slide.data";

import type {
  CarouselSlide,
  CarouselSlideFormData,
} from "../types/carousel.types";

import type { Language } from "@/components/common/language-switcher";
import { EventSaveBar } from "../../events/components/event-save-bar";

export function NewCarouselSlidePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { mode, slide } = (location.state ?? {}) as {
    mode?: "create" | "edit";
    slide?: CarouselSlide;
  };

  const isEditMode = mode === "edit" && !!slide;

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [language, setLanguage] = useState<Language>("fr");

  const [formData, setFormData] =
    useState<CarouselSlideFormData>(() =>
      isEditMode && slide
        ? {
            ...initialCarouselSlideFormData,
            ...slide,
          }
        : initialCarouselSlideFormData
    );

  const [isSaving, setIsSaving] = useState(false);

  const [imageName, setImageName] = useState(
    isEditMode ? "Image actuelle" : "Aucune image sélectionnée"
  );



  

  const updateField = (
    field: keyof CarouselSlideFormData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    const imageUrl = URL.createObjectURL(file);

    setFormData((previous) => ({
      ...previous,
      image: imageUrl,
    }));

    setImageName(file.name);
  };

  const handleCancel = () => {
    navigate("/bcd/carousel");
  };

  const handleSave = () => {
  setIsSaving(true);

  const slideData = {
    ...formData,
    language,
  };

  if (isEditMode) {
    console.log("Diapositive modifiée :", slideData);
  } else {
    console.log("Nouvelle diapositive :", slideData);
  }

  setIsSaving(false);
  navigate("/bcd/carousel");
};

  return (
    <div className="w-full space-y-6 pb-28">

      {/* Fil d'Ariane */}
      <Breadcrumb
        items={newCarouselSlidePageData.breadcrumbItems}
      />

      {/* Titre de la page */}
      <SummaryHeader
  title={isEditMode ? "Modifier la diapositive" : "Ajouter une diapositive"}
  titleClassName="text-3xl"
/>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">

        {/* Formulaire */}
        <div className="xl:col-span-3">
          <WhiteCard className="space-y-7">

            {/* En-tête du formulaire */}
            <SummaryHeader
              title="Contenu"
              icon={<Pencil size={23} />}
              actions={
                <LanguageSwitcher
                  value={language}
                  onChange={setLanguage}
                />
              }
            />

            {/* Titre */}
            {/* Titre */}
<div className="space-y-1">
  <InputField
    label="Titre"
    required
    value={formData.title}
    maxLength={70}
    onChange={(event: ChangeEvent<HTMLInputElement>) =>
      updateField("title", event.target.value)
    }
  />

  <p className="text-base text-[#667085]">
    {formData.title.length} caractères sur 70
  </p>
</div>

{/* Sous-titre */}
<InputField
  label="Sous-titre"
  value={formData.subtitle}
  onChange={(event: ChangeEvent<HTMLInputElement>) =>
    updateField("subtitle", event.target.value)
  }
/>

{/* Bouton et lien */}
<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
  <InputField
    label="Texte du bouton"
    value={formData.buttonLabel}
    onChange={(event: ChangeEvent<HTMLInputElement>) =>
      updateField("buttonLabel", event.target.value)
    }
  />

  <InputField
    label="Lien du bouton"
    value={formData.buttonLink}
    onChange={(event: ChangeEvent<HTMLInputElement>) =>
      updateField("buttonLink", event.target.value)
    }
  />
</div>

{/* Dates */}
<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
  <InputField
    label="Affichée du"
    type="date"
    value={formData.startDate}
    onChange={(event: ChangeEvent<HTMLInputElement>) =>
      updateField("startDate", event.target.value)
    }
  />

  <InputField
    label="Au"
    type="date"
    value={formData.endDate}
    onChange={(event: ChangeEvent<HTMLInputElement>) =>
      updateField("endDate", event.target.value)
    }
    description="Désactivée automatiquement ensuite."
  />
</div>

            {/* Visuel */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#202A44]">
                Visuel
              </h3>

              <ImageInfoAction
                image={formData.image}
                imageAlt="Visuel de la diapositive"
                title={imageName}
                description="Image principale du carrousel"
                buttonLabel="Remplacer"
                buttonIcon={<Upload size={19} />}
                onButtonClick={() =>
                  fileInputRef.current?.click()
                }
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>

          </WhiteCard>
        </div>

        {/* Aperçu ordinateur */}
        <div className="xl:col-span-2">
          <WhiteCard>
            <SummaryHeader
              title="Aperçu sur ordinateur"
              icon={<Eye size={23} />}
              className="mb-5"
            />

            <div className="relative h-[208px] overflow-hidden rounded-xl bg-[#26335F]">
              <img
                src={formData.image}
                alt="Aperçu de la diapositive"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#101B3D]/90 via-[#101B3D]/55 to-transparent" />

              <div className="relative z-10 flex h-full max-w-[85%] flex-col items-start justify-center p-6">
                <h3 className="line-clamp-3 text-2xl font-bold leading-tight text-white">
                  {formData.title || "Titre de la diapositive"}
                </h3>

                <p className="mt-3 line-clamp-2 text-lg text-white/90">
                  {formData.subtitle || "Sous-titre de la diapositive"}
                </p>

                {formData.buttonLabel && (
                  <button
                    type="button"
                    className="mt-4 rounded-lg bg-[#781C1C] px-5 py-2.5 text-base font-bold text-white"
                  >
                    {formData.buttonLabel}
                  </button>
                )}
              </div>
            </div>
          </WhiteCard>
        </div>

      </div>

      {/* Barre d'enregistrement */}
      <EventSaveBar
        onCancel={handleCancel}
        onSave={handleSave}
        isSaving={isSaving}
      />

    </div>
  );
}
