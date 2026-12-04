
import { useState } from "react";
import { structureDuplicates } from "../data/duplicates.data";
import type { DuplicateTab } from "../types/duplicates.types";

export function useDuplicates() {
  const [activeTab, setActiveTab] =
    useState<DuplicateTab>("structures");

  const [retainedIds, setRetainedIds] = useState<
    Record<number, number>
  >(
    Object.fromEntries(
      structureDuplicates.map((item) => [item.id, item.retainedId])
    )
  );

  const handleTabChange = (value: string) => {
    setActiveTab(value as DuplicateTab);
  };

  const handleSelectRetained = (
    caseId: number,
    structureId: number
  ) => {
    setRetainedIds((previous) => ({
      ...previous,
      [caseId]: structureId,
    }));
  };

  const handleNotDuplicate = (caseId: number) => {
    console.log("Ce ne sont pas des doublons :", caseId);
  };

  const handleMerge = (caseId: number) => {
    console.log("Fusionner le doublon :", {
      caseId,
      retainedId: retainedIds[caseId],
    });
  };

  return {
    activeTab,
    handleTabChange,
    structureDuplicates,
    retainedIds,
    handleSelectRetained,
    handleNotDuplicate,
    handleMerge,
  };
}
