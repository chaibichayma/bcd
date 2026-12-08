
import type { SeoModel } from "../types/seo.types";

export const seoModels: SeoModel[] = [
  {
    id: "structure",
    type: "Structure",
    titleTemplate: "{nom}, {type} en {pays} | BCD",
    urlTemplate: "/structures/{nom}",
    indexed: true,
  },
  {
    id: "expert",
    type: "Expert",
    titleTemplate: "{nom}, {domaine} | BCD",
    urlTemplate: "/experts/{nom}",
    indexed: true,
  },
  {
    id: "product-service",
    type: "Produit ou service",
    titleTemplate: "{nom} par {exposant} | BCD",
    urlTemplate: "/marketplace/{nom}",
    indexed: true,
  },
  {
    id: "opportunity",
    type: "Opportunité",
    titleTemplate: "{intitulé} : opportunité | BCD",
    urlTemplate: "/opportunites/{intitulé}",
    indexed: true,
  },
  {
    id: "networking-event",
    type: "Événement de réseautage",
    titleTemplate: "{titre} {année}, {ville} | BCD",
    urlTemplate: "/matchmaking-events/{titre}-{année}",
    indexed: true,
  },
  {
    id: "news",
    type: "Actualité",
    titleTemplate: "{titre} | BCD",
    urlTemplate: "/actualites/{titre}",
    indexed: true,
  },
  {
    id: "resource",
    type: "Ressource",
    titleTemplate: "{titre} | BCD",
    urlTemplate: "/ressources/{titre}",
    indexed: true,
  },
];

export const seoTabs = [
  { label: "Modèles par type", value: "models" },
  { label: "Redirections 38", value: "redirects" },
  { label: "Plan du site et robots", value: "sitemap" },
];
