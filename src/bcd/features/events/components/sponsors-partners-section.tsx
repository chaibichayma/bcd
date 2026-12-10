
import { Award, Building2, Plus, Upload } from "lucide-react";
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
    <div className="w-full min-w-0 max-w-full">
      <DetailsCard
        title="Sponsors et partenaires"
        icon={<Award size={23} />}
        className="w-full min-w-0 max-w-full"
        headerClassName="!px-4 !pt-4 !pb-4 sm:!px-5 md:!px-7 md:!pt-6"
        contentClassName="!min-w-0 !px-4 !pb-5 sm:!px-5 md:!px-7"
        footer={
          <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="w-full min-w-0 sm:w-auto">
              <AppButton
                variant="outline-blue"
                label="Structure inscrite"
                icon={<Plus size={20} />}
                onClick={onAddRegistered}
                className="h-12 max-w-full px-4 text-sm sm:h-14 sm:text-base"
              />
            </div>

            <div className="w-full min-w-0 sm:w-auto">
              <AppButton
                variant="outline-blue"
                label="Entité externe avec logo"
                icon={<Upload size={20} />}
                onClick={onAddExternal}
                className="h-12 max-w-full px-4 text-sm sm:h-14 sm:text-base"
              />
            </div>
          </div>
        }
        footerClassName="!justify-start !px-4 !py-4 sm:!px-5 md:!px-7"
      >
        <div className="w-full min-w-0">
          <HistorySection
            history={history}
            showHeader={false}
            onRemoveItem={(item: HistoryItem) => onRemove(item.id)}
            className="!w-full !min-w-0 !rounded-none !border-0 !p-0 !shadow-none"
          />
        </div>
      </DetailsCard>
    </div>
  );
}
