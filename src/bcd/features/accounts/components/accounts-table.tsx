
import { useState } from "react";

import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";

import { createTableActionColumns } from "@/components/common/table-action-columns";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

import type { Account } from "../types/accounts.types";

interface AccountsTableProps {
  columns: DataTableColumn<Account>[];
  accounts: Account[];
  selectedAccounts: number[];
  onToggleAll: () => void;
  onAccountClick?: (account: Account) => void;
  onDeleteAccount?: (account: Account) => void;
  onEditAccount?: (account: Account) => void;
  emptyMessage?: string;
}

export function AccountsTable({
  columns,
  accounts,
  selectedAccounts,
  onToggleAll,
  onAccountClick,
  onDeleteAccount,
  onEditAccount,
  emptyMessage = "Aucun compte trouvé.",
}: AccountsTableProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  // Vérifier si tous les comptes de la page sont sélectionnés
  const allSelected =
    accounts.length > 0 &&
    accounts.every((account) =>
      selectedAccounts.includes(account.id)
    );

  // OUVRIR LA CONFIRMATION DE SUPPRESSION
  const handleDeleteClick = (account: Account) => {
    setSelectedAccount(account);
    setIsDeleteDialogOpen(true);
  };

  // CONFIRMER LA SUPPRESSION
  const handleConfirmDelete = () => {
    if (!selectedAccount) return;

    onDeleteAccount?.(selectedAccount);

    setSelectedAccount(null);
    setIsDeleteDialogOpen(false);
  };

  // FERMER LA CONFIRMATION
  const handleCloseDeleteDialog = () => {
    setSelectedAccount(null);
    setIsDeleteDialogOpen(false);
  };

  // COLONNE DE SÉLECTION
  const tableColumns = columns.map((column) =>
    column.key === "selection"
      ? {
          ...column,
          header: (
            <input
              type="checkbox"
              checked={allSelected}
              onChange={onToggleAll}
              onClick={(event) => event.stopPropagation()}
              aria-label="Sélectionner tous les comptes de la page"
              className="size-5 cursor-pointer rounded border-gray-300 accent-[#303A75]"
            />
          ),
        }
      : column
  );

  // COLONNES D'ACTIONS
  const generatedActionColumns = createTableActionColumns<Account>({
    onDelete: handleDeleteClick,
    onEdit: (account) => onEditAccount?.(account),
  });

  // AFFICHER UNIQUEMENT LES ACTIONS DISPONIBLES
  const actionColumns = generatedActionColumns.filter((column) => {
    if (column.key === "delete") {
      return Boolean(onDeleteAccount);
    }

    if (column.key === "edit") {
      return Boolean(onEditAccount);
    }

    return false;
  });

  // COLONNES FINALES
  const finalColumns = [
    ...tableColumns,
    ...actionColumns,
  ];

  return (
    <>
      <div className="w-full min-w-0 max-w-full">
        <DataTable<Account>
          columns={finalColumns}
          data={accounts}
          getRowKey={(account) => account.id}
          onRowClick={onAccountClick}
          emptyMessage={emptyMessage}
        />
      </div>

      {/* CONFIRMATION DE SUPPRESSION */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmer la suppression"
        description={
          <>
            Êtes-vous sûre de vouloir supprimer le compte{" "}
            <strong className="font-semibold text-[#202A44]">
              {selectedAccount?.name}
            </strong>
            ? Cette action est irréversible.
          </>
        }
        confirmLabel="Supprimer le compte"
        cancelLabel="Annuler"
        variant="danger"
      />
    </>
  );
}
