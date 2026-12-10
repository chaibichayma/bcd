
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { AppButton } from "@/components/common/app-button";

import type { Administrator } from "../types/administrators.types";

interface AdministratorsTableProps {
  administrators: Administrator[];
  onManageAdministrator: (id: number) => void;
}

export function AdministratorsTable({
  administrators,
  onManageAdministrator,
}: AdministratorsTableProps) {
  const columns: DataTableColumn<Administrator>[] = [
    {
      key: "name",
      header: "ADMINISTRATEUR",
      render: (admin: Administrator) => (
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-[#202A44]">
            {admin.name}
          </span>
          <span className="text-sm font-normal text-[#98A2B3]">
            {admin.email}
          </span>
        </div>
      ),
    },
    {
      key: "role",
      header: "RÔLE",
      render: (admin: Administrator) => (
        <span>{admin.role}</span>
      ),
    },
    {
      key: "lastConnection",
      header: "DERNIÈRE CONNEXION",
      render: (admin: Administrator) => (
        <span className="whitespace-nowrap">
          {admin.lastConnection}
        </span>
      ),
    },
    {
      key: "status",
      header: "STATUT",
      render: (admin: Administrator) => (
        <StatusBadge
          status={admin.status}
          label={admin.status === "active" ? "Actif" : "Suspendu"}
        />
      ),
    },
    {
      key: "actions",
      header: "ACTIONS",
      align: "right",
      render: (admin: Administrator) => (
        <AppButton
          type="button"
          size="sm"
          variant="secondary"
          label="Gérer"
          onClick={() => onManageAdministrator(admin.id)}
          className="h-14 min-w-[96px] rounded-xl border border-[#D0D5DD] bg-white px-5 text-base font-semibold text-[#475467] shadow-none hover:bg-[#F9FAFB]"
        />
      ),
    },
  ];

  return (
    <DataTable<Administrator>
      columns={columns}
      data={administrators}
      getRowKey={(admin: Administrator) => admin.id}
      emptyMessage="Aucun administrateur trouvé."
    />
  );
}
