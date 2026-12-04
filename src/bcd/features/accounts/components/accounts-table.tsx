
import { DataTable } from "@/components/common/data-table";
import type { DataTableColumn } from "@/components/common/data-table";
import type { Account } from "../types/accounts.types";

interface AccountsTableProps {
  columns: DataTableColumn<Account>[];
  accounts: Account[];
  selectedAccounts: number[];
  onToggleAll: () => void;
  onAccountClick?: (account: Account) => void;
  emptyMessage?: string;
}

export function AccountsTable({
  columns,
  accounts,
  selectedAccounts,
  onToggleAll,
  onAccountClick,
  emptyMessage = "Aucun compte trouvé.",
}: AccountsTableProps) {
  const allSelected =
    accounts.length > 0 &&
    accounts.every((account) =>
      selectedAccounts.includes(account.id)
    );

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

  return (
    <div className="w-full min-w-0 max-w-full">
      <DataTable
        columns={tableColumns}
        data={accounts}
        getRowKey={(account) => account.id}
        onRowClick={onAccountClick}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
