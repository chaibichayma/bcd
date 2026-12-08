
import type { MediaItem } from "../types/media.types";

export const mediaItems: MediaItem[] = [
  {
    id: 1,
    name: "forum-2026-hero.jpg",
    type: "image",
    dimensions: "2 400 × 1 000",
    category: "Carrousel, événement",
    image: "/media/images/forum-2026-hero.jpg",
    date: "2026-10-01",
  },
  {
    id: 2,
    name: "valence-salle.jpg",
    type: "image",
    dimensions: "1 920 × 1 080",
    category: "Actualité",
    image: "/media/images/valence-salle.jpg",
    date: "2026-10-02",
  },
  {
    id: 3,
    name: "programme-forum-2026.pdf",
    type: "pdf",
    size: "640 Ko",
    category: "Événement",
    date: "2026-10-03",
  },
  {
    id: 4,
    name: "logo-banque-deux.png",
    type: "logo",
    dimensions: "600 × 600",
    category: "Sponsor",
    date: "2026-10-04",
  },
  {
    id: 5,
    name: "atelier-textile.jpg",
    type: "image",
    dimensions: "1 600 × 1 200",
    category: "Non utilisée",
    image: "/media/images/atelier-textile.jpg",
    date: "2026-10-05",
  },
  {
    id: 6,
    name: "guide-export-ue.pdf",
    type: "pdf",
    size: "2,4 Mo",
    category: "Ressource",
    date: "2026-10-06",
  },
  {
    id: 7,
    name: "port-rades.jpg",
    type: "image",
    dimensions: "1 920 × 1 280",
    category: "Actualité",
    image: "/media/images/port-rades.jpg",
    date: "2026-10-07",
  },
  {
    id: 8,
    name: "brochure-delta-food.pdf",
    type: "document",
    size: "2,4 Mo",
    category: "Ressource",
    date: "2026-10-08",
  },
];

export const mediaViewTabs = [
  { label: "Vignettes", value: "grid" },
  { label: "Liste", value: "list" },
] as const;

export const mediaTypeOptions = [
  { label: "Tous les types", value: "all" },
  { label: "Images", value: "image" },
  { label: "PDF", value: "pdf" },
  { label: "Logos", value: "logo" },
  { label: "Documents", value: "document" },
];

export const mediaCategoryOptions = [
  { label: "Toutes", value: "all" },
  { label: "Carrousel, événement", value: "Carrousel, événement" },
  { label: "Actualité", value: "Actualité" },
  { label: "Événement", value: "Événement" },
  { label: "Sponsor", value: "Sponsor" },
  { label: "Ressource", value: "Ressource" },
  { label: "Non utilisée", value: "Non utilisée" },
];

export const mediaDateOptions = [
  { label: "Toute date", value: "all" },
  { label: "Plus récents", value: "recent" },
  { label: "Plus anciens", value: "oldest" },
];
