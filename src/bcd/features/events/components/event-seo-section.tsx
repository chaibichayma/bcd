
import { useState } from "react";
import { Globe } from "lucide-react";
import type { ChangeEvent } from "react";

import { InfoNote } from "@/components/common/info-note";
import { WhiteCard } from "@/components/common/white-card";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { InputField } from "@/components/common/input-field";
import { InternalNote } from "@/components/common/internal-note";
import { SearchEnginePreview } from "@/components/common/search-engine-preview";
import { SummaryHeader } from "@/components/common/summary-header";

import type {
  SeoLanguage,
  EventSeoSectionProps,
} from "../types/event-seo.types";

import { SEO_LIMITS } from "../types/event-seo.types";

export function EventSeoSection({
  seo,
  slug,
  onSeoChange,
  onSlugChange,
  breadcrumb = "bcd.exemple › matchmaking-events",
}: EventSeoSectionProps) {
  const [language, setLanguage] = useState<SeoLanguage>("fr");

  const currentSeo = seo[language];

  // Modification du titre SEO
  const handleTitleChange = (value: string) => {
    onSeoChange(
      language,
      "title",
      value.slice(0, SEO_LIMITS.title)
    );
  };

  // Modification de la description SEO
  const handleDescriptionChange = (value: string) => {
    onSeoChange(
      language,
      "description",
      value.slice(0, SEO_LIMITS.description)
    );
  };

  // Modification de l'adresse URL
  const handleSlugChange = (value: string) => {
    onSlugChange(
      value
        .replace(/^\/+/, "")
        .replace(/\s+/g, "-")
        .toLowerCase()
    );
  };

  return (
    <WhiteCard className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SummaryHeader
          title="Référencement"
          icon={<Globe size={23} />}
        />

        <LanguageSwitcher
          value={language}
          onChange={setLanguage}
        />
      </div>

      {/* Titre SEO */}
      <InputField
        label="Titre affiché par les moteurs"
        name={`seo-title-${language}`}
        value={currentSeo.title}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleTitleChange(e.target.value)
        }
        maxLength={SEO_LIMITS.title}
        placeholder="Saisir le titre SEO..."
        description={`${currentSeo.title.length} caractères sur ${SEO_LIMITS.title}`}
      />

      {/* Adresse URL */}
      <InputField
        label="Adresse de la page"
        name="seo-slug"
        value={`/${slug}`}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleSlugChange(e.target.value)
        }
        placeholder="/mon-evenement"
        description="Modifier l’adresse d’un événement publié crée une redirection automatique."
      />

      {/* Description SEO */}
      <div className="space-y-2">
        <InternalNote
          label="Description"
          value={currentSeo.description}
          onChange={handleDescriptionChange}
          placeholder="Saisir une description pour les moteurs de recherche..."
          rows={4}
        />

        <InfoNote
          message={`${currentSeo.description.length} caractères sur ${SEO_LIMITS.description}`}
          variant="muted"
        />
      </div>

      {/* Aperçu moteur de recherche */}
      <SearchEnginePreview
        breadcrumb={`${breadcrumb} › ${slug || "adresse-evenement"}...`}
        title={currentSeo.title}
        description={currentSeo.description}
      />
    </WhiteCard>
  );
}
