
import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  title: string;
  path: string;
  icon: LucideIcon;
  badge?: number;
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}
