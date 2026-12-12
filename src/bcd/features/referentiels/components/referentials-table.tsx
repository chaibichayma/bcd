
import { useState } from "react";
import { LayoutGrid } from "lucide-react";

import { DataTable } from "@/components/common/data-table";
import { ToggleField } from "@/components/common/toggle-field";
import { createTableActionColumns } from "@/components/common/table-action-columns";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

import type { DataTableColumn } from "@/components/common/data-table";
import type { ReferentialItem } from "../types/referentials.types";

interface ReferentialsTableProps {
  data: ReferentialItem[];
  onToggle: (id: number, active: boolean) => void;
  onDelete: (item: ReferentialItem) => void;
  onEdit: (item: ReferentialItem) => void;
}

export function ReferentialsTable({
  data,
  onToggle,
  onDelete,
  onEdit,
}: ReferentialsTableProps) {
  const [selectedItem, setSelectedItem] =
    useState<ReferentialItem | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
    useState(false);

  // OUVRIR LA CONFIRMATION
  const handleDelete = (item: ReferentialItem) => {
    setSelectedItem(item);
    setIsDeleteDialogOpen(true);
  };

  // CONFIRMER LA SUPPRESSION
  const handleConfirmDelete = () => {
    if (!selectedItem) return;

    onDelete(selectedItem);

    setSelectedItem(null);
    setIsDeleteDialogOpen(false);
  };

  // ANNULER LA SUPPRESSION
  const handleCloseDeleteDialog = () => {
    setSelectedItem(null);
    setIsDeleteDialogOpen(false);
  };

  // COLONNES DU TABLEAU
  const columns: DataTableColumn<ReferentialItem>[] = [
    {
      key: "label",
      header: "LIBELLÉ",
      render: (item: ReferentialItem) => (
        <div className="flex items-center gap-2 font-semibold text-[#505B73]">
          <LayoutGrid
            size={16}
            className="shrink-0 text-[#667085]"
          />
          <span>{item.label}</span>
        </div>
      ),
    },
    {
      key: "english",
      header: "ENGLISH",
      render: (item: ReferentialItem) => (
        <span className="text-[#596579]">
          {item.english}
        </span>
      ),
    },
    {
      key: "usages",
      header: "UTILISATIONS",
      align: "right",
      render: (item: ReferentialItem) => (
        <span className="text-[#596579]">
          {item.usages}
        </span>
      ),
    },
    {
      key: "active",
      header: "ACTIF",
      render: (item: ReferentialItem) => (
        <ToggleField
          title=""
          value={item.active}
          onChange={(value: boolean) =>
            onToggle(item.id, value)
          }
          className="border-0 bg-transparent p-0"
        />
      ),
    },

    // ACTIONS SUPPRIMER ET MODIFIER
    ...createTableActionColumns<ReferentialItem>({
      onDelete: handleDelete,
      onEdit,
    }),
  ];

  return (
    <>
      {/* TABLEAU */}
      <DataTable<ReferentialItem>
        columns={columns}
        data={data}
        getRowKey={(item: ReferentialItem) => item.id}
        emptyMessage="Aucune valeur disponible dans ce référentiel."
      />

      {/* CONFIRMATION DE SUPPRESSION */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmer la suppression"
        description={
          <>
            Êtes-vous sûre de vouloir supprimer le référentiel{" "}
            <strong>{selectedItem?.label}</strong> ?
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
