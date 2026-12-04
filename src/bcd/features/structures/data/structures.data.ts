
import {
  Landmark,
  Waves,
  TriangleAlert,
  Hexagon,
  Droplet,
  ArrowUpRight,
  Sun,
} from "lucide-react";

import type {
  OrphanStructure,
  DeletingStructure,
  VigilanceStructure,
} from "../types/structures.types";

export const orphanStructures: OrphanStructure[] = [
  {
    id: 1,
    name: "Tassili Matériaux",
    country: "Algérie",
    cause: "Départ du seul administrateur (compte supprimé à sa demande)",
    since: "24 oct. 2026",
    members: 4,
    icon: Landmark,

    attachedMembers: [
      {
        id: 1,
        name: "Roy Orbisson",
        role: "Directeur commercial",
        attachedSince: "mai 2025",
      },
      {
        id: 2,
        name: "Cyndi Loper",
        role: "Responsable export",
        attachedSince: "févr. 2026",
      },
      {
        id: 3,
        name: "Bob Marli",
        role: "Technicien",
        attachedSince: "août 2026",
      },
      {
        id: 4,
        name: "Gloria Gaynor",
        role: "Assistante",
        attachedSince: "oct. 2026",
      },
    ],
  },
  {
    id: 2,
    name: "Aegean Freight",
    country: "Grèce",
    cause: "Retrait de l’affiliation par l’administrateur",
    since: "24 oct. 2026",
    members: 2,
    icon: Waves,

    attachedMembers: [
      {
        id: 5,
        name: "Alex Morgan",
        role: "Directeur logistique",
        attachedSince: "mars 2025",
      },
      {
        id: 6,
        name: "Emma Watson",
        role: "Responsable export",
        attachedSince: "juin 2026",
      },
    ],
  },
  {
    id: 3,
    name: "Épices du Bardo",
    country: "Tunisie",
    cause: "Compte de l’administrateur suspendu",
    since: "19 oct. 2026",
    members: 1,
    icon: TriangleAlert,

    attachedMembers: [
      {
        id: 7,
        name: "Sami Ben Ali",
        role: "Responsable commercial",
        attachedSince: "janv. 2026",
      },
    ],
  },
];

export const deletingStructures: DeletingStructure[] = [
  {
    id: 1,
    name: "Cèdre Numérique",
    description:
      "Supprimée le 25 octobre par Stevie Wondr, administrateur · retirée du site · annulation possible jusqu’au 24 novembre 2026 par un autre administrateur ou par BCD",
    deadline: "J-23",
  },
];

export const vigilanceStructures: VigilanceStructure[] = [
  {
    id: 1,
    name: "Cèdre Numérique",
    description: "Seul administrateur : Fred Merkury · 6 membres",
    icon: Hexagon,
  },
  {
    id: 2,
    name: "Nile MedTech",
    description: "Seul administrateur : Diana Ros · 3 membres",
    icon: Droplet,
  },
  {
    id: 3,
    name: "Maison de l'Export du Nord",
    description: "Seul administrateur : Marvin Gay · 11 membres",
    icon: ArrowUpRight,
  },
  {
    id: 4,
    name: "Helios Énergie",
    description: "Seul administrateur : Joni Mitchel · 2 membres",
    icon: Sun,
  },
];
