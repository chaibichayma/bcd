
import { useEffect, useMemo, useState } from "react";
import {
  X,
  Check,
  Mail,
  Download,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Pagination } from "@/components/common/pagination";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { PageSkeleton } from "@/components/common/page-skeleton";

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
import { Account } from "../types/accounts.types";

export default function AccountsPage() {
  const accountsState = useAccounts();

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const navigate = useNavigate();

  // SIMULATION DU CHARGEMENT INITIAL
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // RÉESSAYER LE CHARGEMENT
  const handleRetry = () => {
    setIsLoading(true);
    setHasError(false);

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };
  
  const handleCreateAccount = () => {
  navigate("/bcd/accounts/create");
};

const handleEditAccount = (account: Account) => {
  navigate(`/bcd/accounts/${account.id}/edit`, {
    state: { account },
  });
};

  // COLONNES DU TABLEAU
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

  // RÉCUPÉRER LES COMPTES SÉLECTIONNÉS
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

  // ACTIONS DE LA BARRE DE SÉLECTION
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
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <PageHeader
        title="Comptes"
        description="9 310 comptes de personnes et 1 284 structures. Les critères ci-dessous n’existent pas côté public."
      />

      {/* ACTIONS PRINCIPALES */}
      <div className="w-full min-w-0">
        <AccountsActions
          fileInputRef={accountsState.fileInputRef}
          onFileChange={accountsState.handleFileChange}
          onExport={accountsState.handleExport}
          onCreate={handleCreateAccount}
          exportDisabled={
            isLoading ||
            hasError ||
            accountsState.filteredAccounts.length === 0
          }
        />
      </div>

      {/* ONGLETS */}
      <div className="w-full min-w-0">
        <FilterTabs
          tabs={accountsState.tabs}
          value={accountsState.activeTab}
          onChange={accountsState.setActiveTab}
          size="large"
          className="max-w-full"
        />
      </div>

      {/* RECHERCHE ET FILTRES */}
      <div className="w-full min-w-0">
        <AccountsFilters
          search={accountsState.search}
          onSearchChange={accountsState.setSearch}
          filters={accountsState.filters}
        />
      </div>

      {/* FILTRES ACTIFS */}
      <div className="w-full min-w-0">
        <AccountsActiveFilters
          filters={accountsState.activeFilters}
          onReset={accountsState.resetFilters}
        />
      </div>

      {/* CHARGEMENT, ERREUR OU RÉSULTATS */}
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
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* NOMBRE DE RÉSULTATS */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <p className="break-words text-sm text-gray-500">
              <span className="font-bold text-gray-700">
                {accountsState.filteredAccounts.length} comptes
              </span>{" "}
              correspondent · triés par date d’inscription, du plus récent au plus ancien
            </p>
          </div>

          {/* TABLEAU ET BARRE DE SÉLECTION */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">

            {/* BARRE DE SÉLECTION */}
            <div className="w-full min-w-0">
              <SelectionToolbar
                selectedCount={accountsState.selectedAccounts.length}
                itemLabel="compte"
                actions={selectionActions}
                onDeselect={accountsState.clearSelection}
              />
            </div>

            {/* TABLEAU */}
            <div className="w-full min-w-0 overflow-x-auto">
              <AccountsTable
  columns={columns}
  accounts={accountsState.paginatedAccounts}
  selectedAccounts={accountsState.selectedAccounts}
  onToggleAll={accountsState.toggleAllAccounts}
  onAccountClick={(account) =>
    navigate(`/bcd/accounts/${account.id}`)
  }
  onEditAccount={handleEditAccount}
  onDeleteAccount={(account) => {
    console.log("Supprimer le compte :", account);
  }}
/>
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-gray-200 p-3 sm:p-4">
              <Pagination
                currentPage={accountsState.currentPage}
                totalItems={accountsState.filteredAccounts.length}
                pageSize={accountsState.pageSize}
                totalPages={accountsState.totalPages}
                onPageChange={accountsState.setCurrentPage}
              />
            </div>

          </section>
        </div>
      ) : (
        /* AUCUN RÉSULTAT */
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

      {/* CRÉATION D'UN COMPTE */}
      <CreateAccountDialog
        open={accountsState.isCreateDialogOpen}
        onClose={accountsState.closeCreateDialog}
      />

    </div>
  );
}
