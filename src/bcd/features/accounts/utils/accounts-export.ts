
import type { Account } from "../types/accounts.types";

export function exportAccounts(accounts: Account[]) {
  if (accounts.length === 0) return;

  const headers = [
    "Nom",
    "Email",
    "Type",
    "Pays",
    "Affiliation",
    "État",
    "Vérification",
    "Date d'inscription",
  ];

  const rows = accounts.map((account) => [
    account.name,
    account.email,
    account.type,
    account.country,
    account.affiliation,
    account.status,
    account.verification,
    account.registeredAt,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(";")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "comptes_filtres.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
