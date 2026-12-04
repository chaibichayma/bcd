
import { useMemo, useState } from "react";

import { initialRequests } from "../data/requests.data";
import { requestsFilters } from "../data/requests-filters.data";
import type {
  Request,
  RequestCategory,
} from "../types/requests.types";

export function useRequests() {
  const [requests] = useState<Request[]>(initialRequests);

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sorting, setSorting] = useState("oldest");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  // ==========================================
  // TABS
  // ==========================================

  const tabs = useMemo(
    () => [
      {
        label: `Toutes ${requests.filter((r) => r.status !== "decided").length}`,
        value: "all",
      },
      {
        label: `Vérification ${requests.filter((r) => r.category === "verification" && r.status !== "decided").length}`,
        value: "verification",
      },
      {
        label: `Affiliation ${requests.filter((r) => r.category === "affiliation" && r.status !== "decided").length}`,
        value: "affiliation",
      },
      {
        label: `Décidées ${requests.filter((r) => r.status === "decided").length}`,
        value: "decided",
      },
    ],
    [requests]
  );

  // ==========================================
  // FILTERED REQUESTS
  // ==========================================

  const filteredRequests = useMemo(() => {
    const result = requests.filter((request) => {
      const matchesTab =
        activeTab === "all"
          ? request.status !== "decided"
          : activeTab === "decided"
            ? request.status === "decided"
            : request.category === (activeTab as RequestCategory) &&
              request.status !== "decided";

      const matchesSearch = [
        request.name,
        request.description,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesStatus = !status || request.status === status;

      return matchesTab && matchesSearch && matchesStatus;
    });

    return [...result].sort((a, b) => {
      if (sorting === "newest") {
        return b.id - a.id;
      }

      return a.id - b.id;
    });
  }, [requests, activeTab, search, status, sorting]);

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / pageSize)
  );

  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // ==========================================
  // TAB CHANGE
  // ==========================================

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setCurrentPage(1);
    setStatus("");
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // ==========================================
  // STATUS FILTER
  // ==========================================

  const handleStatusChange = (value: string) => {
    setStatus(value);
    setCurrentPage(1);
  };

  // ==========================================
  // SORTING
  // ==========================================

  const handleSortingChange = (value: string) => {
    setSorting(value);
    setCurrentPage(1);
  };

  // ==========================================
  // RESET FILTERS
  // ==========================================

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setSorting("oldest");
    setActiveTab("all");
    setCurrentPage(1);
  };

  // ==========================================
  // FILTER CONFIGURATION
  // ==========================================

  const filters = [
    {
      id: "status",
      value: status,
      placeholder: "Tous les statuts",
      options: requestsFilters.statuses.filter(
        (option) => option.value !== ""
      ),
      onChange: handleStatusChange,
    },
    {
      id: "sorting",
      value: sorting,
      placeholder: "Trier par",
      options: requestsFilters.sorting,
      onChange: handleSortingChange,
    },
  ];

  // ==========================================
  // RETURN
  // ==========================================

  return {
    requests,

    // Onglets
    tabs,
    activeTab,
    setActiveTab: handleTabChange,

    // Recherche
    search,
    setSearch: handleSearchChange,

    // Filtres
    status,
    setStatus: handleStatusChange,
    filters,
    resetFilters,

    // Résultats
    filteredRequests,
    paginatedRequests,

    // Pagination
    currentPage,
    setCurrentPage,
    pageSize,
    totalPages,
  };
}
