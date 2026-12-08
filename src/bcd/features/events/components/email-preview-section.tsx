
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
    <WhiteCard className="w-full">
      <div className="space-y-5">
        <SummaryHeader
          title="Aperçu de l’email"
          icon={<Eye className="h-6 w-6 text-[#202A44]" />}
        />

        <MessagePreviewCard
          logoSrc={logoSrc}
          title={title}
          description={description}
          buttonLabel={buttonLabel}
          onButtonClick={onButtonClick}
        />
      </div>
    </WhiteCard>
  );
}
