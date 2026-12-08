
import { Video, Eye } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";

import {
  MeetingIncidentCard,
} from "@/components/common/meeting-incident-card";

import type {
  MeetingIncident,
} from "@/components/common/meeting-incident-card";

import { cn } from "@/lib/utils";

interface OnlineRoomsSectionProps {
  establishedStreams: number;
  degradedConnections: number;
  connectionFailures: number;
  incidents: MeetingIncident[];
  onContact?: (incident: MeetingIncident) => void;
  onJoinRoom?: (incident: MeetingIncident) => void;
  onResolve?: (incident: MeetingIncident) => void;
  className?: string;
}

export function OnlineRoomsSection({
  establishedStreams,
  degradedConnections,
  connectionFailures,
  incidents,
  onContact,
  onJoinRoom,
  onResolve,
  className,
}: OnlineRoomsSectionProps) {
  return (
    <DetailsCard
      className={cn("w-full", className)}
      headerClassName="px-7 pt-6 pb-4"
      contentClassName="space-y-4 px-7 pb-6"
      footerClassName="border-t border-[#DCE1EA] bg-[#F7F8FC] px-7 py-5"
      header={
        <SummaryHeader
          title="En ligne"
          description="Rooms qui demandent votre attention"
          icon={<Video className="h-6 w-6 text-[#303A75]" />}
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <InfoNote
          message="Votre entrée dans une room est annoncée aux deux participants."
          className="border-0 bg-transparent p-0 text-base"
          icon={<Eye size={17} className="text-[#667085]" />}
        />
      }
    >
      {/* Statistiques des rooms */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl bg-[#F1F4FA] px-4 py-3">
        <p className="text-base text-[#48566A]">
          <span className="font-bold text-[#202A44]">
            {establishedStreams}
          </span>{" "}
          flux établis
        </p>

        <p className="text-base text-[#48566A]">
          <span className="font-bold text-[#202A44]">
            {degradedConnections}
          </span>{" "}
          qualité dégradée
        </p>

        <p className="text-base text-[#48566A]">
          <span className="font-bold text-[#202A44]">
            {connectionFailures}
          </span>{" "}
          échec de connexion
        </p>
      </div>

      {/* Liste des incidents */}
      <div>
        {incidents.map((incident) => (
          <MeetingIncidentCard
            key={incident.id}
            incident={incident}
            onContact={onContact}
            onJoinRoom={onJoinRoom}
            onResolve={onResolve}
          />
        ))}
      </div>
    </DetailsCard>
  );
}
