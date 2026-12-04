
import type { ImportRow } from "../types/import.types";

export const initialImportRows: ImportRow[] = [
  {
    id: 1,
    line: 2,
    name: "Médina Textiles",
    email: "leila.k@medinatex.exemple",
    country: "Tunisie",
    status: "ready",
  },
  {
    id: 2,
    line: 3,
    name: "Golfe Conserves",
    email: "contact@golfe.exemple",
    country: "Tunisie",
    status: "ready",
  },
  {
    id: 3,
    line: 4,
    name: "Atlas Logistique",
    email: "b.king@atlaslog.exemple",
    country: "Maroc",
    status: "duplicate",
    message:
      "Cette structure existe déjà : la ligne sera ignorée.",
  },
  {
    id: 4,
    line: 5,
    name: "Oasis Dattes",
    email: "oasis@",
    country: "Tunisie",
    status: "error",
    message:
      "Email invalide : corrigez le fichier ou retirez la ligne.",
  },
  {
    id: 5,
    line: 6,
    name: "Cyrène Huiles",
    email: "info@cyrene.exemple",
    country: "Égypte",
    status: "ready",
  },
];

export const initialImportSummary = {
  read: 128,
  ready: 121,
  duplicates: 5,
  errors: 2,
};
