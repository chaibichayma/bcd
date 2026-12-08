
import type {
  ReferentialItem,
  ReferentialTab,
} from "../types/referentials.types";

export const referentialTabs: ReferentialTab[] = [
  { label: "Pays", value: "countries", count: 249 },
  { label: "Secteurs", value: "sectors", count: 23 },
  { label: "Sous-types de structure", value: "structure-types", count: 10 },
  { label: "Tailles", value: "sizes", count: 4 },
  { label: "Langues", value: "languages", count: 12 },
  { label: "Domaines d’expertise", value: "expertise", count: 14 },
  { label: "Objectifs « Ce que je cherche »", value: "objectives", count: 8 },
  { label: "Types d’opportunité", value: "opportunities", count: 5 },
  { label: "Types de ressource", value: "resources", count: 6 },
  { label: "Types d’événement Agenda", value: "event-types", count: 6 },
  { label: "Objectifs d’un événement", value: "event-objectives", count: 6 },
  { label: "Objets de contact", value: "contact-subjects", count: 7 },
  { label: "Motifs de refus", value: "refusal-reasons", count: 13 },
];

export const structureTypesData: ReferentialItem[] = [
  {
    id: 1,
    label: "Agriculture",
    english: "Agriculture",
    usages: 96,
    active: true,
  },
  {
    id: 2,
    label: "Agroalimentaire",
    english: "Agri-food",
    usages: 318,
    active: true,
  },
  {
    id: 3,
    label: "Oléiculture",
    english: "Olive growing",
    usages: 64,
    active: true,
  },
  {
    id: 4,
    label: "Produits de la mer",
    english: "Seafood",
    usages: 58,
    active: true,
  },
  {
    id: 5,
    label: "Économie bleue",
    english: "Blue economy",
    usages: 54,
    active: true,
  },
  {
    id: 6,
    label: "Énergie",
    english: "Energy",
    usages: 187,
    active: true,
  },
];
