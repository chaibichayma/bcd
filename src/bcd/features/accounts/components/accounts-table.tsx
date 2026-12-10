
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import type { Account } from "../types/accounts.types";
import { createTableActionColumns } from "../../../../components/common/table-action-columns";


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
  const allSelected =
    accounts.length > 0 &&
    accounts.every((account) =>
      selectedAccounts.includes(account.id)
    );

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

  // COLONNES D'ACTIONS PERSONNALISÉES
  const generatedActionColumns = createTableActionColumns<Account>({
    onDelete: onDeleteAccount ?? (() => {}),
    onEdit: onEditAccount ?? (() => {}),
  });

  // AFFICHER UNIQUEMENT LES ACTIONS DISPONIBLES
  const actionColumns = generatedActionColumns.filter((column) => {
    if (column.key === "delete") return Boolean(onDeleteAccount);
    if (column.key === "edit") return Boolean(onEditAccount);
    return false;
  });

  const finalColumns = [...tableColumns, ...actionColumns];

  return (
    <div className="w-full min-w-0 max-w-full">
      <DataTable
        columns={finalColumns}
        data={accounts}
        getRowKey={(account) => account.id}
        onRowClick={onAccountClick}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
