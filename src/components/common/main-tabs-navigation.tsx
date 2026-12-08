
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
        "flex items-center gap-1 border-b border-[#DDE3ED]",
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
              "relative flex items-center gap-2 whitespace-nowrap",
              "px-5 py-4 text-lg font-semibold transition-colors",
              "border-b-2 -mb-px",
              isActive
                ? "border-[#781C1C] text-[#781C1C]"
                : "border-transparent text-[#596579] hover:text-[#781C1C]"
            )}
          >
            <Icon size={19} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
