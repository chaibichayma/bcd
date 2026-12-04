
import { ArrowUpRight } from "lucide-react";
import type { DuplicateCase } from "../types/duplicates.types";

export const structureDuplicates: DuplicateCase[] = [
  {
    id: 1,
    title: "Atlas Logistique : deux fiches à Tanger",
    description:
      "Choisissez la fiche conservée : son nom, sa vérification et son adresse sont gardés.",
    left: {
      id: 1,
      name: "Atlas Logistique",
      location: "Tanger, Maroc",
      registeredAt: "3 mars 2023",
      icon: ArrowUpRight,
      administrators: ["Bibi King"],
      members: 7,
      publications: "5 produits, 2 opportunités",
      verification: "Vérifiée",
    },
    right: {
      id: 2,
      name: "Atlas Logistique SARL",
      location: "Tanger, Maroc",
      registeredAt: "9 nov. 2026",
      icon: ArrowUpRight,
      administrators: ["Chuck Berri"],
      members: 1,
      publications: "1 produit",
      verification: "Non vérifiée",
    },
    retainedId: 1,
    checklist: [
      "Les membres et administrateurs des deux fiches (3 administrateurs au plus : vous choisissez lesquels)",
      "Les publications, les conversations de la structure et les inscriptions aux événements",
      "Les favoris et l’historique des visites",
      "Les rendez-vous confirmés, sans conflit de créneau",
    ],
  },
];

export const duplicateCounts = {
  structures: 1,
  accounts: 1,
};
