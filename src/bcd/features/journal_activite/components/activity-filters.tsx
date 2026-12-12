
import {
  Filters,
  type FilterConfig,
} from "@/components/common/filters";

import type { SelectOption } from "@/components/common/select-field";

import {
  activityDomainOptions,
  activityTypeOptions,
  activityAuthorOptions,
  activityPeriodOptions,
} from "../data/activity.data";

interface ActivityFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  author: string;
  onAuthorChange: (value: string) => void;
  domain: string;
  onDomainChange: (value: string) => void;
  type: string;
  onTypeChange: (value: string) => void;
  period: string;
  onPeriodChange: (value: string) => void;
}

export function ActivityFilters({
  search,
  onSearchChange,
  author,
  onAuthorChange,
  domain,
  onDomainChange,
  type,
  onTypeChange,
  period,
  onPeriodChange,
}: ActivityFiltersProps) {
  const filters: FilterConfig[] = [
    {
      id: "author",
      value: author,
      placeholder: "Tous les administrateurs",
      options: activityAuthorOptions as SelectOption[],
      onChange: onAuthorChange,
      className: "w-full min-w-0 sm:min-w-[180px]",
    },
    {
      id: "domain",
      value: domain,
      placeholder: "Tous les domaines",
      options: activityDomainOptions as SelectOption[],
      onChange: onDomainChange,
      className: "w-full min-w-0 sm:min-w-[180px]",
    },
    {
      id: "type",
      value: type,
      placeholder: "Tous les types",
      options: activityTypeOptions as SelectOption[],
      onChange: onTypeChange,
      className: "w-full min-w-0 sm:min-w-[180px]",
    },
    {
      id: "period",
      value: period,
      placeholder: "Période",
      options: activityPeriodOptions as SelectOption[],
      onChange: onPeriodChange,
      className: "w-full min-w-0 sm:min-w-[180px]",
    },
  ];

  return (
    <div className="w-full min-w-0">
      <Filters
        searchValue={search}
        onSearchChange={onSearchChange}
        searchPlaceholder="Cible, action..."
        filters={filters}
        className="w-full min-w-0 grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-4"
      />
    </div>
  );
}
