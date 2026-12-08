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
    icon: organizer.icon ?? (
      <Building2 size={21} />
    ),
  }));

  return (
    <DetailsCard
      title="Organisateurs"
      icon={<Building2 size={23} />}
      contentClassName="!pb-5"
      footer={
        <AppButton
          variant="outline-blue"
          label="Ajouter une structure inscrite"
          icon={<Plus size={20} />}
          onClick={onAdd}
        />
      }
      footerClassName="justify-start"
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