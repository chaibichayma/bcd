
import {
  orphanStructures,
  deletingStructures,
  vigilanceStructures,
} from "../data/structures.data";

export function useStructures() {
  const handleDesignateAdmin = (structureId: number) => {
    console.log("Désigner un administrateur :", structureId);
  };

  const handleRestore = (structureId: number) => {
    console.log("Rétablir la structure :", structureId);
  };

  const handleViewStructure = (structureId: number | string) => {
    console.log("Voir la fiche de la structure :", structureId);
  };

  const handleContactAll = () => {
    console.log("Écrire aux structures en vigilance");
  };

  return {
    orphanStructures,
    deletingStructures,
    vigilanceStructures,
    handleDesignateAdmin,
    handleRestore,
    handleViewStructure,
    handleContactAll,
  };
}
