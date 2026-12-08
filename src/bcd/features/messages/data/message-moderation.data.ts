import type { MessageModerationPageData } from "../types/message-moderation.types";

export const messageModerationData: MessageModerationPageData = {
  title: "Modération des messages",
  description:
    "Il n’existe pas de signalement par les membres : la modération se fait à l’initiative de BCD, après coup.",
  alertTitle: "Accès sensible.",
  alertDescription:
    "Les conversations sont privées. Ne les ouvrez que pour traiter un problème signalé hors plateforme ; votre motif et chaque consultation sont inscrits au journal à votre nom.",
};


import type { ConversationMessage } from "../types/message-moderation.types";

export const initialConversationMessages: ConversationMessage[] = [
  {
    id: 1,
    sender: "Helios Énergie",
    content:
      "Bonjour, merci pour votre intérêt. Nos panneaux sont disponibles à partir de 500 unités.",
    date: "28 oct., 10 h 12",
    variant: "received",
  },
  {
    id: 2,
    sender: "Kurt Cobain",
    content:
      "Parfait. Payez d’abord 30 % sur ce compte personnel et je vous garantis la commande : IBAN FR76 ...",
    date: "28 oct., 10 h 40",
    variant: "sent",
    canDelete: true,
  },
  {
    id: 3,
    sender: "Helios Énergie",
    content:
      "Nous ne versons jamais d’acompte à un particulier. Pouvez-vous passer par votre société ?",
    date: "28 oct., 11 h 02",
    variant: "received",
  },
];

import type { MessageContextData } from "../types/message-moderation.types";

export const messageContextData: MessageContextData = {
  exchangeStart: "28 octobre 2026",
  messageCount: 14,
  firstParticipant: "Kurt Cobain",
  firstParticipantStatus: "suspended",
  firstParticipantStatusLabel: "Suspendu",
  secondParticipant: "Helios Énergie",
  secondParticipantStatus: "active",
  secondParticipantStatusLabel: "Actif",
  context:
    "Signalement concernant un échange suspect avec une demande de paiement sur un compte personnel.",
};
