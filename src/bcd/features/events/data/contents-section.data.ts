
import type { OrganizerItem } from "../components/organizers-section";
import type { SponsorPartnerItem } from "../components/sponsors-partners-section";
import type { EventDocument } from "../components/documents-section";
import type { ProgramDay } from "../components/event-program-section";

export const organizers: OrganizerItem[] = [
  {
    id: 1,
    name: "Sahel Agri Coop",
    role: "Organisateur principal · valide les inscriptions",
  },
  {
    id: 2,
    name: "Office méditerranéen des PME",
    role: "Co-organisateur",
  },
];

export const sponsorsPartners: SponsorPartnerItem[] = [
  {
    id: 1,
    name: "Banque des Deux Rives",
    role: "Sponsor · entité externe, logo téléversé",
  },
  {
    id: 2,
    name: "Consorzio Agrumi Etna",
    role: "Partenaire · structure inscrite",
  },
];

export const documents: EventDocument[] = [
  {
    id: 1,
    title: "Programme détaillé",
    fileName: "programme-forum-2026.pdf",
    size: "640 Ko",
  },
  {
    id: 2,
    title: "Guide du participant",
    fileName: "guide-participant.pdf",
    size: "1,2 Mo",
  },
];

export const programDays: ProgramDay[] = [
  {
    id: "saturday",
    label: "Samedi 14",
    title: "Programme du samedi 14 novembre",
    items: [
      {
        id: 1,
        time: "8 h 30",
        title: "Accueil et retrait des badges · hall principal",
      },
      {
        id: 2,
        time: "8 h 45",
        title: "Ouverture officielle · salle Carthage",
      },
      {
        id: 3,
        time: "9 h 00",
        title: "Rendez-vous B2B, session 1 · espace rencontres, 60 tables",
      },
      {
        id: 4,
        time: "14 h 00",
        title: "Rendez-vous B2B, session 2 · espace rencontres et visioconférence",
      },
    ],
  },
  {
    id: "sunday",
    label: "Dimanche 15",
    title: "Programme du dimanche 15 novembre",
    items: [
      {
        id: 5,
        time: "9 h 00",
        title: "Accueil des participants",
      },
      {
        id: 6,
        time: "10 h 00",
        title: "Conférence et échanges",
      },
    ],
  },
];
