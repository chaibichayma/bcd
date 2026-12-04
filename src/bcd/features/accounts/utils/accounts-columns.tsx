
import { List } from "lucide-react";

import { StatusBadge } from "@/components/common/status-badge";
import type { DataTableColumn } from "@/components/common/data-table";

import type { Account } from "../types/accounts.types";

interface AccountsColumnsProps {
  selectedAccounts: number[];
  toggleAccount: (id: number) => void;
}

export function getAccountsColumns({
  selectedAccounts,
  toggleAccount,
}: AccountsColumnsProps): DataTableColumn<Account>[] {
  return [
    {
      key: "selection",
      header: "",
      className: "w-16",
      render: (account) => (
        <input
          type="checkbox"
          checked={selectedAccounts.includes(account.id)}
          onChange={() => toggleAccount(account.id)}
          aria-label={`Sélectionner ${account.name}`}
          className="size-5 cursor-pointer rounded border-gray-300 accent-[#303A75]"
        />
      ),
    },
    {
      key: "account",
      header: "Compte",
      showSortIcon: true,
      render: (account) => (
        <div className="flex min-w-[220px] items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E8ECF4] text-sm font-bold text-[#303A75]">
            {account.initials ?? account.name.slice(0, 1)}
          </div>

          <div className="min-w-0">
            <p className="font-semibold text-gray-900">
              {account.name}
            </p>
            <p className="font-normal text-gray-500">
              {account.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      showSortIcon: true,
      render: (account) => account.type,
    },
    {
      key: "country",
      header: "Pays",
      showSortIcon: true,
      render: (account) => account.country,
    },
    {
      key: "affiliation",
      header: "Affiliation",
      showSortIcon: true,
      render: (account) => account.affiliation,
    },
    {
      key: "status",
      header: "État",
      showSortIcon: true,
      render: (account) => <StatusBadge status={account.status} />,
    },
    {
      key: "verification",
      header: "Vérification",
      showSortIcon: true,
      render: (account) => (
        <StatusBadge status={account.verification} />
      ),
    },
    {
      key: "registeredAt",
      header: "Inscription",
      showSortIcon: true,
      render: (account) => (
        <span className="whitespace-nowrap">{account.registeredAt}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "center",
      render: () => (
        <button
          type="button"
          aria-label="Actions du compte"
          className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#303A75]"
        >
          <List size={19} />
        </button>
      ),
    },
  ];
}
