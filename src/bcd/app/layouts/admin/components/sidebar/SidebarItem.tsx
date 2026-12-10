
import { NavLink } from "react-router-dom";
import { SidebarBadge } from "./SidebarBadge";
import type { NavigationItem } from "@/bcd/config/navigation.types";

interface SidebarItemProps {
  item: NavigationItem;
  onNavigate?: () => void;
}

export function SidebarItem({ item, onNavigate }: SidebarItemProps) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end
      onClick={onNavigate}
      className={({ isActive }) =>
        `bcd-sidebar-item ${isActive ? "active" : ""}`
      }
    >
      <Icon className="bcd-sidebar-item-icon" size={19} />

      <span className="bcd-sidebar-item-title">
        {item.title}
      </span>

      {item.badge !== undefined && (
        <SidebarBadge count={item.badge} />
      )}
    </NavLink>
  );
}
