
import { StatsOverview } from "@/components/common/stats-overview";

import { EventAttendanceCard } from "./event-attendance-card";
import { OnlineRoomsSection } from "./online-rooms-section";
import {
  attendanceItems,
  jourJStats,
  onlineIncidents,
} from "../data/jour-j.data";

interface JourJProps {
  className?: string;
}

export function JourJ({ className }: JourJProps) {
  return (
    <div className={`w-full min-w-0 max-w-full space-y-5 sm:space-y-6 ${className ?? ""}`}>
      {/* Statistiques du jour J */}
      <div className="w-full min-w-0">
        <StatsOverview
          className="w-full min-w-0 xl:grid-cols-5"
          stats={jourJStats}
        />
      </div>

      {/* Présences et rooms en ligne */}
      <div className="grid w-full min-w-0 grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-2">
        {/* Suivi des présences */}
        <div className="w-full min-w-0">
          <EventAttendanceCard
            roomName="Salle B"
            slotDescription="Créneau de 14 h 30"
            tableDescription="salle A, tables 1 à 20"
            attendanceItems={attendanceItems}
          />
        </div>

        {/* Rooms en ligne */}
        <div className="w-full min-w-0">
          <OnlineRoomsSection
            establishedStreams={18}
            degradedConnections={1}
            connectionFailures={1}
            incidents={onlineIncidents}
          />
        </div>
      </div>
    </div>
  );
}
