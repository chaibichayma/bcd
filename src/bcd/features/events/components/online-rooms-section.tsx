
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
    <div className="w-full min-w-0 max-w-full">
      <DetailsCard
        className={cn("w-full min-w-0 max-w-full", className)}
        headerClassName="!px-4 !pt-4 !pb-3 sm:!px-5 sm:!pt-5 sm:!pb-4 md:!px-7 md:!pt-6"
        contentClassName="!space-y-4 !px-4 !pb-4 sm:!px-5 sm:!pb-5 md:!px-7 md:!pb-6"
        footerClassName="border-t border-[#DCE1EA] bg-[#F7F8FC] !px-4 !py-4 sm:!px-5 md:!px-7 md:!py-5"
        header={
          <SummaryHeader
            title="En ligne"
            description="Rooms qui demandent votre attention"
            icon={<Video className="h-6 w-6 text-[#303A75]" />}
            titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
          />
        }
        footer={
          <InfoNote
            message="Votre entrée dans une room est annoncée aux deux participants."
            className="border-0 bg-transparent p-0 text-sm sm:text-base"
            icon={<Eye size={17} className="shrink-0 text-[#667085]" />}
          />
        }
      >
        {/* Statistiques des rooms */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-2 rounded-xl bg-[#F1F4FA] px-3 py-3 sm:grid-cols-2 sm:gap-3 sm:px-4 lg:grid-cols-1 xl:grid-cols-2">
          <p className="min-w-0 break-words text-sm text-[#48566A] sm:text-base">
            <span className="font-bold text-[#202A44]">
              {establishedStreams}
            </span>{" "}
            flux établis
          </p>

          <p className="min-w-0 break-words text-sm text-[#48566A] sm:text-base">
            <span className="font-bold text-[#202A44]">
              {degradedConnections}
            </span>{" "}
            qualité dégradée
          </p>

          <p className="min-w-0 break-words text-sm text-[#48566A] sm:text-base">
            <span className="font-bold text-[#202A44]">
              {connectionFailures}
            </span>{" "}
            échec de connexion
          </p>
        </div>

        {/* Liste des incidents */}
        <div className="w-full min-w-0 space-y-3">
          {incidents.map((incident) => (
            <div key={incident.id} className="w-full min-w-0">
              <MeetingIncidentCard
                incident={incident}
                onContact={onContact}
                onJoinRoom={onJoinRoom}
                onResolve={onResolve}
              />
            </div>
          ))}
        </div>
      </DetailsCard>
    </div>
  );
}
