
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";

import { StatusBadge } from "@/components/common/status-badge";

import type { ActivityEntry } from "../types/activity.types";
import { getDomainLabel } from "../data/activity.data";

interface ActivityTableProps {
  activities: ActivityEntry[];
}

export function ActivityTable({
  activities,
}: ActivityTableProps) {
  const columns: DataTableColumn<ActivityEntry>[] = [
    {
      key: "date",
      header: "Date",
      showSortIcon: true,
      className: "min-w-[180px] whitespace-nowrap",
      render: (activity) => (
        <span className="whitespace-nowrap">
          {activity.date}
        </span>
      ),
    },
    {
      key: "author",
      header: "Auteur",
      className: "min-w-[140px]",
      render: (activity) => (
        <span className="break-words">
          {activity.author}
        </span>
      ),
    },
    {
      key: "type",
      header: "Type",
      className: "min-w-[150px]",
      render: (activity) => {
        if (activity.status === "substitution") {
          return (
            <StatusBadge
              status="warning"
              label="Substitution"
              className="rounded-lg px-2.5 py-2"
            />
          );
        }

        if (activity.status === "message-access") {
          return (
            <StatusBadge
              status="warning"
              label="Accès aux messages"
              className="rounded-lg px-2.5 py-2"
            />
          );
        }

        return (
          <span className="break-words">
            {activity.type}
          </span>
        );
      },
    },
    {
      key: "action",
      header: "Action",
      className: "min-w-[280px]",
      render: (activity) => (
        <span className="break-words leading-6">
          {activity.action}
        </span>
      ),
    },
    {
      key: "target",
      header: "Cible",
      className: "min-w-[220px]",
      render: (activity) => (
        <span className="break-words leading-6">
          {activity.target}
        </span>
      ),
    },
    {
      key: "domain",
      header: "Domaine",
      className: "min-w-[200px]",
      render: (activity) => (
        <span className="break-words leading-6">
          {getDomainLabel(activity.domain)}
        </span>
      ),
    },
  ];

  return (
    <div className="w-full min-w-0">
      <DataTable<ActivityEntry>
        columns={columns}
        data={activities}
        getRowKey={(activity) => activity.id}
        emptyMessage="Aucune activité ne correspond à vos critères."
      />
    </div>
  );
}
