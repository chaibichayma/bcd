
import { Building2, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { DetailsCard } from "@/components/common/details-card";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { AppButton } from "@/components/common/app-button";

export interface OrganizerItem {
  id: string | number;
  name: string;
  role: string;
  icon?: ReactNode;
}

interface OrganizersSectionProps {
  organizers: OrganizerItem[];
  onRemove: (id: string | number) => void;
  onAdd: () => void;
}

export function OrganizersSection({
  organizers,
  onRemove,
  onAdd,
}: OrganizersSectionProps) {
  const history: HistoryItem[] = organizers.map((organizer) => ({
    id: organizer.id,
    title: organizer.name,
    description: organizer.role,
    icon: organizer.icon ?? <Building2 size={21} />,
  }));

  return (
    <div className="w-full min-w-0 max-w-full">
      <DetailsCard
        title="Organisateurs"
        icon={<Building2 size={23} />}
        className="w-full min-w-0 max-w-full"
        headerClassName="!px-4 !pt-4 !pb-4 sm:!px-5 md:!px-7 md:!pt-6"
        contentClassName="!min-w-0 !px-4 !pb-5 sm:!px-5 md:!px-7"
        footer={
          <div className="w-full min-w-0 sm:w-auto">
            <AppButton
              variant="outline-blue"
              label="Ajouter une structure inscrite"
              icon={<Plus size={20} />}
              onClick={onAdd}
              className="h-12 max-w-full px-4 text-sm sm:h-14 sm:px-5 sm:text-base"
            />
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
