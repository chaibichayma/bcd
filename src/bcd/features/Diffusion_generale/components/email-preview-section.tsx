
import { Eye } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { MessagePreviewCard } from "@/components/common/message-preview-card";

import type { EmailPreviewSectionProps } from "../types/email-preview.types";

export function EmailPreviewSection({
  data,
  onButtonClick,
}: EmailPreviewSectionProps) {
  return (
    <WhiteCard className="w-full">
      <div className="space-y-5">
        <SummaryHeader
          title="Aperçu de l’email"
          icon={<Eye className="h-6 w-6 text-[#303A75]" />}
        />

        <MessagePreviewCard
          logoSrc={data.logoSrc}
          title={data.title}
          description={data.description}
          buttonLabel={data.buttonLabel}
          onButtonClick={onButtonClick}
        />
      </div>
    </WhiteCard>
  );
}
