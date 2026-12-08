
import type { SeoRedirect } from "../types/seo-redirect.types";

export const seoRedirects: SeoRedirect[] = [
  {
    id: "1",
    oldUrl: "/evenements/forum-2026",
    newUrl: "/matchmaking-events/forum-agroalimentaire-mediterranee-2026",
    origin: "Automatique",
    visits: 412,
  },
  {
    id: "2",
    oldUrl: "/partenaires",
    newUrl: "/structures",
    origin: "Manuelle",
    visits: 1080,
  },
  {
    id: "3",
    oldUrl: "/b2b",
    newUrl: "/matchmaking-events",
    origin: "Manuelle",
    visits: 209,
  },
];
