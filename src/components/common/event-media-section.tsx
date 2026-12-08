import { LayoutGrid, Upload, X } from "lucide-react";

import type { EventMedia } from "../types/events.types";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ImageInfoAction } from "@/components/common/image-info-action";
import { StatusBadge } from "@/components/common/status-badge";

interface EventMediaSectionProps {
  media: EventMedia;
  onReplaceBanner?: () => void;
  onRemovePhoto?: () => void;
}

export function EventMediaSection({
  media,
  onReplaceBanner,
  onRemovePhoto,
}: EventMediaSectionProps) {
  return (
    <WhiteCard className="space-y-6">
      <SummaryHeader
        title="Bannière"
        icon={<LayoutGrid size={24} />}
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      <ImageInfoAction
        image={media.banner.image}
        imageAlt={media.banner.title}
        title={media.banner.title}
        description={media.banner.description}
        buttonLabel="Remplacer"
        buttonIcon={<Upload size={18} />}
        onButtonClick={onReplaceBanner}
      />

      {media.photo && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-[#202A44]">
              Photo au-dessus de la description
            </h3>

            <StatusBadge
              status="neutral"
              label="Facultatif"
            />
          </div>

          <ImageInfoAction
            image={media.photo.image}
            imageAlt={media.photo.title}
            title={media.photo.title}
            description={media.photo.description}
            buttonLabel="Retirer"
            buttonIcon={<X size={18} />}
            onButtonClick={onRemovePhoto}
          />
        </div>
      )}
    </WhiteCard>
  );
}