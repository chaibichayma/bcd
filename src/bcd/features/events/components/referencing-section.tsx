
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
    <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-start gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] xl:gap-6">

      {/* Colonne principale */}
      <div className="w-full min-w-0 space-y-5 sm:space-y-6">

        {/* Référencement SEO */}
        <div className="w-full min-w-0">
          <EventSeoSection
            seo={seo}
            slug={slug}
            onSeoChange={onSeoChange}
            onSlugChange={onSlugChange}
          />
        </div>

        {/* Partage et indexation */}
        <div className="w-full min-w-0">
          <SharingIndexingSection
            image={sharingImage}
            indexingEnabled={indexingEnabled}
            onChooseImage={onChooseImage}
            onIndexingChange={onIndexingChange}
          />
        </div>

        {/* Barre d'enregistrement */}
        <div className="w-full min-w-0">
          <EventSaveBar
            onCancel={onCancel}
            onSave={onSave}
          />
        </div>

      </div>

      {/* Colonne latérale */}
      <aside className="w-full min-w-0">
        <ChecklistCard
          title="Prêt à publier"
          items={publicationChecklist}
        />
      </aside>

    </div>
  );
}
