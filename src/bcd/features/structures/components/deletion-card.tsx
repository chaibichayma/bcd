
import { RefreshCw, Hourglass, X } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import type { DeletingStructure } from "../types/structures.types";

interface DeletionCardProps {
  structures: DeletingStructure[];
  onRestore: (structureId: number) => void;
}

export function DeletionCard({
  structures,
  onRestore,
}: DeletionCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
      <div className="flex items-center gap-3 px-7 pt-5">
        <X className="size-6 shrink-0 text-[#303A75]" />

        <h2 className="text-xl font-bold text-[#202A44]">
          En cours de suppression
        </h2>
      </div>

      <p className="px-7 pt-2 text-base text-gray-500">
        Après 30 jours, la suppression est définitive : membres détachés,
        publications retirées, messagerie fermée.
      </p>

      {structures.length > 0 ? (
        <div className="divide-y divide-[#E1E5EB] px-7">
          {structures.map((structure) => (
            <div
              key={structure.id}
              className="flex flex-col justify-between gap-4 py-6 lg:flex-row lg:items-center"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#34415F] text-white">
                  <span className="text-xl">⬡</span>
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-[#202A44]">
                    {structure.name}
                  </p>

                  <p className="text-base text-gray-500">
                    {structure.description}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span className="flex items-center gap-2 rounded-full bg-[#FFF7E2] px-4 py-3 text-sm font-bold text-[#8B6A16]">
                  <Hourglass size={16} />
                  {structure.deadline}
                </span>

                <AppButton
  variant="tertiary"
  label="Rétablir"
  icon={<RefreshCw size={18} />}
  onClick={() => onRestore(structure.id)}
  className="font-bold text-[#202A44]"
/>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="px-7 py-8 text-center text-gray-500">
          Aucune structure en cours de suppression.
        </p>
      )}
    </section>
  );
}
