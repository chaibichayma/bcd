import { OrganizationRequest } from "../types/organization-request.types";



export const initialOrganizationRequests: OrganizationRequest[] = [
  {
    id: 1,
    title: "Rencontres des PME tunisiennes",
    organization: "Office méditerranéen des entreprises",
    requester: "Sonia Ben Ali, administratrice",
    objective:
      "Favoriser les échanges entre les petites et moyennes entreprises tunisiennes.",
    format: "Présentiel",
    desiredDates: "Mars 2027, une journée",
    expectedVolume: "80 participants",
    receivedAt: "15 octobre 2026",
    status: "converted",
    icon: "landmark",
    email: "m.gay@maisonexport.exemple",
  phone: "+216 71 000 288",
  },
  {
    id: 2,
    title: "Journées du textile méditerranéen",
    organization: "Maison de l'Export du Nord, Tunisie",
    requester: "Marvin Gay, administrateur · directeur général",
    objective:
      "Mettre en relation 40 ateliers de confection tunisiens avec des donneurs d’ordre italiens, espagnols et français.",
    format: "Hybride",
    desiredDates: "Avril 2027, deux jours",
    expectedVolume: "120 participants, environ 400 rendez-vous",
    receivedAt: "29 octobre 2026",
    status: "pending",
    icon: "network",
    email: "m.gay@maisonexport.exemple",
  phone: "+216 71 000 288",
  },
  {
    id: 3,
    title: "Rencontres de l’économie bleue",
    organization: "Aegean Freight",
    requester: "Freddy Kingue, responsable des partenariats",
    objective:
      "Développer les partenariats entre les acteurs du transport maritime et de l’économie bleue.",
    format: "Présentiel",
    desiredDates: "Mai 2027",
    expectedVolume: "100 participants",
    receivedAt: "2 novembre 2026",
    status: "pending",
    icon: "waves",
  },
  {
    id: 4,
    title: "Salon des matériaux de construction",
    organization: "Tassili Matériaux",
    requester: "Roy Ben Salem, directeur",
    objective:
      "Réunir les professionnels du secteur des matériaux de construction.",
    format: "Présentiel",
    desiredDates: "Juin 2027",
    expectedVolume: "150 participants",
    receivedAt: "5 novembre 2026",
    status: "closed",
    icon: "landmark",
  },
];
