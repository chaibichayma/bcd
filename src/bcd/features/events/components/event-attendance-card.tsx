
import { MapPin, ChevronRight } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { AttendanceStatusGrid } from "@/components/common/attendance-status-grid";
import type { AttendanceItem } from "@/components/common/attendance-status-grid";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";

interface EventAttendanceCardProps {
  roomName?: string;
  slotDescription: string;
  tableDescription: string;
  attendanceItems: AttendanceItem[];
  onRoomClick?: () => void;
  onTableClick?: (item: AttendanceItem) => void;
}

export function EventAttendanceCard({
  roomName = "Salle B",
  slotDescription,
  tableDescription,
  attendanceItems,
  onRoomClick,
  onTableClick,
}: EventAttendanceCardProps) {
  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-7 pt-6 pb-4"
      contentClassName="space-y-5 px-7 pb-6"
      footerClassName="border-t border-[#DCE1EA] bg-[#F7F8FC] px-7 py-5"
      header={
        <SummaryHeader
          title="En salle"
          description={`${slotDescription} · ${tableDescription}`}
          icon={<MapPin className="h-6 w-6 text-[#303A75]" />}
          actions={
            <AppButton
              variant="tertiary"
              label={roomName}
              rightIcon={<ChevronRight size={19} />}
              onClick={onRoomClick}
            />
          }
        />
      }
      footer={
        <InfoNote
          message="Touchez une table pour pointer la présence. Toute correction est tracée."
          className="border-0 bg-transparent p-0 text-base"
        />
      }
    >
      <AttendanceStatusGrid
        items={attendanceItems}
        onItemClick={onTableClick}
      />
    </DetailsCard>
  );
}
