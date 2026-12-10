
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
        "grid w-full min-w-0 max-w-full grid-cols-2 gap-2 px-2 sm:px-3 xl:flex xl:flex-wrap xl:items-center xl:px-0",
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
              "w-full min-w-0 max-w-full whitespace-normal break-words rounded-full px-2 py-2 text-center text-xs font-semibold transition-all duration-200 sm:px-3 sm:py-2.5 sm:text-sm xl:w-auto xl:px-5 xl:py-3 xl:text-lg",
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
