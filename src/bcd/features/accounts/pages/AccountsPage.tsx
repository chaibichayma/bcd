
import { useEffect, useMemo, useState } from "react";
import {
  X,
  Check,
  Mail,
  Download,
  Lock,
} from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Pagination } from "@/components/common/pagination";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { PageSkeleton } from "@/components/common/page-skeleton";
import { useNavigate } from "react-router-dom";

import {
  SelectionToolbar,
  type SelectionAction,
} from "@/components/common/selection-toolbar";
import { useAccounts } from "../hooks/use-accounts";
import { getAccountsColumns } from "../utils/accounts-columns";
import { exportAccounts } from "../utils/accounts-export";
import { AccountsActions } from "../components/accounts-actions";
import { AccountsFilters } from "../components/accounts-filters";
import { AccountsActiveFilters } from "../components/accounts-active-filters";
import { AccountsTable } from "../components/accounts-table";
import { CreateAccountDialog } from "../components/create-account-dialog";



export default function AccountsPage() {
  const accountsState = useAccounts();

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const navigate = useNavigate();

  // Simulation du chargement initial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Réessayer le chargement
  const handleRetry = () => {
    setIsLoading(true);
    setHasError(false);

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  // Colonnes du tableau
  const columns = useMemo(
    () =>
      getAccountsColumns({
        selectedAccounts: accountsState.selectedAccounts,
        toggleAccount: accountsState.toggleAccount,
      }),
    [
      accountsState.selectedAccounts,
      accountsState.toggleAccount,
    ]
  );

  // Récupérer les comptes sélectionnés
  const selectedAccountsData = useMemo(
    () =>
      accountsState.accounts.filter((account) =>
        accountsState.selectedAccounts.includes(account.id)
      ),
    [
      accountsState.accounts,
      accountsState.selectedAccounts,
    ]
  );

  // Actions de la barre de sélection
  const selectionActions = useMemo<SelectionAction[]>(
    () => [
      {
        label: "Activer sans email",
        icon: <Check size={19} />,
        onClick: () => {
          console.log(
            "Activer les comptes :",
            accountsState.selectedAccounts
          );
        },
      },
      {
        label: "Renvoyer l’email",
        icon: <Mail size={19} />,
        onClick: () => {
          console.log(
            "Renvoyer les emails :",
            accountsState.selectedAccounts
          );
        },
      },
      {
        label: "Exporter",
        icon: <Download size={19} />,
        onClick: () => {
          exportAccounts(selectedAccountsData);
        },
      },
      {
        label: "Suspendre",
        icon: <Lock size={18} />,
        variant: "danger",
        onClick: () => {
          console.log(
            "Suspendre les comptes :",
            accountsState.selectedAccounts
          );
        },
      },
    ],
    [
      accountsState.selectedAccounts,
      selectedAccountsData,
    ]
  );

  return (
    <div className="w-full min-w-0 max-w-full space-y-6 overflow-x-hidden p-6">

      {/* En-tête */}
      <PageHeader
        title="Comptes"
        description="9 310 comptes de personnes et 1 284 structures. Les critères ci-dessous n’existent pas côté public."
      />

      {/* Actions principales */}
      <AccountsActions
        fileInputRef={accountsState.fileInputRef}
        onFileChange={accountsState.handleFileChange}
        onExport={accountsState.handleExport}
        onCreate={accountsState.openCreateDialog}
        exportDisabled={
          isLoading ||
          hasError ||
          accountsState.filteredAccounts.length === 0
        }
      />

      {/* Onglets */}
      <FilterTabs
        tabs={accountsState.tabs}
        value={accountsState.activeTab}
        onChange={accountsState.setActiveTab}
        size="large"
      />

      {/* Filtres */}
      <AccountsFilters
        search={accountsState.search}
        onSearchChange={accountsState.setSearch}
        filters={accountsState.filters}
      />

      {/* Filtres actifs */}
      <AccountsActiveFilters
        filters={accountsState.activeFilters}
        onReset={accountsState.resetFilters}
      />

      {/* Résultats */}
      {isLoading ? (
        <PageSkeleton variant="table" rows={6} />
      ) : hasError ? (
        <ErrorState
          title="La liste des comptes n'a pas pu être chargée"
          description="Vos filtres sont conservés. Réessayez ; si le problème persiste, vérifiez votre connexion."
          actionLabel="Réessayer"
          onRetry={handleRetry}
        />
      ) : accountsState.filteredAccounts.length > 0 ? (
        <>
          {/* Nombre de résultats */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-700">
                {accountsState.filteredAccounts.length} comptes
              </span>{" "}
              correspondent · triés par date d’inscription, du plus récent au plus ancien
            </p>
          </div>

          {/* Tableau et barre de sélection */}
          <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">

            {/* Barre de sélection */}
            <SelectionToolbar
              selectedCount={accountsState.selectedAccounts.length}
              itemLabel="compte"
              actions={selectionActions}
              onDeselect={accountsState.clearSelection}
            />

            {/* Tableau */}
            <AccountsTable
  columns={columns}
  accounts={accountsState.paginatedAccounts}
  selectedAccounts={accountsState.selectedAccounts}
  onToggleAll={accountsState.toggleAllAccounts}
  onAccountClick={(account) =>
    navigate(`/bcd/accounts/${account.id}`)
  }
/>

            {/* Pagination */}
            <div className="border-t border-gray-200 p-4">
              <Pagination
                currentPage={accountsState.currentPage}
                totalItems={accountsState.filteredAccounts.length}
                pageSize={accountsState.pageSize}
                totalPages={accountsState.totalPages}
                onPageChange={accountsState.setCurrentPage}
              />
            </div>

          </div>
        </>
      ) : (
        /* Aucun résultat */
        <EmptyState
          title={
            accountsState.search.trim()
              ? `Aucun compte ne correspond à « ${accountsState.search} »`
              : "Aucun compte ne correspond aux filtres sélectionnés"
          }
          description="Vérifiez l’orthographe, ou retirez un filtre : la recherche porte sur le nom, l’email et la structure."
          actionLabel="Effacer la recherche"
          actionIcon={<X size={18} />}
          onAction={accountsState.resetFilters}
        />
      )}

      {/* Création d'un compte */}
      <CreateAccountDialog
        open={accountsState.isCreateDialogOpen}
        onClose={accountsState.closeCreateDialog}
      />

    </div>
  );
}
