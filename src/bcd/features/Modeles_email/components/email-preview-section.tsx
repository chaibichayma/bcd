
import { Eye } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { MessagePreviewCard } from "@/components/common/message-preview-card";

import type { EmailPreviewSectionProps } from "../types/email-preview.types";
import { InfoNote } from "../../../../components/common/info-note";

export function EmailPreviewSection({
  data,
  onButtonClick,
}: EmailPreviewSectionProps) {
  return (
    <WhiteCard className="w-full">
      <div className="space-y-5">
        <SummaryHeader
          title="Aperçu avec un exemple"
          icon={<Eye className="h-6 w-6 text-[#303A75]" />}
        />

        <MessagePreviewCard
          logoSrc={data.logoSrc}
          title={data.title}
          greeting={data.greeting}
          description={data.description}
          secondaryText={data.location}
          buttonLabel={data.buttonLabel}
          footerText={data.footerText}
          onButtonClick={onButtonClick}
        />

        <InfoNote
          variant="muted"
          className="text-base leading-relaxed text-[#667085]"
          message={
            <>
              Vous recevez cet email parce que vous participez au Forum
              Agroalimentaire Méditerranée.{" "}
              <span className="cursor-pointer underline">
                Gérer mes notifications.
              </span>
            </>
          }
        />
      </div>
    </WhiteCard>
  );
}
