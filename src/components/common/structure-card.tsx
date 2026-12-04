
import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DuplicateProfile } from "@/bcd/features/duplicates/types/duplicates.types";

interface StructureCardProps {
  structure: DuplicateProfile;
  isRetained?: boolean;
  onSelect?: () => void;
  selectable?: boolean;
  className?: string;
}

export function StructureCard({
  structure,
  isRetained = false,
  onSelect,
  selectable = false,
  className,
}: StructureCardProps) {
  const Icon = structure.icon;

  return (
    <div
      onClick={selectable ? onSelect : undefined}
      onKeyDown={(event) => {
        if (
          selectable &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          onSelect?.();
        }
      }}
      role={selectable ? "button" : undefined}
      tabIndex={selectable ? 0 : undefined}
      aria-pressed={selectable ? isRetained : undefined}
      className={cn(
        "flex min-w-0 flex-col rounded-2xl bg-white",
        "transition-all duration-300 ease-in-out",
        isRetained
          ? "flex-[1.1] min-h-[430px] border-2 border-[#303A75] p-5"
          : "flex-[0.9] min-h-[390px] border border-[#DCE1EA] p-5",
        selectable && "cursor-pointer hover:border-[#303A75]",
        className
      )}
    >
      {/* Icon */}
      <div className="flex items-center">
        <div className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-[#303A75] text-white">
          <Icon size={27} />
        </div>
      </div>

      {/* Identity */}
      <p className="mt-1 border-b border-[#E1E5EB] pb-4 text-lg font-semibold text-[#202A44]">
        <span className="font-bold">{structure.name}</span>{" "}
        {structure.location} · inscrite le {structure.registeredAt}
      </p>

      {/* Headers */}
      <div className="grid grid-cols-3 gap-2 border-b border-[#E1E5EB] py-4 text-lg font-semibold text-gray-600">
        <span>Administrateurs</span>
        <span className="text-center">Membres</span>
        <span className="text-right">Publications</span>
      </div>

      {/* Values */}
      <div className="grid grid-cols-3 gap-2 border-b border-[#E1E5EB] py-4 text-base text-[#202A44]">
        <div className="flex flex-col gap-2">
          {structure.administrators.map((admin, index) => (
            <span key={`${admin}-${index}`}>
              {admin}
            </span>
          ))}
        </div>

        <span className="text-center">
          {structure.members}
        </span>

        <span className="text-right">
          {structure.publications}
        </span>
      </div>

      {/* Verification */}
      <div className="flex flex-col">
        <span className="border-b border-[#E1E5EB] py-3 text-lg font-semibold text-gray-600">
          Vérification
        </span>

        <span className="px-3 py-4 text-lg font-bold text-[#202A44]">
          {structure.verification}
        </span>
      </div>

      {/* Retained status */}
{isRetained && (
  <div className="mt-auto flex items-center gap-2 pt-8 text-lg font-bold text-[#303A75]">
    <CircleCheck size={19} />
    <span>Fiche conservée</span>
  </div>
)}
    </div>
  );
}
