
import type { LucideIcon } from "lucide-react";

export type DuplicateTab = "structures" | "accounts";

export interface DuplicateProfile {
  id: number;
  name: string;
  location: string;
  registeredAt: string;
  icon: LucideIcon;
  administrators: string[];
  members: number;
  publications: string;
  verification: string;
}

export interface DuplicateCase {
  id: number;
  title: string;
  description: string;
  left: DuplicateProfile;
  right: DuplicateProfile;
  retainedId: number;
  checklist: string[];
}
