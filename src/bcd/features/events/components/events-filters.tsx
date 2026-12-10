
import { Filters } from "@/components/common/filters";

import type { FilterConfig } from "@/components/common/filters";

interface EventsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  format: string;
  onFormatChange: (value: string) => void;
  year: string;
  onYearChange: (value: string) => void;
}

export function EventsFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  format,
  onFormatChange,
  year,
  onYearChange,
}: EventsFiltersProps) {
  const filters: FilterConfig[] = [
    {
      id: "status",
      value: status,
      placeholder: "Tous les statuts",
      onChange: onStatusChange,
      options: [
        { label: "Tous les statuts", value: "all" },
        { label: "Publié", value: "published" },
        { label: "Brouillon", value: "draft" },
        { label: "Retiré", value: "withdrawn" },
        { label: "Clos", value: "closed" },
      ],
    },
    {
      id: "format",
      value: format,
      placeholder: "Tous les formats",
      onChange: onFormatChange,
      options: [
        { label: "Tous les formats", value: "all" },
        { label: "Hybride", value: "Hybride" },
        { label: "En ligne", value: "En ligne" },
        { label: "En salle", value: "En salle" },
      ],
    },
    {
      id: "year",
      value: year,
      placeholder: "Toutes les années",
      onChange: onYearChange,
      options: [
        { label: "2026 et 2027", value: "all" },
        { label: "2026", value: "2026" },
        { label: "2027", value: "2027" },
      ],
    },
  ];

  return (
    <div className="w-full min-w-0 max-w-full">
      <Filters
        searchValue={search}
        onSearchChange={onSearchChange}
        searchPlaceholder="Titre, organisateur..."
        filters={filters}
        className="mb-4 w-full min-w-0 max-w-full rounded-xl sm:rounded-2xl"
      />
    </div>
  );
}
