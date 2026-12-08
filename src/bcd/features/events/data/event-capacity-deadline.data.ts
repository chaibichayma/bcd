import { ChecklistItem } from "../../../../components/common/checklist-card";
import type { EventCapacityField } from "../types/events.types";

export const eventCapacityFields: EventCapacityField[] = [
  {
    name: "capacity",
    label: "Jauge",
    type: "number",
    defaultValue: "200",
    required: true,
    description:
      "Au-delà, les demandes restent en attente ; BCD et l’organisateur peuvent accepter au-delà, avec un avertissement.",
  },
  {
    name: "pendingAppointments",
    label: "Demandes de rendez-vous en attente par participant",
    type: "number",
    defaultValue: "20",
    description:
      "Pas de limite de rendez-vous ; ce plafond évite les demandes en masse.",
  },
  {
    name: "registrationDeadline",
    label: "Date limite d’inscription",
    type: "datetime-local",
    defaultValue: "2026-11-07T23:59",
    required: true,
    description:
      "Ferme les nouvelles demandes ; les validations restent possibles.",
  },
];

