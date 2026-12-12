
import type { FixedPage } from "../types/pages.types";

export const initialFixedPages: FixedPage[] = [
  {
    id: 1,
    title: "À propos",
    slug: "/a-propos",
    locations: ["Menu principal", "Pied de page"],
    status: "published",
    modifiedAt: "28 oct. 2026",
  },
  {
    id: 2,
    title: "Contact",
    slug: "/contact",
    locations: ["Barre supérieure", "Pied de page"],
    status: "published",
    modifiedAt: "12 sept. 2026",
  },
  {
    id: 3,
    title: "Mentions légales",
    slug: "/mentions-legales",
    locations: ["Pied de page"],
    status: "published",
    modifiedAt: "3 juin 2026",
  },
  {
    id: 4,
    title: "Politique de confidentialité",
    slug: "/confidentialite",
    locations: ["Pied de page", "Bandeau cookies"],
    status: "published",
    modifiedAt: "3 juin 2026",
  },
  {
    id: 5,
    title: "Conditions d’utilisation",
    slug: "/conditions",
    locations: ["Pied de page", "Inscription"],
    status: "published",
    modifiedAt: "30 oct. 2026",
  },
  {
    id: 6,
    title: "Questions fréquentes",
    slug: "/questions-frequentes",
    locations: ["Pied de page"],
    status: "published",
    modifiedAt: "19 nov. 2026",
  },
];
