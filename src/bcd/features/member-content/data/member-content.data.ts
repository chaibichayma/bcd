
import type {
  MemberContent,
  ContentCategory,
  RequestType,
} from "../types/member-content.types";

export const initialMemberContents: MemberContent[] = [
  {
    id: 1,
    title: "Huile d’olive aromatisée, coffret 3 × 25 cl",
    category: "product",
    categoryLabel: "Produit",
    author: "Sahel Agri Coop",
    requestType: "new",
    requestLabel: "Nouvelle publication",
    received: "il y a 2 h",
  },
  {
    id: 2,
    title: "Conditionnement sous marque distributeur",
    category: "service",
    categoryLabel: "Service",
    author: "Sahel Agri Coop",
    requestType: "modification",
    requestLabel: "Modification",
    requestDescription: "La version validée reste en ligne",
    received: "hier",
  },
  {
    id: 3,
    title: "Rencontre des oléiculteurs du Sahel",
    category: "event",
    categoryLabel: "Événement Agenda",
    author: "Sahel Agri Coop",
    requestType: "new",
    requestLabel: "Nouvelle publication",
    received: "hier",
  },
  {
    id: 4,
    title: "Diagnostic export en dix jours",
    category: "service",
    categoryLabel: "Service",
    author: "Nina Simon, experte",
    requestType: "modification",
    requestLabel: "Modification",
    received: "30 oct.",
  },
  {
    id: 5,
    title: "Huile d’olive en vrac, citerne 20 t",
    category: "product",
    categoryLabel: "Produit",
    author: "Sahel Agri Coop",
    requestType: "republication",
    requestLabel: "Remise en ligne demandée après masquage",
    received: "29 oct.",
  },
  {
    id: 6,
    title: "Appel à consultants : étude de marché Golfe",
    category: "opportunity",
    categoryLabel: "Appel à consultants",
    author: "Office méditerranéen des PME",
    requestType: "new",
    requestLabel: "Nouvelle publication",
    received: "28 oct.",
  },
  {
    id: 7,
    title: "Présentation de la coopérative",
    category: "structure",
    categoryLabel: "Structure",
    author: "Sahel Agri Coop",
    requestType: "modification",
    requestLabel: "Modification",
    received: "27 oct.",
  },
  {
    id: 8,
    title: "Profil expert en export agroalimentaire",
    category: "expert",
    categoryLabel: "Expert",
    author: "Nina Simon",
    requestType: "new",
    requestLabel: "Nouvelle publication",
    received: "26 oct.",
  },
  {
    id: 9,
    title: "Huile d’olive biologique",
    category: "product",
    categoryLabel: "Produit",
    author: "Sahel Agri Coop",
    requestType: "new",
    requestLabel: "Nouvelle publication",
    received: "25 oct.",
  },
  {
    id: 10,
    title: "Opportunité de partenariat agricole",
    category: "opportunity",
    categoryLabel: "Opportunité",
    author: "Office méditerranéen des PME",
    requestType: "modification",
    requestLabel: "Modification",
    received: "24 oct.",
  },
  {
    id: 11,
    title: "Forum régional de l’agriculture",
    category: "event",
    categoryLabel: "Événement Agenda",
    author: "Sahel Agri Coop",
    requestType: "new",
    requestLabel: "Nouvelle publication",
    received: "23 oct.",
  },
];

export const memberContentCounts = {
  all: 11,
  structure: 1284,
  expert: 642,
  productsServices: 1118,
  opportunity: 214,
  event: 87,
};

export const memberContentCategoryOptions = [
  { label: "Tous les types", value: "all" },
  { label: "Produit", value: "product" },
  { label: "Service", value: "service" },
  { label: "Structure", value: "structure" },
  { label: "Expert", value: "expert" },
  { label: "Opportunité", value: "opportunity" },
  { label: "Événement Agenda", value: "event" },
];

export const memberContentRequestOptions = [
  { label: "Toutes", value: "all" },
  { label: "Nouvelle publication", value: "new" },
  { label: "Modification", value: "modification" },
  { label: "Remise en ligne", value: "republication" },
];

export const requestTypeStyles: Record<RequestType, string> = {
  new: "bg-[#FFF5DF] text-[#856315]",
  modification: "bg-[#EAF1FB] text-[#303A75]",
  republication: "bg-[#EEF1F6] text-[#596579]",
};

export const requestTypeIcons: Record<RequestType, "hourglass" | "info" | "pencil"> = {
  new: "hourglass",
  modification: "info",
  republication: "pencil",
};
