
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";

import { EventDateBadge } from "@/components/common/event-date-badge";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";

import type { NetworkingEvent } from "../types/events.types";

interface EventsTableProps {
  events: NetworkingEvent[];
  onOpen: (event: NetworkingEvent) => void;
}

const statusConfig = {
  published: {
    label: "Publié",
  },
  draft: {
    label: "Brouillon",
  },
  withdrawn: {
    label: "Retiré",
  },
  closed: {
    label: "Clos",
  },
} as const;

export function EventsTable({
  events,
  onOpen,
}: EventsTableProps) {
  const columns: DataTableColumn<NetworkingEvent>[] = [
    {
      key: "event",
      header: "Événement",
      showSortIcon: true,
      className: "min-w-[440px] w-[40%]",
      render: (event: NetworkingEvent) => (
        <div className="flex min-w-0 items-center gap-3">
          <EventDateBadge
            day={event.day}
            month={event.month}
          />

          <div className="min-w-0">
           <button
  type="button"
  onClick={() => onOpen(event)}
  className="text-left text-lg font-bold text-[#202A44] transition-colors hover:text-[#781C1C] hover:underline"
>
  {event.title}
</button>

            <p className="mt-1 text-base text-[#667085]">
              {event.dateLabel}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "format",
      header: "Format",
      className: "min-w-[110px]",
      render: (event: NetworkingEvent) => (
        <span className="text-base font-medium text-[#596579]">
          {event.format}
        </span>
      ),
    },
    {
      key: "status",
      header: "Statut",
      className: "min-w-[120px]",
      render: (event: NetworkingEvent) => (
        <StatusBadge
          status={event.status}
          label={statusConfig[event.status].label}
        />
      ),
    },
    {
      key: "registrations",
      header: "Inscrits / jauge",
      align: "center",
      className: "min-w-[150px]",
      render: (event: NetworkingEvent) => (
        <span className="text-base font-medium text-[#596579]">
          {event.registrations === null
            ? "—"
            : `${event.registrations} / ${event.capacity}`}
        </span>
      ),
    },
    {
      key: "followUp",
      header: "À suivre",
      className: "min-w-[240px]",
      render: (event: NetworkingEvent) => (
        <span className="text-base font-medium text-[#596579]">
          {event.followUp}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      className: "min-w-[110px]",
      render: (event: NetworkingEvent) => (
        <AppButton
          variant="outline-blue"
          label="Ouvrir"
          onClick={() => onOpen(event)}
          className="h-[54px] min-w-[104px] px-5 text-lg"
        />
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white">
      <DataTable
        columns={columns}
        data={events}
        getRowKey={(event: NetworkingEvent) => event.id}
        emptyMessage="Aucun événement ne correspond à votre recherche."
        className="[&_th]:px-5 [&_td]:px-4 [&_td]:py-3"
      />
    </div>
  );
}
