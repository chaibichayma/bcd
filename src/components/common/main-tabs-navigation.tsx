
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MainTab {
  label: string;
  value: string;
  icon: LucideIcon;
  to: string;
}

interface MainTabsNavigationProps {
  tabs: MainTab[];
  activeTab: string;
  onTabChange: (value: string) => void;
  className?: string;
}

export function MainTabsNavigation({
  tabs,
  activeTab,
  onTabChange,
  className,
}: MainTabsNavigationProps) {
  return (
    <nav
      aria-label="Navigation principale"
      className={cn(
        "grid w-full min-w-0 max-w-full grid-cols-2 gap-2 border-b border-[#DDE3ED] px-2 sm:px-3 xl:flex xl:items-center xl:gap-1 xl:px-0",
        className
      )}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onTabChange(tab.value)}
            className={cn(
              "relative flex w-full min-w-0 max-w-full items-center justify-center gap-2 rounded-t-lg border-b-2 px-2 py-3 text-center text-sm font-semibold transition-colors sm:px-3 sm:text-base xl:mb-[-1px] xl:w-auto xl:justify-start xl:rounded-none xl:px-5 xl:py-4 xl:text-lg",
              isActive
                ? "border-[#781C1C] text-[#781C1C]"
                : "border-transparent text-[#596579] hover:text-[#781C1C]"
            )}
          >
            <Icon size={18} className="shrink-0 sm:size-5" />
            <span className="min-w-0 break-words">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
