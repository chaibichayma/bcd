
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
    <WhiteCard className="space-y-6">
      {/* En-tête */}
      <SummaryHeader
        title="Partage et indexation"
        icon={<Share2 size={23} />}
      />

      {/* Image de partage */}
      <ImageInfoAction
        image={image}
        imageAlt="Image de partage de l'événement"
        title="Image de partage"
        description="Reprend la bannière par défaut"
        buttonLabel="Choisir une autre image"
        buttonIcon={<Upload size={19} />}
        onButtonClick={onChooseImage}
      />

      {/* Indexation */}
      <ToggleField
        title="Indexer cette page"
        description="Les moteurs de recherche peuvent la référencer."
        value={indexingEnabled}
        onChange={onIndexingChange}
        className="rounded-xl border border-[#DCE1EA] bg-[#F8F9FC] p-5"
      />
    </WhiteCard>
  );
}
