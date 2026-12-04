
import type { FilterConfig } from "@/components/common/filters";

export const accountsFilters = {
  countries: [
    { label: "Tunisie", value: "Tunisie" },
    { label: "France", value: "France" },
    { label: "Italie", value: "Italie" },
    { label: "Maroc", value: "Maroc" },
    { label: "Liban", value: "Liban" },
  ],

  sectors: [
    { label: "Agriculture", value: "agriculture" },
    { label: "Technologie", value: "technology" },
    { label: "Industrie", value: "industry" },
  ],

  statuses: [
    { label: "Actif", value: "active" },
    { label: "Suspendu", value: "suspended" },
    {
      label: "Email non confirmé",
      value: "email_unconfirmed",
    },
  ],

  verifications: [
    { label: "Vérifié", value: "verified" },
    { label: "Non vérifié", value: "unverified" },
    { label: "En instruction", value: "in_progress" },
  ],

  affiliations: [
    { label: "Avec affiliation", value: "with" },
    { label: "Sans affiliation", value: "without" },
  ],

  dates: [
    { label: "30 derniers jours", value: "30days" },
    { label: "Cette année", value: "year" },
  ],

  updates: [
    { label: "Récemment mis à jour", value: "recent" },
    { label: "Anciennement mis à jour", value: "old" },
  ],
};
