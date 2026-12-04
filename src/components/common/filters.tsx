
import { cn } from "@/lib/utils";
import { SearchField } from "@/components/common/search-field";
import {
  SelectField,
  type SelectOption,
} from "@/components/common/select-field";

export interface FilterConfig {
  id: string;
  value: string;
  placeholder: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
}

interface FiltersProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters: FilterConfig[];
  className?: string;
}

export function Filters({
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Rechercher...",
  filters,
  className,
}: FiltersProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3",
        "rounded-2xl border border-gray-200 bg-white p-4",
        className
      )}
    >
      {onSearchChange && (
        <SearchField
          value={searchValue}
          onChange={onSearchChange}
          placeholder={searchPlaceholder}
          className="min-w-[300px] flex-[2.2]"
        />
      )}

      {filters.map((filter) => (
        <SelectField
          key={filter.id}
          value={filter.value}
          options={filter.options}
          placeholder={filter.placeholder}
          onChange={filter.onChange}
          className={cn(
            "min-w-[180px] flex-1",
            filter.className
          )}
        />
      ))}
    </div>
  );
}
