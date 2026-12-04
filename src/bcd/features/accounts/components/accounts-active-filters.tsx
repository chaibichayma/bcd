
import { AppButton } from "@/components/common/app-button";

interface ActiveFilter {
  id: string;
  label: string;
}

interface AccountsActiveFiltersProps {
  filters: ActiveFilter[];
  onReset: () => void;
}

export function AccountsActiveFilters({
  filters,
  onReset,
}: AccountsActiveFiltersProps) {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-gray-500">
        Filtres actifs :
      </span>

      {filters.map((filter) => (
        <span
          key={filter.id}
          className="rounded-full border border-[#D7E2F1] bg-[#EDF3FC] px-3 py-1.5 text-sm font-semibold text-[#303A75]"
        >
          {filter.label}
        </span>
      ))}

      <AppButton
        buttonType="clear-filters"
        onClick={onReset}
      />
    </div>
  );
}
