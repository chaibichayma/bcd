import type { EventValidationOption } from "../types/events.types";

export const eventValidationOptions: EventValidationOption[] = [
  {
    name: "organizerValidation",
    title: "Validation par l’organisateur",
    description:
      "L’administrateur de Sahel Agri Coop peut accepter ou refuser les demandes depuis son espace, comme BCD.",
    defaultValue: true,
  },
  {
    name: "mandatoryAttendance",
    title: "Déclaration de présence obligatoire",
    description:
      "En salle, en ligne ou les deux, pour tout l’événement, avec « Préciser par jour » ; modifiable ensuite.",
    defaultValue: true,
  },
  {
    name: "shareParticipantContact",
    title: "Coordonnées transmises à l’organisateur",
    description:
      "Email et téléphone des participants, visibles et exportables par l’organisateur ; annoncé dans le formulaire d’inscription.",
    defaultValue: true,
  },
];