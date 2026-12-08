
import type { ReactNode } from "react";
import {
  Globe,
  Lock,
  UsersRound,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface ProfileFieldProps {
  label: string;
  value: string;
  visibility: "public" | "private" | "members";
  children?: ReactNode;
  showVisibility?: boolean;
  className?: string;
}

const visibilityConfig = {
  public: {
    label: "Public",
    icon: Globe,
  },
  private: {
    label: "Privé",
    icon: Lock,
  },
  members: {
    label: "Membres",
    icon: UsersRound,
  },
};

export function ProfileField({
  label,
  value,
  visibility,
  children,
  showVisibility = true,
  className,
}: ProfileFieldProps) {
  const config = visibilityConfig[visibility];
  const VisibilityIcon = config.icon;

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-center gap-2 border-b border-[#E1E5EB] py-4 last:border-b-0",
        showVisibility
          ? "md:grid-cols-[0.8fr_1.6fr_120px]"
          : "md:grid-cols-[0.8fr_1.6fr]",
        className
      )}
    >
      {/* Label */}
      <span className="text-lg font-medium text-[#667085]">
        {label}
      </span>

      {/* Valeur */}
      <div className="flex flex-wrap items-center gap-2 text-lg font-medium text-[#202A44]">
        <span>{value}</span>
        {children}
      </div>

      {/* Visibilité */}
      {showVisibility && (
        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#667085] md:justify-end">
          <VisibilityIcon size={15} />
          {config.label}
        </div>
      )}
    </div>
  );
}
