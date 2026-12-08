
import type { EmailTemplate } from "../types/email-templates.types";

export const emailTemplates: EmailTemplate[] = [
  // =====================================================
  // COMPTES
  // =====================================================
  {
    id: "confirm-email",
    category: "Comptes",
    title: "Confirmez votre adresse email",
    trigger: "Inscription",
    lastModified: "modifié il y a 3 jours",
    status: "translated",
    subject: "Confirmez votre adresse email",
    message:
      "Bonjour {prénom},\n\nMerci de rejoindre BCD. Veuillez confirmer votre adresse email en cliquant sur le lien ci-dessous.",
    buttonLabel: "Confirmer mon adresse",
    previewTitle: "Confirmez votre adresse email",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Merci de rejoindre BCD. Veuillez confirmer votre adresse email en cliquant sur le bouton ci-dessous.",
    automaticFields: ["{prénom}", "{lien}"],
  },
  {
    id: "reset-password",
    category: "Comptes",
    title: "Réinitialisez votre mot de passe",
    trigger: "Mot de passe oublié",
    lastModified: "modifié 12 oct.",
    status: "translated",
    subject: "Réinitialisez votre mot de passe",
    message:
      "Bonjour {prénom},\n\nVous avez demandé la réinitialisation de votre mot de passe. Cliquez sur le lien ci-dessous pour continuer.",
    buttonLabel: "Réinitialiser mon mot de passe",
    previewTitle: "Réinitialisez votre mot de passe",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Vous avez demandé la réinitialisation de votre mot de passe. Cliquez sur le bouton ci-dessous pour continuer.",
    automaticFields: ["{prénom}", "{lien}"],
  },
  {
    id: "new-email",
    category: "Comptes",
    title: "Confirmez votre nouvelle adresse",
    trigger: "Changement d’email",
    lastModified: "modifié 12 oct.",
    status: "translated",
    subject: "Confirmez votre nouvelle adresse",
    message:
      "Bonjour {prénom},\n\nConfirmez votre nouvelle adresse email en cliquant sur le lien ci-dessous.",
    buttonLabel: "Confirmer mon email",
    previewTitle: "Confirmez votre nouvelle adresse",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Confirmez votre nouvelle adresse email en cliquant sur le bouton ci-dessous.",
    automaticFields: ["{prénom}", "{lien}"],
  },
  {
    id: "imported-account",
    category: "Comptes",
    title: "Votre compte BCD vous attend",
    trigger: "Compte importé : définir son mot de passe",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Votre compte BCD vous attend",
    message:
      "Bonjour {prénom},\n\nVotre compte BCD est prêt. Définissez votre mot de passe pour commencer.",
    buttonLabel: "Activer mon compte",
    previewTitle: "Votre compte BCD vous attend",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre compte BCD est prêt. Définissez votre mot de passe pour commencer.",
    automaticFields: ["{prénom}", "{lien}"],
  },
  {
    id: "structure-invitation",
    category: "Comptes",
    title: "Rejoignez votre structure sur BCD",
    trigger: "Invitation par email (valable 30 jours)",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Rejoignez votre structure sur BCD",
    message:
      "Bonjour {prénom},\n\nVous avez été invité à rejoindre {structure} sur BCD.",
    buttonLabel: "Rejoindre ma structure",
    previewTitle: "Rejoignez votre structure sur BCD",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Vous avez été invité à rejoindre votre structure sur BCD.",
    automaticFields: ["{prénom}", "{structure}", "{lien}"],
  },
  {
    id: "affiliation",
    category: "Comptes",
    title: "Votre demande d'affiliation",
    trigger: "Décision d’affiliation",
    lastModified: "modifié 12 oct.",
    status: "translated",
    subject: "Votre demande d'affiliation",
    message:
      "Bonjour {prénom},\n\nUne décision a été prise concernant votre demande d'affiliation.",
    buttonLabel: "Voir ma demande",
    previewTitle: "Votre demande d'affiliation",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Une décision a été prise concernant votre demande d'affiliation.",
    automaticFields: ["{prénom}", "{lien}"],
  },
  {
    id: "structure-verified",
    category: "Comptes",
    title: "Votre structure est vérifiée",
    trigger: "Vérification accordée",
    lastModified: "modifié 12 oct.",
    status: "translated",
    subject: "Votre structure est vérifiée",
    message:
      "Bonjour {prénom},\n\nVotre structure a été vérifiée avec succès sur BCD.",
    buttonLabel: "Accéder à mon espace",
    previewTitle: "Votre structure est vérifiée",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre structure a été vérifiée avec succès sur BCD.",
    automaticFields: ["{prénom}", "{structure}", "{lien}"],
  },

  // =====================================================
  // PUBLICATIONS
  // =====================================================
  {
    id: "publication-online",
    category: "Publications",
    title: "Votre publication est en ligne",
    trigger: "Validation",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Votre publication est en ligne",
    message:
      "Bonjour {prénom},\n\nVotre publication a été validée et est maintenant en ligne sur BCD.",
    buttonLabel: "Voir ma publication",
    previewTitle: "Votre publication est en ligne",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre publication a été validée et est maintenant visible sur BCD.",
    automaticFields: ["{prénom}", "{lien}", "{publication}"],
  },
  {
    id: "publication-correction",
    category: "Publications",
    title: "Votre publication est à corriger",
    trigger: "Refus avec motif",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Votre publication est à corriger",
    message:
      "Bonjour {prénom},\n\nVotre publication nécessite des corrections avant sa validation.",
    buttonLabel: "Corriger ma publication",
    previewTitle: "Votre publication est à corriger",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre publication nécessite des corrections avant sa validation.",
    automaticFields: ["{prénom}", "{lien}", "{publication}"],
  },
  {
    id: "content-hidden",
    category: "Publications",
    title: "Votre contenu a été masqué",
    trigger: "Modération",
    lastModified: "modifié 3 juin",
    status: "translated",
    subject: "Votre contenu a été masqué",
    message:
      "Bonjour {prénom},\n\nVotre contenu a été masqué à la suite d'une opération de modération.",
    buttonLabel: "Consulter mon contenu",
    previewTitle: "Votre contenu a été masqué",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre contenu a été masqué à la suite d'une opération de modération.",
    automaticFields: ["{prénom}", "{lien}", "{publication}"],
  },
  {
    id: "publication-closing",
    category: "Publications",
    title: "Clôture dans 4 jours",
    trigger: "Opportunité en faveur",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Clôture de votre publication dans 4 jours",
    message:
      "Bonjour {prénom},\n\nLa clôture de votre publication approche. Il reste 4 jours.",
    buttonLabel: "Voir ma publication",
    previewTitle: "Clôture dans 4 jours",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "La clôture de votre publication approche. Il reste 4 jours.",
    automaticFields: ["{prénom}", "{lien}", "{événement}"],
  },

  // =====================================================
  // ÉVÉNEMENTS DE RÉSEAUTAGE
  // =====================================================
  {
    id: "networking-organization",
    category: "Événements de réseautage",
    title: "Votre demande d’organisation",
    trigger: "Décision sur une demande d'organisation",
    lastModified: "modifié 1er oct.",
    status: "translated",
    subject: "Votre demande d’organisation",
    message:
      "Bonjour {prénom},\n\nUne décision a été prise concernant votre demande d'organisation.",
    buttonLabel: "Consulter ma demande",
    previewTitle: "Votre demande d’organisation",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Une décision a été prise concernant votre demande d'organisation.",
    automaticFields: ["{prénom}", "{événement}", "{lien}"],
  },
  {
    id: "networking-registration",
    category: "Événements de réseautage",
    title: "Votre inscription est acceptée",
    trigger: "Décision d'inscription",
    lastModified: "modifié 1er oct.",
    status: "translated",
    subject: "Votre inscription est acceptée",
    message:
      "Bonjour {prénom},\n\nVotre inscription à l'événement a été acceptée.",
    buttonLabel: "Voir l'événement",
    previewTitle: "Votre inscription est acceptée",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre inscription à l'événement a été acceptée.",
    automaticFields: ["{prénom}", "{événement}", "{lien}"],
  },
  {
    id: "networking-cancellation",
    category: "Événements de réseautage",
    title: "Votre participation est annulée",
    trigger: "Annulation de participation",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Votre participation est annulée",
    message:
      "Bonjour {prénom},\n\nVotre participation à l'événement a été annulée.",
    buttonLabel: "Consulter l'événement",
    previewTitle: "Votre participation est annulée",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Votre participation à l'événement a été annulée.",
    automaticFields: ["{prénom}", "{événement}", "{lien}"],
  },
  {
    id: "networking-appointment-request",
    category: "Événements de réseautage",
    title: "Nouvelle demande de rendez-vous",
    trigger: "Demande reçue",
    lastModified: "modifié 2 oct.",
    status: "translated",
    subject: "Nouvelle demande de rendez-vous",
    message:
      "Bonjour {prénom},\n\nVous avez reçu une nouvelle demande de rendez-vous.",
    buttonLabel: "Consulter la demande",
    previewTitle: "Nouvelle demande de rendez-vous",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Vous avez reçu une nouvelle demande de rendez-vous.",
    automaticFields: ["{prénom}", "{interlocuteur}", "{heure}", "{lien_rdv}"],
  },
  {
    id: "networking-response-reminder",
    category: "Événements de réseautage",
    title: "Une demande attend votre réponse",
    trigger: "Relance 24 h avant l'échéance",
    lastModified: "modifié 2 oct.",
    status: "translated",
    subject: "Une demande attend votre réponse",
    message:
      "Bonjour {prénom},\n\nUne demande de rendez-vous attend encore votre réponse.",
    buttonLabel: "Répondre à la demande",
    previewTitle: "Une demande attend votre réponse",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Une demande de rendez-vous attend encore votre réponse.",
    automaticFields: ["{prénom}", "{interlocuteur}", "{lien_rdv}"],
  },

  // =====================================================
  // MESSAGERIE ET RÉSUMÉ
  // =====================================================
  {
    id: "new-message",
    category: "Messagerie et résumé",
    title: "Vous avez un nouveau message",
    trigger: "Message reçu",
    lastModified: "modifié 3 juin",
    status: "translated",
    subject: "Vous avez un nouveau message",
    message:
      "Bonjour {prénom},\n\nVous avez reçu un nouveau message sur BCD.",
    buttonLabel: "Lire le message",
    previewTitle: "Vous avez un nouveau message",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Vous avez reçu un nouveau message sur BCD.",
    automaticFields: ["{prénom}", "{interlocuteur}", "{lien}"],
  },
  {
    id: "weekly-summary",
    category: "Messagerie et résumé",
    title: "Votre résumé de la semaine",
    trigger: "Résumé hebdomadaire",
    lastModified: "modifié 31 oct.",
    status: "translated",
    subject: "Votre résumé de la semaine",
    message:
      "Bonjour {prénom},\n\nVoici votre résumé hebdomadaire de l'activité sur BCD.",
    buttonLabel: "Voir mon espace",
    previewTitle: "Votre résumé de la semaine",
    previewGreeting: "Bonjour Muddy,",
    previewDescription:
      "Voici votre résumé hebdomadaire de l'activité sur BCD.",
    automaticFields: ["{prénom}", "{structure}", "{lien}"],
  },

  
];
