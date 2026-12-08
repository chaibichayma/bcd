
import { useState, type ChangeEvent } from "react";
import { Globe, ChevronUp, ChevronDown } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";
import { InternalNote } from "@/components/common/internal-note";
import { ToggleField } from "@/components/common/toggle-field";

interface NewsSeoFormProps {
  seoTitle: string;
  onSeoTitleChange: (value: string) => void;

  slug: string;
  onSlugChange: (value: string) => void;

  description: string;
  onDescriptionChange: (value: string) => void;

  indexed: boolean;
  onIndexedChange: (value: boolean) => void;

  className?: string;
}

export function NewsSeoForm({
  seoTitle,
  onSeoTitleChange,
  slug,
  onSlugChange,
  description,
  onDescriptionChange,
  indexed,
  onIndexedChange,
  className,
}: NewsSeoFormProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <WhiteCard className={className}>
      <div className="space-y-6">
        {/* Header */}
        <SummaryHeader
          title="Référencement"
          icon={<Globe size={23} />}
          actions={
            <div className="flex items-center gap-3">
              <span className="text-lg text-[#667085]">
                Titre, adresse, description, image de partage
              </span>

              <button
                type="button"
                onClick={() => setIsExpanded((previous) => !previous)}
                aria-label={
                  isExpanded
                    ? "Réduire le référencement"
                    : "Développer le référencement"
                }
                className="rounded-md p-1 text-[#667085] transition-colors hover:bg-[#F2F4F7]"
              >
                {isExpanded ? (
                  <ChevronUp size={22} />
                ) : (
                  <ChevronDown size={22} />
                )}
              </button>
            </div>
          }
        />

        {/* Form content */}
        {isExpanded && (
          <div className="space-y-6">
            {/* SEO title */}
            <div className="space-y-1">
              <InputField
                label="Titre pour les moteurs"
                value={seoTitle}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  onSeoTitleChange(e.target.value)
                }
                placeholder="Saisir le titre SEO"
                maxLength={60}
              />

              <p className="text-base text-[#667085]">
                {seoTitle.length} caractères sur 60
              </p>
            </div>

            {/* URL / Slug */}
            <div className="space-y-1">
              <InputField
                label="Adresse de la page"
                value={slug}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  onSlugChange(e.target.value)
                }
                placeholder="/actualites/mon-article"
              />

              <p className="text-base text-[#667085]">
                Si l'adresse change, une redirection est créée automatiquement.
              </p>
            </div>

            {/* SEO Description */}
            <div className="space-y-1">
              <InternalNote
                label="Description"
                value={description}
                onChange={onDescriptionChange}
                placeholder="Saisir la description pour les moteurs de recherche..."
                rows={4}
              />

              <p className="text-base text-[#667085]">
                {description.length} caractères sur 160
              </p>
            </div>

            {/* Indexing */}
            <ToggleField
              title="Indexer cette page"
              description="Les moteurs de recherche peuvent la référencer."
              value={indexed}
              onChange={onIndexedChange}
            />
          </div>
        )}
      </div>
    </WhiteCard>
  );
}
