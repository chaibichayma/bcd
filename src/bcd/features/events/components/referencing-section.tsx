
import { EventSeoSection } from "./event-seo-section";
import type { EventSeoData } from "../types/event-seo.types";

import { SharingIndexingSection } from "./sharing-indexing-section";

import { ChecklistCard } from "@/components/common/checklist-card";
import type { ChecklistItem } from "@/components/common/checklist-card";

import { EventSaveBar } from "./event-save-bar";

interface ReferencingSectionProps {
  seo: EventSeoData;
  slug: string;

  sharingImage: string;
  indexingEnabled: boolean;

  publicationChecklist: ChecklistItem[];

  onSeoChange: (
    language: "fr" | "en",
    field: "title" | "description",
    value: string
  ) => void;

  onSlugChange: (value: string) => void;

  onChooseImage: () => void;
  onIndexingChange: (enabled: boolean) => void;

  onCancel: () => void;
  onSave: () => void;
}

export function ReferencingSection({
  seo,
  slug,
  sharingImage,
  indexingEnabled,
  publicationChecklist,
  onSeoChange,
  onSlugChange,
  onChooseImage,
  onIndexingChange,
  onCancel,
  onSave,
}: ReferencingSectionProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,2.2fr)_minmax(320px,0.8fr)]">

      {/* Colonne principale */}
      <div className="min-w-0 space-y-6">

        {/* Référencement SEO */}
        <EventSeoSection
          seo={seo}
          slug={slug}
          onSeoChange={onSeoChange}
          onSlugChange={onSlugChange}
        />

        {/* Partage et indexation */}
        <SharingIndexingSection
          image={sharingImage}
          indexingEnabled={indexingEnabled}
          onChooseImage={onChooseImage}
          onIndexingChange={onIndexingChange}
        />

        {/* Barre d'enregistrement */}
        <EventSaveBar
          onCancel={onCancel}
          onSave={onSave}
        />

      </div>

      {/* Colonne latérale */}
      <aside className="min-w-0">
        <ChecklistCard
          title="Prêt à publier"
          items={publicationChecklist}
        />
      </aside>

    </div>
  );
}
