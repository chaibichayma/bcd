
import type { ReactNode } from "react";
import {
  Globe,
  Lock,
  UsersRound,
} from "lucide-react";

interface ProfileFieldProps {
  label: string;
  value: string;
  visibility: "public" | "private" | "members";
  children?: ReactNode;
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
}: ProfileFieldProps) {
  const config = visibilityConfig[visibility];
  const VisibilityIcon = config.icon;

  return (
    <div className="grid grid-cols-1 items-center gap-2 border-b border-[#E1E5EB] py-4 last:border-b-0 md:grid-cols-[0.8fr_1.6fr_120px]">
      <span className="text-lg text-[#667085]">
        {label}
      </span>

      <div className="flex flex-wrap items-center gap-2 text-lg font-medium text-[#202A44]">
        <span>{value}</span>
        {children}
      </div>

      <div className="flex items-center gap-1.5 text-sm font-semibold text-[#667085] md:justify-end">
        <VisibilityIcon size={15} />
        {config.label}
      </div>
    </div>
  );
}
