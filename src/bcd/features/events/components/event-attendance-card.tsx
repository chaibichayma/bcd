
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
    <div className="w-full min-w-0 max-w-full">
      <DetailsCard
        className="w-full min-w-0 max-w-full"
        headerClassName="!px-4 !pt-4 !pb-3 sm:!px-5 sm:!pt-5 md:!px-7 md:!pt-6 md:!pb-4"
        contentClassName="!w-full !min-w-0 !space-y-4 !px-4 !pb-4 sm:!px-5 sm:!pb-5 md:!space-y-5 md:!px-7 md:!pb-6"
        footerClassName="!flex-wrap !border-t !border-[#DCE1EA] !bg-[#F7F8FC] !px-4 !py-4 sm:!px-5 md:!px-7 md:!py-5"
        header={
          <div className="w-full min-w-0">
            <SummaryHeader
              title="En salle"
              description={`${slotDescription} · ${tableDescription}`}
              icon={<MapPin className="h-6 w-6 shrink-0 text-[#303A75]" />}
              actions={
                <div className="w-fit max-w-full">
                  <AppButton
                    variant="tertiary"
                    label={roomName}
                    rightIcon={<ChevronRight size={19} />}
                    onClick={onRoomClick}
                    className="max-w-full"
                  />
                </div>
              }
            />
          </div>
        }
        footer={
          <div className="w-full min-w-0">
            <InfoNote
              message="Touchez une table pour pointer la présence. Toute correction est tracée."
              className="!border-0 !bg-transparent !p-0 text-sm sm:text-base"
            />
          </div>
        }
      >
        <div className="w-full min-w-0 max-w-full">
          <AttendanceStatusGrid
            items={attendanceItems}
            onItemClick={onTableClick}
          />
        </div>
      </DetailsCard>
    </div>
  );
}
