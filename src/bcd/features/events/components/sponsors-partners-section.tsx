
import { Award, Building2, Landmark, Plus, Upload } from "lucide-react";
import type { ReactNode } from "react";

import { DetailsCard } from "@/components/common/details-card";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { AppButton } from "@/components/common/app-button";

export interface SponsorPartnerItem {
  id: string | number;
  name: string;
  role: string;
  icon?: ReactNode;
}

interface SponsorsPartnersSectionProps {
  sponsorsPartners: SponsorPartnerItem[];
  onRemove: (id: string | number) => void;
  onAddRegistered: () => void;
  onAddExternal: () => void;
}

export function SponsorsPartnersSection({
  sponsorsPartners,
  onRemove,
  onAddRegistered,
  onAddExternal,
}: SponsorsPartnersSectionProps) {
  const history: HistoryItem[] = sponsorsPartners.map((item) => ({
    id: item.id,
    title: item.name,
    description: item.role,
    icon: item.icon ?? <Building2 size={21} />,
  }));

  return (
    <DetailsCard
      title="Sponsors et partenaires"
      icon={<Award size={23} />}
      contentClassName="!pb-5"
      footer={
        <>
          <AppButton
            variant="outline-blue"
            label="Structure inscrite"
            icon={<Plus size={20} />}
            onClick={onAddRegistered}
          />

          <AppButton
            variant="outline-blue"
            label="Entité externe avec logo"
            icon={<Upload size={20} />}
            onClick={onAddExternal}
          />
        </>
      }
      footerClassName="justify-between"
    >
      <HistorySection
        history={history}
        showHeader={false}
        onRemoveItem={(item: HistoryItem) => onRemove(item.id)}
        className="!rounded-none !border-0 !p-0 !shadow-none"
      />
    </DetailsCard>
  );
}
