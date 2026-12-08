
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsNavigationProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export function TabsNavigation({
  tabs,
  activeTab,
  onTabChange,
  className,
}: TabsNavigationProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "rounded-full px-5 py-3 text-lg font-semibold transition-all duration-200",
              isActive
                ? "bg-[#303A75] text-white"
                : "bg-[#E9ECF4] text-[#596579] hover:bg-[#DDE2ED]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
