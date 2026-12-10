
import { Share2, Upload } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { ImageInfoAction } from "@/components/common/image-info-action";
import { ToggleField } from "@/components/common/toggle-field";
import { SummaryHeader } from "@/components/common/summary-header";

interface SharingIndexingSectionProps {
  image: string;
  indexingEnabled: boolean;
  onChooseImage: () => void;
  onIndexingChange: (enabled: boolean) => void;
}

export function SharingIndexingSection({
  image,
  indexingEnabled,
  onChooseImage,
  onIndexingChange,
}: SharingIndexingSectionProps) {
  return (
    <div className="w-full min-w-0 max-w-full">
      <WhiteCard className="w-full min-w-0 max-w-full space-y-5 p-4 sm:space-y-6 sm:p-5 md:p-6">
        {/* En-tête */}
        <div className="w-full min-w-0">
          <SummaryHeader
            title="Partage et indexation"
            icon={<Share2 size={23} />}
          />
        </div>

        {/* Image de partage */}
        <div className="w-full min-w-0">
          <ImageInfoAction
            image={image}
            imageAlt="Image de partage de l'événement"
            title="Image de partage"
            description="Reprend la bannière par défaut"
            buttonLabel="Choisir une autre image"
            buttonIcon={<Upload size={19} />}
            onButtonClick={onChooseImage}
          />
        </div>

        {/* Indexation */}
        <div className="w-full min-w-0">
          <ToggleField
            title="Indexer cette page"
            description="Les moteurs de recherche peuvent la référencer."
            value={indexingEnabled}
            onChange={onIndexingChange}
            className="w-full min-w-0 rounded-xl border border-[#DCE1EA] bg-[#F8F9FC] p-3 sm:p-4 md:p-5"
          />
        </div>
      </WhiteCard>
    </div>
  );
}
