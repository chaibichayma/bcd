
import { BCD_NAVIGATION } from "@/bcd/config/navigation.config";
import { SidebarGroup } from "./SidebarGroup";

interface SidebarNavigationProps {
  search: string;
  onNavigate?: () => void;
}

export function SidebarNavigation({
  search,
  onNavigate,
}: SidebarNavigationProps) {
  const filteredGroups = BCD_NAVIGATION
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.title.toLowerCase().includes(search.trim().toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <nav className="bcd-sidebar-navigation">
      {filteredGroups.length > 0 ? (
        filteredGroups.map((group) => (
          <SidebarGroup
            key={group.title}
            group={group}
            onNavigate={onNavigate}
          />
        ))
      ) : (
        <p className="bcd-sidebar-empty">
          Aucun résultat trouvé.
        </p>
      )}
    </nav>
  );
}
