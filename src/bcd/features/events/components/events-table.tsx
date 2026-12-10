
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";

import { EventDateBadge } from "@/components/common/event-date-badge";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";

import { createTableActionColumns } from "@/components/common/table-action-columns";

import type { NetworkingEvent } from "../types/events.types";

interface EventsTableProps {
  events: NetworkingEvent[];
  onOpen: (event: NetworkingEvent) => void;
  onDelete?: (event: NetworkingEvent) => void;
  onEdit?: (event: NetworkingEvent) => void;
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
  onDelete,
  onEdit,
}: EventsTableProps) {
  const columns: DataTableColumn<NetworkingEvent>[] = [
    {
      key: "event",
      header: "Événement",
      showSortIcon: true,
      className: "min-w-[280px] w-[40%] sm:min-w-[440px]",
      render: (event) => (
        <div className="flex min-w-0 items-center gap-3">
          <div className="shrink-0">
            <EventDateBadge
              day={event.day}
              month={event.month}
            />
          </div>

          <div className="min-w-0">
            <button
              type="button"
              onClick={() => onOpen(event)}
              className="break-words text-left text-base font-bold text-[#202A44] transition-colors hover:text-[#781C1C] hover:underline sm:text-lg"
            >
              {event.title}
            </button>

            <p className="mt-1 break-words text-sm text-[#667085] sm:text-base">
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
      render: (event) => (
        <span className="text-base font-medium text-[#596579]">
          {event.format}
        </span>
      ),
    },
    {
      key: "status",
      header: "Statut",
      className: "min-w-[120px]",
      render: (event) => (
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
      render: (event) => (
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
      render: (event) => (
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
      render: (event) => (
        <AppButton
          variant="outline-blue"
          label="Ouvrir"
          onClick={() => onOpen(event)}
          className="h-[46px] min-w-[104px] px-4 text-base sm:h-[54px] sm:px-5 sm:text-lg"
        />
      ),
    },
  ];

  // COLONNES SUPPRIMER ET MODIFIER
  const actionColumns = createTableActionColumns<NetworkingEvent>({
    onDelete: onDelete ?? (() => {}),
    onEdit: onEdit ?? (() => {}),
  }).filter((column) => {
    if (column.key === "delete") return Boolean(onDelete);
    if (column.key === "edit") return Boolean(onEdit);
    return false;
  });

  const finalColumns = [...columns, ...actionColumns];

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-[#DDE3ED] bg-white sm:rounded-2xl">
      <div className="w-full min-w-0 overflow-x-auto">
        <DataTable
          columns={finalColumns}
          data={events}
          getRowKey={(event) => event.id}
          emptyMessage="Aucun événement ne correspond à votre recherche."
          className="[&_th]:whitespace-nowrap [&_th]:px-3 [&_td]:px-3 [&_td]:py-3 sm:[&_th]:px-5 sm:[&_td]:px-4"
        />
      </div>
    </div>
  );
}
