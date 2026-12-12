
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";

import { Breadcrumb } from "@/components/common/breadcrumb";
import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { AppButton } from "@/components/common/app-button";

import type { FixedPage } from "../types/pages.types";
import { MultiSelectField } from "../../../../components/common/multi-select-field";


const availableLocations = [
  { label: "Menu principal", value: "Menu principal" },
  { label: "Barre supérieure", value: "Barre supérieure" },
  { label: "Pied de page", value: "Pied de page" },
  { label: "Bandeau cookies", value: "Bandeau cookies" },
  { label: "Inscription", value: "Inscription" },
];

export default function NewFixedPagePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { mode, page } = (location.state ?? {}) as {
    mode?: "create" | "edit";
    page?: FixedPage;
  };

  const isEditMode = mode === "edit" && !!page;

  const [title, setTitle] = useState(page?.title ?? "");
  const [slug, setSlug] = useState(page?.slug ?? "");

  const [locations, setLocations] = useState<string[]>(
    page?.locations ?? []
  );

  const [status, setStatus] = useState<"published" | "draft">(
    page?.status ?? "draft"
  );

  const [isSaving, setIsSaving] = useState(false);

  // OPTIONS DE STATUT
  const statusOptions = [
    { label: "Brouillon", value: "draft" },
    { label: "Publiée", value: "published" },
  ];

  // GÉRER LES EMPLACEMENTS
  const handleLocationChange = (value: string) => {
    setLocations((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  };

  // GÉNÉRER LE SLUG À PARTIR DU TITRE
  const handleTitleChange = (value: string) => {
    setTitle(value);

    const generatedSlug = value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    setSlug(generatedSlug ? `/${generatedSlug}` : "");
  };

  // ANNULER
  const handleCancel = () => {
    navigate("/bcd/pages");
  };

  // ENREGISTRER
  const handleSave = () => {
    if (!title.trim() || !slug.trim()) return;

    setIsSaving(true);

    const pageData: FixedPage = {
      id: isEditMode && page ? page.id : Date.now(),
      title,
      slug,
      locations,
      status,
      modifiedAt: new Date().toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    if (isEditMode) {
      console.log("Page modifiée :", pageData);
    } else {
      console.log("Nouvelle page :", pageData);
    }

    setIsSaving(false);
    navigate("/bcd/pages");
  };

  return (
    <div className="w-full min-w-0 space-y-6 p-3 pb-28 sm:p-4 md:p-6">

      {/* FIL D'ARIANE */}
      <Breadcrumb
        items={[
          { label: "Pages fixes", href: "/bcd/pages" },
          {
            label: isEditMode ? "Modifier une page" : "Nouvelle page",
          },
        ]}
      />

      {/* TITRE */}
      <SummaryHeader
        title={
          isEditMode
            ? "Modifier une page fixe"
            : "Nouvelle page fixe"
        }
        titleClassName="text-2xl sm:text-3xl"
      />

      {/* FORMULAIRE */}
      <WhiteCard className="space-y-7">

        <SummaryHeader
          title="Informations de la page"
          icon={<Pencil size={22} />}
        />

        {/* TITRE ET SLUG */}
<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
  <InputField
    label="Titre de la page"
    required
    value={title}
    onChange={(event) =>
      handleTitleChange(event.target.value)
    }
    placeholder="Exemple : À propos"
  />

  <InputField
    label="Slug / URL"
    required
    value={slug}
    onChange={(event) => setSlug(event.target.value)}
    placeholder="/a-propos"
  />
</div>

        {/* EMPLACEMENTS ET ÉTAT */}
<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
  <MultiSelectField
    label="Emplacements"
    value={locations}
    options={availableLocations}
    onChange={setLocations}
    placeholder="Sélectionner les emplacements"
  />

  <SelectField
    label="État de la page"
    value={status}
    options={statusOptions}
    onChange={(value) =>
      setStatus(value as "published" | "draft")
    }
    placeholder="Sélectionner un état"
  />
</div>
      </WhiteCard>

      {/* BOUTONS D'ACTION */}
      <div className="flex w-full flex-col-reverse justify-end gap-3 sm:flex-row">

        <AppButton
          variant="secondary"
          label="Annuler"
          onClick={handleCancel}
          className="w-full sm:w-auto"
        />

        <AppButton
          variant="primary"
          label={isEditMode ? "Enregistrer les modifications" : "Créer la page"}
          onClick={handleSave}
          disabled={isSaving}
          className="w-full sm:w-auto"
        />

      </div>

    </div>
  );
}
