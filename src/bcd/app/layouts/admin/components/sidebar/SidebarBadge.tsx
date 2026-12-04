interface SidebarBadgeProps {
  count: number;
}

export function SidebarBadge({ count }: SidebarBadgeProps) {
  return (
    <span className="bcd-sidebar-badge">
      {count}
    </span>
  );
}