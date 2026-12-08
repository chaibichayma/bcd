
import type { ReactNode } from "react";
import {
  CircleCheck,
  X,
  Hourglass,
  Info,
  Pencil,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type StatusType =
  | "active"
  | "suspended"
  | "email_unconfirmed"
  | "in_progress"
  | "verified"
  | "unverified"
  | "pending"
  | "no_response"
  | "contacted"
  | "decided"
  | "success"
  | "warning"
  | "confirmed"
  | "published"
  | "draft"
  | "withdrawn"
  | "closed"
  | "connection-error"
  | "participant-absent"
  | "poor-quality"
  | "neutral";

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  children?: ReactNode;
  className?: string;
}

const statusStyles: Record<
  StatusType,
  {
    label: string;
    icon?: typeof CircleCheck;
    className: string;
  }
> = {
  // Comptes
  active: {
    label: "Actif",
    icon: CircleCheck,
    className: "bg-emerald-50 text-emerald-800",
  },
  suspended: {
    label: "Suspendu",
    icon: X,
    className: "bg-red-50 text-red-800",
  },
  email_unconfirmed: {
    label: "Email non confirmé",
    icon: Hourglass,
    className: "bg-amber-50 text-amber-800",
  },
  confirmed: {
  label: "Confirmé",
  icon: CircleCheck,
  className: "bg-[#E8F5EF] text-[#087443]",
},
  in_progress: {
    label: "En instruction",
    icon: Hourglass,
    className: "bg-amber-50 text-amber-800",
  },
  verified: {
  label: "Vérifié",
  icon: CircleCheck,
  className: "bg-[#E8F5EF] text-[#087443]",
},
  unverified: {
    label: "Non vérifié",
    className: "bg-transparent text-gray-500",
  },

  // Incidents des rendez-vous
"connection-error": {
  label: "Connexion impossible",
  icon: X,
  className: "bg-red-50 text-red-800",
},

"participant-absent": {
  label: "Interlocuteur absent",
  icon: Hourglass,
  className: "bg-amber-50 text-amber-800",
},

"poor-quality": {
  label: "Qualité dégradée",
  icon: Info,
  className: "bg-orange-50 text-orange-800",
},

  // Demandes
  pending: {
    label: "À instruire",
    icon: Hourglass,
    className: "bg-amber-50 text-amber-800",
  },
  no_response: {
    label: "Sans réponse de la structure",
    icon: Hourglass,
    className: "bg-amber-50 text-amber-800",
  },
  contacted: {
    label: "Contacté hors plateforme",
    icon: Pencil,
    className: "bg-gray-100 text-gray-600",
  },
  decided: {
    label: "Décidée",
    icon: CircleCheck,
    className: "bg-emerald-50 text-emerald-800",
  },

  // Exports
  success: {
    label: "Prêt",
    icon: CircleCheck,
    className: "bg-emerald-50 text-emerald-800",
  },
  warning: {
    label: "En préparation",
    icon: Hourglass,
    className: "bg-amber-50 text-amber-800",
  },
    published: {
    label: "Publié",
    icon: CircleCheck,
    className: "bg-[#E8F5EF] text-[#087443]",
  },

  draft: {
    label: "Brouillon",
    icon: Pencil,
    className: "bg-[#EEF1F6] text-[#48566A]",
  },

  withdrawn: {
    label: "Retiré",
    icon: X,
    className: "bg-[#FDEBEC] text-[#B42332]",
  },

  closed: {
    label: "Clos",
    icon: Info,
    className: "bg-[#EAF1FB] text-[#34456B]",
  },
  neutral: {
    label: "Expiré",
    icon: Pencil,
    className: "bg-gray-100 text-gray-600",
  },
};

export function StatusBadge({
  status,
  label,
  children,
  className,
}: StatusBadgeProps) {
  const config = statusStyles[status] ?? statusStyles.neutral;
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full",
        "px-2.5 py-1 text-sm font-semibold leading-none",
        config.className,
        className
      )}
    >
      {Icon && <Icon size={16} strokeWidth={2} />}
      <span>{children ?? label ?? config.label}</span>
    </span>
  );
}
