
import { Filters } from "@/components/common/filters";
import type { FilterConfig } from "@/components/common/filters";

interface AccountsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  filters: FilterConfig[];
}

export function AccountsFilters({
  search,
  onSearchChange,
  filters,
}: AccountsFiltersProps) {
  return (
    <Filters
      searchValue={search}
      onSearchChange={onSearchChange}
      searchPlaceholder="Nom, email, structure..."
      filters={filters}
    />
  );
}
