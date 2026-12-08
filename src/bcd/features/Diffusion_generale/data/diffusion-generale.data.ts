
import type { SelectOption } from "@/components/common/select-field";
import type { Language } from "@/components/common/language-switcher";

export const countryOptions: SelectOption[] = [
  { label: "Tous les pays", value: "all" },
  { label: "Tunisie, Maroc, Algérie", value: "maghreb" },
  { label: "Tunisie", value: "tunisia" },
  { label: "Maroc", value: "morocco" },
  { label: "Algérie", value: "algeria" },
  { label: "France", value: "france" },
];

export const sectorOptions: SelectOption[] = [
  { label: "Tous les secteurs", value: "all" },
  { label: "Agroalimentaire", value: "agroalimentaire" },
  { label: "Industrie", value: "industrie" },
  { label: "Technologie", value: "technologie" },
  { label: "Commerce", value: "commerce" },
  { label: "Services", value: "services" },
  { label: "Transport et logistique", value: "logistique" },
];

export const accountTypeOptions: SelectOption[] = [
  { label: "Tous les comptes", value: "all" },
  { label: "Structures et experts", value: "structures" },
  { label: "Entreprises", value: "entreprises" },
  { label: "Experts", value: "experts" },
  { label: "Particuliers", value: "particuliers" },
];

export const initialDiffusionData = {
  language: "fr" as Language,
  countries: "maghreb",
  sector: "agroalimentaire",
  accountType: "structures",
  recipient: "",
  subject: "Nouveau : les Rencontres des PME exportatrices",
  message:
    "Bonjour {prénom},\n\nBCD organise le 11 mars 2027 une journée de rendez-vous en ligne entre PME exportatrices et acheteurs européens. Les inscriptions ouvrent le 15 janvier.",
  privateNotification: true,
  emailNotification: true,
};

export const automaticMessageFields = [
  "{prénom}",
  "{événement}",
  "{lien}",
];
