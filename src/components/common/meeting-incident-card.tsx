
import { MessageSquare, Video, Check } from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";
import { cn } from "@/lib/utils";

export type MeetingIncidentStatus =
  | "connection-error"
  | "participant-absent"
  | "poor-quality";

export interface MeetingIncident {
  id: string | number;
  status: MeetingIncidentStatus;
  participants: string;
  room: string;
  description: string;
  elapsedTime?: string;
  contactLabel?: string;
  actionType?: "contact" | "join";
}

interface MeetingIncidentCardProps {
  incident: MeetingIncident;
  onContact?: (incident: MeetingIncident) => void;
  onJoinRoom?: (incident: MeetingIncident) => void;
  onResolve?: (incident: MeetingIncident) => void;
  className?: string;
}

const incidentConfig = {
  "connection-error": {
    label: "Connexion impossible",
    badgeVariant: "danger",
    actionLabel: "Contacter",
    actionType: "contact",
    icon: <MessageSquare size={18} />,
  },
  "participant-absent": {
    label: "Interlocuteur absent",
    badgeVariant: "warning",
    actionLabel: "Contacter",
    actionType: "contact",
    icon: <MessageSquare size={18} />,
  },
  "poor-quality": {
    label: "Qualité dégradée",
    badgeVariant: "warning",
    actionLabel: "Entrer dans la room",
    actionType: "join",
    icon: <Video size={18} />,
  },
} as const;

export function MeetingIncidentCard({
  incident,
  onContact,
  onJoinRoom,
  onResolve,
  className,
}: MeetingIncidentCardProps) {
  const config = incidentConfig[incident.status];

  const handleAction = () => {
    if (config.actionType === "join") {
      onJoinRoom?.(incident);
    } else {
      onContact?.(incident);
    }
  };

  return (
    <div
      className={cn(
        "w-full border-b border-[#DCE1EA] py-4 last:border-b-0",
        className
      )}
    >
      {/* Status and participants */}
      <div className="mb-2 flex flex-wrap items-center gap-3">
        <StatusBadge
  status={incident.status}
  label={
    incident.elapsedTime
      ? `${config.label} depuis ${incident.elapsedTime}`
      : config.label
  }
/>

        <span className="text-lg text-[#667085]">
          {incident.participants} · {incident.room}
        </span>
      </div>

      {/* Description */}
      <p className="mb-3 text-lg leading-7 text-[#48566A]">
        {incident.description}
      </p>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-4">
        <AppButton
          variant="outline-blue"
          label={
            incident.contactLabel ?? config.actionLabel
          }
          icon={config.icon}
          onClick={handleAction}
        />

        <AppButton
          variant="tertiary"
          label="Marquer résolu"
          icon={<Check size={19} />}
          onClick={() => onResolve?.(incident)}
        />
      </div>
    </div>
  );
}
