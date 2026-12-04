
import type { ExportRecord } from "../types/exports.types";

export const exportDataOptions = [
  { label: "Participants d’un événement", value: "participants" },
  { label: "Comptes", value: "accounts" },
  { label: "Structures", value: "structures" },
  { label: "Journal d’activité", value: "activity" },
];

export const exportFormatOptions = [
  { label: "CSV", value: "csv" },
  { label: "Excel (.xlsx)", value: "excel" },
];

export const initialExports: ExportRecord[] = [
  {
    id: 1,
    name: "Comptes, inscrits sur 30 jours",
    details: "Excel · sans champs privés",
    rows: 312,
    createdBy: "Patti Smyth",
    status: "ready",
    expiration: "8 nov.",
    format: "Excel",
  },
  {
    id: 2,
    name: "Participants du Forum, acceptés",
    details: "Excel · avec champs privés",
    rows: 184,
    createdBy: "Carlos Santanna",
    status: "ready",
    expiration: "6 nov.",
    format: "Excel",
  },
  {
    id: 3,
    name: "Journal d’activité, octobre",
    details: "CSV",
    rows: 5412,
    createdBy: "Patti Smyth",
    status: "processing",
    format: "CSV",
  },
  {
    id: 4,
    name: "Structures vérifiées",
    details: "Excel",
    rows: 526,
    createdBy: "Lou Reid",
    status: "expired",
    format: "Excel",
  },
];
