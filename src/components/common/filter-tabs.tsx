
import { cn } from "@/lib/utils";

export interface FilterTabOption<T extends string = string> {
  label: string;
  value: T;
}

interface FilterTabsProps<T extends string> {
  tabs: FilterTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: "compact" | "large";
  className?: string;
}

export function FilterTabs<T extends string>({
  tabs,
  value,
  onChange,
  size = "compact",
  className,
}: FilterTabsProps<T>) {
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#E8ECF4] p-1",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChange(tab.value)}
          aria-pressed={value === tab.value}
          className={cn(
            "rounded-lg font-semibold transition-all duration-200",
            size === "compact"
  ? "px-5 py-2.5 text-lg"
  : "px-6 py-3 text-lg",
            value === tab.value
              ? "bg-white text-[#303A75] shadow-sm font-bold"
              : "text-gray-700 hover:bg-white/60"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
