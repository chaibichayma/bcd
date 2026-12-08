
import type { EventRegistrationQuestion } from "../types/events.types";

export const eventRegistrationQuestions: EventRegistrationQuestion[] = [
  {
    id: 1,
    name: "objectives",
    title: "Objectifs à cocher",
    description:
      "Trouver un distributeur, un fournisseur, un partenaire financier, un expert",
    icon: "target",
  },
  {
    id: 2,
    name: "expectedProfiles",
    title: "Profils attendus",
    description:
      "Producteur, transformateur, acheteur, distributeur, expert",
    icon: "users",
  },
];
