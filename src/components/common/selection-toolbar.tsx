
import type { ReactNode } from "react";
import { X } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { cn } from "@/lib/utils";

export interface SelectionAction {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  variant?: "default" | "danger";
  disabled?: boolean;
}

interface SelectionToolbarProps {
  selectedCount: number;
  itemLabel?: string;
  actions: SelectionAction[];
  onDeselect: () => void;
  className?: string;
}

export function SelectionToolbar({
  selectedCount,
  actions,
  onDeselect,
  className,
}: SelectionToolbarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      className={cn(
        "flex w-full flex-wrap items-center gap-3 rounded-t-xl bg-[#303A75] px-4 py-3",
        className
      )}
    >
      {/* Nombre de sélections */}
      <span className="mr-1 whitespace-nowrap text-base font-bold text-white">
        {selectedCount}{" "}
        {selectedCount > 1
          ? "comptes sélectionnés"
          : "compte sélectionné"}
      </span>

      {/* Actions */}
      <div className="flex flex-1 flex-wrap items-center gap-3">
        {actions.map((action, index) => (
          <AppButton
  key={`${action.label}-${index}`}
  variant="outline-blue"
  label={action.label}
  disabled={action.disabled}
  onClick={action.onClick}
  icon={action.icon}
  className={cn(
    "h-14 min-w-0 rounded-lg px-5 text-base font-semibold",
    action.variant === "danger"
      ? "border-[#E00016] bg-[#E00016] text-white hover:bg-[#C90014]"
      : "border-white/25 bg-white/10 text-white hover:bg-white/20"
  )}
/>
        ))}
      </div>

      {/* Désélectionner */}
     <AppButton
  variant="secondary"
  label="Désélectionner"
  icon={<X size={19} />}
  onClick={onDeselect}
  className="h-14 min-w-0 rounded-lg px-5 text-base font-semibold"
/>
    </div>
  );
}
