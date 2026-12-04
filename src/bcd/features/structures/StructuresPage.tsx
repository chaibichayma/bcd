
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
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Structures à surveiller"
        description="Structures sans administrateur, structures en cours de suppression et structures qui n’ont qu’un administrateur. Une structure sans administrateur est rattachée au compte de service BCD ; sa fiche reste en ligne."
      />

      <StructuresTable
        structures={orphanStructures}
        onDesignateAdmin={handleDesignateAdmin}
      />

      <DeletionCard
        structures={deletingStructures}
        onRestore={handleRestore}
      />

      <VigilanceSection
        structures={vigilanceStructures}
        onView={handleViewStructure}
        onContactAll={handleContactAll}
      />
    </div>
  );
}
