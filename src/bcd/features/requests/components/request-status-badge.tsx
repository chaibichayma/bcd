
import {
  Clock3,
  Info,
  Pencil,
  CheckCircle2,
} from "lucide-react";

import type { RequestStatus } from "../types/requests.types";

interface RequestStatusBadgeProps {
  status: RequestStatus;
}

const statusConfig = {
  pending: {
    label: "À instruire",
    icon: Clock3,
    className: "bg-[#FFF5DF] text-[#856315]",
  },
  no_response: {
    label: "Sans réponse de la structure",
    icon: Clock3,
    className: "bg-[#FFF5DF] text-[#856315]",
  },
  in_progress: {
    label: "Échange en cours",
    icon: Info,
    className: "bg-[#EAF1FA] text-[#354B78]",
  },
  contacted: {
    label: "Contacté hors plateforme",
    icon: Pencil,
    className: "bg-[#EEF0F5] text-[#596579]",
  },
  decided: {
    label: "Décidée",
    icon: CheckCircle2,
    className: "bg-[#E8F5EE] text-[#16734A]",
  },
};

export function RequestStatusBadge({
  status,
}: RequestStatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold sm:text-sm ${config.className}`}
    >
      <Icon size={15} className="shrink-0" />
      <span className="break-words">{config.label}</span>
    </span>
  );
}
