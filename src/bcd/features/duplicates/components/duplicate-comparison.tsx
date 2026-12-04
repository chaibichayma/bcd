
import { ArrowLeft } from "lucide-react";

import { StructureCard } from "@/components/common/structure-card";
import type { DuplicateCase } from "../types/duplicates.types";

interface DuplicateComparisonProps {
  duplicate: DuplicateCase;
  retainedId: number;
  onSelectRetained: (structureId: number) => void;
}

export function DuplicateComparison({
  duplicate,
  retainedId,
  onSelectRetained,
}: DuplicateComparisonProps) {
  return (
    <div className="flex w-full items-center gap-5 max-lg:flex-col max-lg:items-stretch">
      {/* Première fiche */}
      <StructureCard
        structure={duplicate.left}
        isRetained={retainedId === duplicate.left.id}
        selectable
        onSelect={() => onSelectRetained(duplicate.left.id)}
      />

      {/* Flèche centrale */}
      <div className="flex shrink-0 items-center justify-center text-gray-500 max-lg:rotate-90">
        <ArrowLeft size={24} />
      </div>

      {/* Deuxième fiche */}
      <StructureCard
        structure={duplicate.right}
        isRetained={retainedId === duplicate.right.id}
        selectable
        onSelect={() => onSelectRetained(duplicate.right.id)}
      />
    </div>
  );
}
