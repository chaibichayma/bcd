import type { ConversationMessage } from "../components/conversation-section";

export const conversationMessages: ConversationMessage[] = [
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