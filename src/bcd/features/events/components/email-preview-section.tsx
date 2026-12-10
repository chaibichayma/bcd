
import { Eye } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { MessagePreviewCard } from "@/components/common/message-preview-card";

interface EmailPreviewSectionProps {
  logoSrc: string;
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick?: () => void;
}

export function EmailPreviewSection({
  logoSrc,
  title,
  description,
  buttonLabel,
  onButtonClick,
}: EmailPreviewSectionProps) {
  return (
    <div className="w-full min-w-0 max-w-full">
      <WhiteCard className="w-full min-w-0 max-w-full p-4 sm:p-5 md:p-7">
        <div className="flex w-full min-w-0 max-w-full flex-col gap-4 sm:gap-5">

          {/* Titre */}
          <div className="w-full min-w-0">
            <SummaryHeader
              title="Aperçu de l’email"
              icon={<Eye className="h-6 w-6 shrink-0 text-[#202A44]" />}
            />
          </div>

          {/* Aperçu de l'email */}
          <div className="w-full min-w-0 max-w-full">
            <MessagePreviewCard
              logoSrc={logoSrc}
              title={title}
              description={description}
              buttonLabel={buttonLabel}
              onButtonClick={onButtonClick}
            />
          </div>
        </div>
      </WhiteCard>
    </div>
  );
}
