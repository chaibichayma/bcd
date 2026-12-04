
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StructureComparisonItem {
  id: string | number;
  name: string;
  location: string;
  registeredAt: string;
  icon: ReactNode;
  administrators: string[];
  members: number;
  publications: string;
  verification: string;
}

interface StructureComparisonProps {
  left: StructureComparisonItem;
  right: StructureComparisonItem;
  retainedId?: string | number;
  className?: string;
  arrowDirection?: "left" | "right";
}

interface StructureCardProps {
  structure: StructureComparisonItem;
  isRetained: boolean;
}

function StructureCard({
  structure,
  isRetained,
}: StructureCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col rounded-2xl border bg-white p-5",
        isRetained
          ? "border-2 border-[#303A75]"
          : "border-[#DCE1EA]"
      )}
    >
      {/* Structure identity */}
      <div className="flex flex-col gap-1 border-b border-[#E1E5EB] pb-4">
        <div className="flex size-[52px] items-center justify-center rounded-xl bg-[#303A75] text-white">
          {structure.icon}
        </div>

        <p className="text-lg text-[#202A44]">
          <span className="font-bold">{structure.name}</span>
          {" "}
          <span className="font-normal">
            {structure.location} · inscrite le {structure.registeredAt}
          </span>
        </p>
      </div>

      {/* Information headers */}
      <div className="grid grid-cols-3 gap-2 border-b border-[#E1E5EB] py-4 text-base font-medium text-gray-500">
        <span>Administrateurs</span>
        <span className="text-center">Membres</span>
        <span className="text-right">Publications</span>
      </div>

      {/* Information values */}
      <div className="grid grid-cols-3 gap-2 border-b border-[#E1E5EB] py-4 text-lg font-semibold text-[#202A44]">
        <div className="flex flex-col gap-2">
          {structure.administrators.map((admin, index) => (
            <span key={`${admin}-${index}`}>{admin}</span>
          ))}
        </div>

        <span className="text-center">{structure.members}</span>

        <span className="text-right">
          {structure.publications}
        </span>
      </div>

      {/* Verification */}
      <div className="flex flex-col gap-3">
        <span className="border-b border-[#E1E5EB] py-3 text-base text-gray-500">
          Vérification
        </span>

        <span className="px-3 text-base text-[#202A44]">
          {structure.verification}
        </span>
      </div>

      {/* Retained status */}
      {isRetained && (
        <div className="mt-auto flex items-center gap-2 pt-8 font-semibold text-[#303A75]">
          <CircleCheck size={18} />
          <span>Fiche conservée</span>
        </div>
      )}
    </div>
  );
}

export function StructureComparison({
  left,
  right,
  retainedId,
  className,
  arrowDirection = "left",
}: StructureComparisonProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4",
        "max-lg:flex-col",
        className
      )}
    >
      <StructureCard
        structure={left}
        isRetained={retainedId === left.id}
      />

      <div className="flex shrink-0 items-center justify-center text-gray-500 max-lg:rotate-90">
        {arrowDirection === "left" ? (
          <ArrowLeft size={24} />
        ) : (
          <ArrowRight size={24} />
        )}
      </div>

      <StructureCard
        structure={right}
        isRetained={retainedId === right.id}
      />
    </div>
  );
}
