import type { NavigationGroup } from "@/bcd/config/navigation.types";
import { SidebarItem } from "./SidebarItem";

interface SidebarGroupProps {
  group: NavigationGroup;
}

export function SidebarGroup({ group }: SidebarGroupProps) {
  return (
    <section className="bcd-sidebar-group">
      <h3 className="bcd-sidebar-group-title">
        {group.title}
      </h3>

      <div className="bcd-sidebar-group-items">
        {group.items.map((item) => (
          <SidebarItem key={item.path} item={item} />
        ))}
      </div>
    </section>
  );
}