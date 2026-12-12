
import { useState } from "react";

import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { createTableActionColumns } from "@/components/common/table-action-columns";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

import type { Administrator } from "../types/administrators.types";

interface AdministratorsTableProps {
  administrators: Administrator[];
  onDelete: (admin: Administrator) => void;
  onEdit: (admin: Administrator) => void;
}

export function AdministratorsTable({
  administrators,
  onDelete,
  onEdit,
}: AdministratorsTableProps) {
  const [selectedAdmin, setSelectedAdmin] =
    useState<Administrator | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
    useState(false);

  const handleDelete = (admin: Administrator) => {
    setSelectedAdmin(admin);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedAdmin) return;

    onDelete(selectedAdmin);
    setSelectedAdmin(null);
    setIsDeleteDialogOpen(false);
  };

  const handleCloseDeleteDialog = () => {
    setSelectedAdmin(null);
    setIsDeleteDialogOpen(false);
  };

  const columns: DataTableColumn<Administrator>[] = [
    {
      key: "name",
      header: "ADMINISTRATEUR",
      render: (admin) => (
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
      render: (admin) => <span>{admin.role}</span>,
    },
    {
      key: "lastConnection",
      header: "DERNIÈRE CONNEXION",
      render: (admin) => (
        <span className="whitespace-nowrap">
          {admin.lastConnection}
        </span>
      ),
    },
    {
      key: "status",
      header: "STATUT",
      render: (admin) => (
        <StatusBadge
          status={admin.status}
          label={admin.status === "active" ? "Actif" : "Suspendu"}
        />
      ),
    },
    ...createTableActionColumns<Administrator>({
      onDelete: handleDelete,
      onEdit,
    }),
  ];

  return (
    <>
      <DataTable<Administrator>
        columns={columns}
        data={administrators}
        getRowKey={(admin) => admin.id}
        emptyMessage="Aucun administrateur trouvé."
      />

      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmer la suppression"
        description={
          <>
            Êtes-vous sûre de vouloir supprimer l'administrateur{" "}
            <strong>{selectedAdmin?.name}</strong> ?
            Cette action est irréversible.
          </>
        }
        confirmLabel="Confirmer la suppression"
        cancelLabel="Annuler"
        variant="danger"
      />
    </>
  );
}
