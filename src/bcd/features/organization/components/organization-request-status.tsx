
import { StatusBadge } from "@/components/common/status-badge";
import { OrganizationRequestStatus } from "../types/organization-request.types";


interface OrganizationRequestStatusBadgeProps {
  status: OrganizationRequestStatus;
}

export function OrganizationRequestStatusBadge({
  status,
}: OrganizationRequestStatusBadgeProps) {
  const statusConfig = {
    pending: {
      status: "pending" as const,
      label: "À instruire",
    },
    converted: {
      status: "decided" as const,
      label: "Convertie en événement",
    },
    closed: {
      status: "neutral" as const,
      label: "Clôturée · hors périmètre",
    },
  };

  const config = statusConfig[status];

  return (
    <StatusBadge
      status={config.status}
      label={config.label}
      className="whitespace-nowrap"
    />
  );
}
