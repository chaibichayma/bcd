
import { useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { initialAccounts } from "../data/accounts.data";
import { accountsFilters } from "../data/accounts-filters.data";
import type { Account } from "../types/accounts.types";
import { exportAccounts } from "../utils/accounts-export";

export function useAccounts() {
  const [accounts] = useState<Account[]>(initialAccounts);

  const [activeTab, setActiveTab] = useState("members");

  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [sector, setSector] = useState("");
  const [status, setStatus] = useState("");
  const [verification, setVerification] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [date, setDate] = useState("");
  const [updated, setUpdated] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAccounts, setSelectedAccounts] = useState<number[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const pageSize = 25;

  // ==========================================
  // TABS
  // ==========================================

  const tabs = [
    { label: "Membres  8 668", value: "members" },
    { label: "Experts  642", value: "experts" },
    { label: "Structures  1 284", value: "structures" },
  ];

  // ==========================================
  // FILTERED ACCOUNTS
  // ==========================================

  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      const matchesTab =
        activeTab === "members"
          ? account.type === "Membre"
          : activeTab === "experts"
            ? account.type === "Expert" || account.type === "Experte"
            : activeTab === "structures"
              ? account.type === "Structure"
              : false;

      const matchesSearch = [
        account.name,
        account.email,
        account.affiliation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCountry = !country || account.country === country;

      const matchesSector =
        !sector || account.sector === sector;

      const matchesStatus = !status || account.status === status;

      const matchesVerification =
        !verification || account.verification === verification;

      const matchesAffiliation =
        !affiliation ||
        (affiliation === "with"
          ? account.affiliation !== "Aucune"
          : account.affiliation === "Aucune");

      const matchesDate =
        !date ||
        (date === "year" &&
          new Date(account.registeredAt).getFullYear() ===
            new Date().getFullYear()) ||
        (date === "30days" &&
          Date.now() - new Date(account.registeredAt).getTime() <=
            30 * 24 * 60 * 60 * 1000);

      return (
        matchesTab &&
        matchesSearch &&
        matchesCountry &&
        matchesSector &&
        matchesStatus &&
        matchesVerification &&
        matchesAffiliation &&
        matchesDate
      );
    });
  }, [
    accounts,
    activeTab,
    search,
    country,
    sector,
    status,
    verification,
    affiliation,
    date,
  ]);

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAccounts.length / pageSize)
  );

  const paginatedAccounts = filteredAccounts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // ==========================================
  // SELECTION
  // ==========================================

  const toggleAccount = (id: number) => {
    setSelectedAccounts((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleAllAccounts = () => {
    const pageIds = paginatedAccounts.map((account) => account.id);

    const allSelected =
      pageIds.length > 0 &&
      pageIds.every((id) => selectedAccounts.includes(id));

    setSelectedAccounts((previous) =>
      allSelected
        ? previous.filter((id) => !pageIds.includes(id))
        : [...new Set([...previous, ...pageIds])]
    );
  };

  // Désélectionner tous les comptes
  const clearSelection = () => {
    setSelectedAccounts([]);
  };

  // ==========================================
  // FILTER RESET
  // ==========================================

  const resetFilters = () => {
    setSearch("");
    setCountry("");
    setSector("");
    setStatus("");
    setVerification("");
    setAffiliation("");
    setDate("");
    setUpdated("");
    setCurrentPage(1);
  };

  // ==========================================
  // TAB CHANGE
  // ==========================================

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setCurrentPage(1);
    setSelectedAccounts([]);
  };

  // ==========================================
  // IMPORT
  // ==========================================

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    console.log("Fichier sélectionné :", file);

    // À connecter à l'API d'importation.

    event.target.value = "";
  };

  // ==========================================
  // EXPORT
  // ==========================================

  const handleExport = () => {
    exportAccounts(filteredAccounts);
  };

  // ==========================================
  // CREATE ACCOUNT
  // ==========================================

  const openCreateDialog = () => setIsCreateDialogOpen(true);

  const closeCreateDialog = () => setIsCreateDialogOpen(false);

  // ==========================================
  // ACTIVE FILTERS
  // ==========================================

  const activeFilters = [
    country && { id: "country", label: `Pays : ${country}` },

    sector && { id: "sector", label: `Secteur : ${sector}` },

    status && {
      id: "status",
      label: `État : ${
        status === "active"
          ? "Actif"
          : status === "suspended"
            ? "Suspendu"
            : "Email non confirmé"
      }`,
    },

    verification && {
      id: "verification",
      label: `Vérification : ${verification}`,
    },

    affiliation && {
      id: "affiliation",
      label: `Affiliation : ${
        affiliation === "with"
          ? "Avec affiliation"
          : "Sans affiliation"
      }`,
    },

    date && { id: "date", label: `Inscription : ${date}` },

    updated && { id: "updated", label: `Mise à jour : ${updated}` },
  ].filter(
    (filter): filter is { id: string; label: string } => Boolean(filter)
  );

  // ==========================================
  // FILTER OPTIONS
  // ==========================================

  const filters = [
    {
      id: "country",
      value: country,
      placeholder: "Tous les pays",
      onChange: (value: string) => {
        setCountry(value);
        setCurrentPage(1);
      },
      options: accountsFilters.countries,
    },
    {
      id: "sector",
      value: sector,
      placeholder: "Tous les secteurs",
      onChange: (value: string) => {
        setSector(value);
        setCurrentPage(1);
      },
      options: accountsFilters.sectors,
    },
    {
      id: "status",
      value: status,
      placeholder: "Tous les états",
      onChange: (value: string) => {
        setStatus(value);
        setCurrentPage(1);
      },
      options: accountsFilters.statuses,
    },
    {
      id: "verification",
      value: verification,
      placeholder: "Vérifiés ou non",
      onChange: (value: string) => {
        setVerification(value);
        setCurrentPage(1);
      },
      options: accountsFilters.verifications,
    },
    {
      id: "affiliation",
      value: affiliation,
      placeholder: "Avec ou sans affiliation",
      onChange: (value: string) => {
        setAffiliation(value);
        setCurrentPage(1);
      },
      options: accountsFilters.affiliations,
    },
    {
      id: "date",
      value: date,
      placeholder: "Toute date",
      onChange: (value: string) => {
        setDate(value);
        setCurrentPage(1);
      },
      options: accountsFilters.dates,
    },
    {
      id: "updated",
      value: updated,
      placeholder: "Toute mise à jour",
      onChange: (value: string) => {
        setUpdated(value);
        setCurrentPage(1);
      },
      options: accountsFilters.updates,
    },
  ];

  // ==========================================
  // RETURN
  // ==========================================

  return {
    accounts,

    tabs,
    activeTab,
    setActiveTab: handleTabChange,

    search,
    setSearch: (value: string) => {
      setSearch(value);
      setCurrentPage(1);
    },

    filters,
    activeFilters,
    resetFilters,

    filteredAccounts,
    paginatedAccounts,

    currentPage,
    setCurrentPage,
    pageSize,
    totalPages,

    // Sélection
    selectedAccounts,
    toggleAccount,
    toggleAllAccounts,
    clearSelection,

    // Import / Export
    fileInputRef,
    handleImport,
    handleFileChange,
    handleExport,

    // Création
    isCreateDialogOpen,
    openCreateDialog,
    closeCreateDialog,
  };
}
