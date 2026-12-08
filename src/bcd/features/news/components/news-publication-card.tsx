
import { CalendarDays } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ProfileField } from "@/components/common/profile-field";
import { StatusBadge } from "@/components/common/status-badge";

interface NewsPublicationCardProps {
  status: "draft" | "published" | "warning";
  type: string;
  englishStatus: "draft" | "warning" | "published";
  englishStatusLabel?: string;
  featuredIn: string;
  className?: string;
}

export function NewsPublicationCard({
  status,
  type,
  englishStatus,
  englishStatusLabel = "À rédiger",
  featuredIn,
  className,
}: NewsPublicationCardProps) {
  return (
    <WhiteCard className={className}>
      <div className="space-y-5">
        {/* Header */}
        <SummaryHeader
          title="Publication"
          icon={<CalendarDays size={24} />}
        />

        {/* Publication information */}
        <div className="pt-2">
          <ProfileField
            label="État"
            value=""
            visibility="public"
            showVisibility={false}
          >
            <StatusBadge status={status} />
          </ProfileField>

          <ProfileField
            label="Type"
            value={type}
            visibility="public"
            showVisibility={false}
          />

          <ProfileField
            label="Version anglaise"
            value=""
            visibility="public"
            showVisibility={false}
          >
            <StatusBadge
              status={englishStatus}
              label={englishStatusLabel}
            />
          </ProfileField>

          <ProfileField
            label="Mise en avant"
            value={featuredIn}
            visibility="public"
            showVisibility={false}
            className="items-start"
          />
        </div>
      </div>
    </WhiteCard>
  );
}
