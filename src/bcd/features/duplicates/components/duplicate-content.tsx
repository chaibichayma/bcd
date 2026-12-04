
import { UsersRound } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { InfoChecklist } from "@/components/common/info-checklist";

import { DuplicateComparison } from "./duplicate-comparison";
import type { DuplicateCase } from "../types/duplicates.types";

interface DuplicateContentProps {
  duplicate: DuplicateCase;
  retainedId: number;
  onSelectRetained: (structureId: number) => void;
}

export function DuplicateContent({
  duplicate,
  retainedId,
  onSelectRetained,
}: DuplicateContentProps) {
  const checklistItems = duplicate.checklist.map((label, index) => ({
    id: index + 1,
    label,
  }));

  return (
    <div className="flex flex-col gap-6">
      <SummaryHeader
        icon={<UsersRound size={23} />}
        title={duplicate.title}
        description={duplicate.description}
      />

      <DuplicateComparison
        duplicate={duplicate}
        retainedId={retainedId}
        onSelectRetained={onSelectRetained}
      />

      <InfoChecklist
        title="Ce qui est regroupé sur la fiche conservée"
        items={checklistItems}
      />
    </div>
  );
}
