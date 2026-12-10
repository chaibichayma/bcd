
import { PageHeader } from "@/components/common/page-header";

import { useStructures } from "./hooks/use-structures";
import { StructuresTable } from "./components/structures-table";
import { DeletionCard } from "./components/deletion-card";
import { VigilanceSection } from "./components/vigilance-section";

export default function StructuresPage() {
  const {
    orphanStructures,
    deletingStructures,
    vigilanceStructures,
    handleDesignateAdmin,
    handleRestore,
    handleViewStructure,
    handleContactAll,
  } = useStructures();

  return (
    <div className="flex w-full min-w-0 flex-col gap-5 sm:gap-6">

      {/* EN-TÊTE */}
      <div className="w-full min-w-0">
        <PageHeader
          title="Structures à surveiller"
          description="Structures sans administrateur, structures en cours de suppression et structures qui n’ont qu’un administrateur. Une structure sans administrateur est rattachée au compte de service BCD ; sa fiche reste en ligne."
        />
      </div>

      {/* CONTENU */}
      <div className="grid w-full min-w-0 grid-cols-1 items-start gap-5 sm:gap-6 lg:grid-cols-2">

        {/* STRUCTURES SANS ADMINISTRATEUR */}
        <section className="w-full min-w-0 lg:row-span-2">
          <StructuresTable
            structures={orphanStructures}
            onDesignateAdmin={handleDesignateAdmin}
          />
        </section>

        {/* STRUCTURES EN COURS DE SUPPRESSION */}
        <section className="w-full min-w-0">
          <DeletionCard
            structures={deletingStructures}
            onRestore={handleRestore}
          />
        </section>

        {/* STRUCTURES SOUS VIGILANCE */}
        <section className="w-full min-w-0">
          <VigilanceSection
            structures={vigilanceStructures}
            onView={handleViewStructure}
            onContactAll={handleContactAll}
          />
        </section>

      </div>
    </div>
  );
}
