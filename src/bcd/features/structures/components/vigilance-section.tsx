
import { AlertTriangle, Send } from "lucide-react";

import { StructureList } from "@/components/common/structure-list";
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
  const structureItems = structures.map((structure) => {
    const Icon = structure.icon;

    return {
      id: structure.id,
      name: structure.name,
      description: structure.description,
      icon: <Icon size={23} />,
    };
  });

  return (
    <section className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
      <div className="flex items-start gap-3 px-7 pt-5">
        <AlertTriangle className="mt-1 size-6 shrink-0 text-[#303A75]" />

        <div>
          <h2 className="text-xl font-bold text-[#202A44]">
            En vigilance : un seul administrateur
          </h2>

          <p className="mt-1 text-base text-gray-500">
            Si cette personne part, la structure devient orpheline. Vous
            pouvez inviter la structure à désigner un second administrateur.
          </p>
        </div>
      </div>

      <div className="px-7 pt-4">
        <StructureList
          items={structureItems}
          buttonLabel="Voir la fiche"
          onView={(item) => onView(item.id)}
        />
      </div>

      <div className="border-t border-[#E1E5EB] bg-[#F9FAFC] px-7 py-4">
        <AppButton
  variant="secondary"
  label={`Écrire aux ${structures.length} structures`}
  icon={<Send size={18} />}
  onClick={onContactAll}
  className="min-w-0 h-14 px-5 text-base"
/>
      </div>
    </section>
  );
}
