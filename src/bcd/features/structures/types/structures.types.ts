
import type { LucideIcon } from "lucide-react";

// Membres rattachés à une structure
export interface AttachedMember {
  id: number;
  name: string;
  role: string;
  attachedSince: string;
}

// Structures orphelines
export interface OrphanStructure {
  id: number;
  name: string;
  country: string;
  cause: string;
  since: string;
  members: number;
  icon: LucideIcon;
  attachedMembers: AttachedMember[];
}

// Structures en cours de suppression
export interface DeletingStructure {
  id: number;
  name: string;
  description: string;
  deadline: string;
}

// Structures sous vigilance
export interface VigilanceStructure {
  id: number;
  name: string;
  description: string;
  icon: LucideIcon;
}
