
import { AlertTriangle, Send } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import {
  StructureList,
} from "@/components/common/structure-list";

import type { StructureItem } from "@/components/common/structure-list";
import { AppButton } from "@/components/common/app-button";

import type { VigilanceStructure } from "../types/structures.types";

interface VigilanceSectionProps {
  structures: VigilanceStructure[];
  onView: (structureId: number | string) => void;
  onContactAll: () => void;
}

export function VigilanceSection({
  structures,
  onView,
  onContactAll,
}: VigilanceSectionProps) {
  const structureItems: StructureItem[] = structures.map((structure) => {
    const Icon = structure.icon;

    return {
      id: structure.id,
      name: structure.name,
      description: structure.description,
      icon: <Icon size={23} />,
    };
  });

  return (
    <DetailsCard
      headerClassName="px-7 pt-6"
      contentClassName="!px-7 !pb-5 !pt-4"
      footer={
        <AppButton
          variant="secondary"
          label={`Écrire aux ${structures.length} structures`}
          icon={<Send size={18} />}
          onClick={onContactAll}
          className="h-14 min-w-0 px-5 text-base"
        />
      }
      footerClassName="!justify-start !bg-[#F9FAFC] !px-7 !py-5"
    >
      <div className="mb-4">
        <SummaryHeader
          title="En vigilance : un seul administrateur"
          description="Si cette personne part, la structure devient orpheline. Vous pouvez inviter la structure à désigner un second administrateur."
          icon={<AlertTriangle size={26} />}
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      </div>

      <StructureList
        items={structureItems}
        buttonLabel="Voir la fiche"
        onView={(item: StructureItem) => onView(item.id)}
      />
    </DetailsCard>
  );
}
