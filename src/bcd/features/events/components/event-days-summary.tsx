
import { CalendarDays } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";

interface DaySummary {
  id: number;
  day: string;
  slotsPerPerson: number;
  possibleAppointments: number;
}

interface EventDaysSummaryProps {
  data: DaySummary[];
}

export function EventDaysSummary({ data }: EventDaysSummaryProps) {
  const columns: DataTableColumn<DaySummary>[] = [
    {
      key: "day",
      header: "Jour",
      render: (row: DaySummary) => (
        <span className="font-medium text-[#202A44]">
          {row.day}
        </span>
      ),
    },
    {
      key: "slotsPerPerson",
      header: "Créneaux par personne",
      align: "center",
      render: (row: DaySummary) => (
        <span className="text-[#475467]">
          {row.slotsPerPerson}
        </span>
      ),
    },
    {
      key: "possibleAppointments",
      header: "Rendez-vous possibles",
      align: "center",
      render: (row: DaySummary) => (
        <span className="text-[#475467]">
          {row.possibleAppointments}
        </span>
      ),
    },
  ];

  return (
    <div className="w-full min-w-0 max-w-full">
      <WhiteCard className="w-full min-w-0 max-w-full space-y-5 p-4 sm:p-5 md:!p-7">
        <div className="w-full min-w-0 space-y-4 sm:space-y-5">
          <SummaryHeader
            title="Récapitulatif par jour"
            icon={<CalendarDays size={23} />}
            titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
          />

          <div className="w-full min-w-0 max-w-full overflow-x-auto">
            <DataTable<DaySummary>
              columns={columns}
              data={data}
              getRowKey={(row: DaySummary) => row.id}
            />
          </div>
        </div>
      </WhiteCard>
    </div>
  );
}
