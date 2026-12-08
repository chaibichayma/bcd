
import { Info } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { StatusBadge } from "@/components/common/status-badge";
import { ProfileField } from "@/components/common/profile-field";

export interface MessageContextData {
  exchangeStart: string;
  messageCount: number;
  firstParticipant: string;
  firstParticipantStatus: "active" | "suspended" | "verified" | "unverified";
  firstParticipantStatusLabel?: string;
  secondParticipant: string;
  secondParticipantStatus: "active" | "suspended" | "verified" | "unverified";
  secondParticipantStatusLabel?: string;
  context: string;
}

interface MessageContextCardProps {
  data: MessageContextData;
  className?: string;
}

export function MessageContextCard({
  data,
  className,
}: MessageContextCardProps) {
  return (
    <WhiteCard className={className}>
      <SummaryHeader
        title="Contexte"
        icon={<Info size={23} />}
        className="mb-6"
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      <div>
        <ProfileField
          label="Début de l’échange"
          value={data.exchangeStart}
          visibility="private"
          showVisibility={false}
        />

        <ProfileField
          label="Messages"
          value={String(data.messageCount)}
          visibility="private"
          showVisibility={false}
        />

        <ProfileField
          label={data.firstParticipant}
          value=""
          visibility="private"
          showVisibility={false}
        >
          <StatusBadge
            status={data.firstParticipantStatus}
            label={data.firstParticipantStatusLabel}
          />
        </ProfileField>

        <ProfileField
          label={data.secondParticipant}
          value=""
          visibility="private"
          showVisibility={false}
        >
          <StatusBadge
            status={data.secondParticipantStatus}
            label={data.secondParticipantStatusLabel}
          />
        </ProfileField>

        <ProfileField
          label="Contexte"
          value={data.context}
          visibility="private"
          showVisibility={false}
          className="[&>div:nth-child(2)]:whitespace-pre-line"
        />
      </div>
    </WhiteCard>
  );
}
