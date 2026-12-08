import type { ContactMessage } from "../types/contact-messages.types";

export const contactMessages: ContactMessage[] = [
  {
    id: 1,
    initials: "RS",
    sender: "Rania Salah",
    email: "r.salah@exemple.eg",
    subject: "Devenir partenaire de BCD",
    excerpt:
      "Bonjour, notre chambre de commerce souhaiterait figurer parmi les partenaires...",
    content:
      "Bonjour, notre chambre de commerce souhaiterait figurer parmi les partenaires de BCD et relayer vos événements de réseautage auprès de nos 600 entreprises membres. Qui puis-je contacter pour discuter des modalités d'un partenariat ?",
    initialReply:
      "Bonjour Madame Salah, merci pour votre message. Je vous propose un échange la semaine prochaine afin de discuter des possibilités de partenariat.",
    assignedTo: "Personne",
    status: "new",
    receivedAt: "2026-11-01T09:00:00",
    receivedLabel: "il y a 1 h",
    category: "Partenariat",
    history: [
      {
        id: 1,
        title: "Reçu depuis le formulaire de contact",
        description: "Aujourd'hui, 8 h 41 · objet : Partenariat",
      },
    ],
  },
  {
    id: 2,
    initials: "PS",
    sender: "Paul Simone",
    email: "p.simone@exemple.fr",
    subject: "Données personnelles",
    excerpt:
      "Je souhaite connaître les données que vous conservez sur moi...",
    content:
      "Bonjour, je souhaite connaître les données personnelles que vous conservez à mon sujet sur votre plateforme. Pourriez-vous m'indiquer les informations enregistrées ainsi que la procédure à suivre pour demander leur suppression ?",
    initialReply:
      "Bonjour Monsieur Simone, nous avons bien reçu votre demande concernant vos données personnelles. Notre équipe va examiner votre dossier et reviendra vers vous dans les meilleurs délais.",
    assignedTo: "Lou Reid",
    status: "assigned",
    receivedAt: "2026-11-01T07:00:00",
    receivedLabel: "il y a 3 h",
    category: "Données personnelles",
    history: [
      {
        id: 2,
        title: "Reçu depuis le formulaire de contact",
        description: "Aujourd'hui, 8 h 15 · objet : Données personnelles",
      },
      {
        id: 3,
        title: "Attribué à Lou Reid",
        description: "Aujourd'hui, 9 h 10 · prise en charge du message",
      },
    ],
  },
  {
    id: 3,
    initials: "A",
    sender: "Anonyme",
    email: "contact@agence.exemple",
    subject: "Problème avec un membre",
    excerpt:
      "Un membre m’envoie des messages de prospection insistants...",
    content:
      "Bonjour, je souhaite signaler le comportement d'un membre qui m'envoie régulièrement des messages de prospection insistants. Malgré mes demandes d'arrêt, je continue à recevoir ces sollicitations. Pouvez-vous intervenir ?",
    initialReply:
      "Bonjour, merci de nous avoir signalé cette situation. Votre signalement sera transmis à notre équipe de modération pour examen.",
    assignedTo: "Personne",
    status: "new",
    receivedAt: "2026-10-31T10:00:00",
    receivedLabel: "hier",
    category: "Réclamation",
    history: [
      {
        id: 4,
        title: "Reçu depuis le formulaire de contact",
        description: "Hier, 10 h 00 · objet : Réclamation",
      },
    ],
  },
  {
    id: 4,
    initials: "LC",
    sender: "Leonard Cohan",
    email: "l.cohan@exemple.ca",
    subject: "Organiser un événement",
    excerpt:
      "Nous aimerions organiser des rencontres agroalimentaires Canada–Maghreb...",
    content:
      "Bonjour, notre organisation souhaite organiser des rencontres professionnelles autour des échanges agroalimentaires entre le Canada et le Maghreb. Nous aimerions connaître les possibilités de collaboration avec BCD et les conditions pour relayer notre événement.",
    initialReply:
      "Bonjour Monsieur Cohan, merci pour votre intérêt. Nous serions ravis d'étudier votre proposition. Pourriez-vous nous transmettre une présentation de votre événement ?",
    assignedTo: "Carlos Santanna",
    status: "assigned",
    receivedAt: "2026-10-31T08:00:00",
    receivedLabel: "hier",
    category: "Événement",
    history: [
      {
        id: 5,
        title: "Reçu depuis le formulaire de contact",
        description: "Hier, 8 h 00 · objet : Événement",
      },
      {
        id: 6,
        title: "Attribué à Carlos Santanna",
        description: "Hier, 9 h 30 · prise en charge du message",
      },
    ],
  },
  {
    id: 5,
    initials: "JB",
    sender: "Joan Baez",
    email: "j.baez@exemple.es",
    subject: "Question sur un rendez-vous",
    excerpt:
      "Mon rendez-vous de samedi n’apparaît plus dans mon agenda...",
    content:
      "Bonjour, j'avais réservé un rendez-vous pour samedi, mais celui-ci n'apparaît plus dans mon agenda. Pourriez-vous vérifier si ma réservation est toujours confirmée ?",
    initialReply:
      "Bonjour Madame Baez, nous vous confirmons que votre demande a bien été prise en compte. Votre rendez-vous est toujours enregistré dans notre système.",
    assignedTo: "Tina Turnor",
    status: "answered",
    receivedAt: "2026-10-31T07:00:00",
    receivedLabel: "31 oct.",
    category: "Rendez-vous",
    history: [
      {
        id: 7,
        title: "Reçu depuis le formulaire de contact",
        description: "31 oct. · objet : Rendez-vous",
      },
      {
        id: 8,
        title: "Réponse envoyée",
        description: "31 oct. · réponse envoyée par Tina Turnor",
      },
    ],
  },
  {
    id: 6,
    initials: "ML",
    sender: "Marie Laurent",
    email: "marie.laurent@exemple.fr",
    subject: "Demande de renseignements",
    excerpt:
      "Je souhaiterais obtenir davantage d'informations sur vos services...",
    content:
      "Bonjour, je souhaiterais obtenir davantage d'informations sur les services proposés par BCD, notamment les conditions d'accès aux événements et les avantages réservés aux membres.",
    initialReply:
      "Bonjour Madame Laurent, merci pour votre intérêt. Vous trouverez les informations concernant nos services sur notre plateforme. Nous restons à votre disposition pour toute question complémentaire.",
    assignedTo: "Lou Reid",
    status: "assigned",
    receivedAt: "2026-10-30T15:00:00",
    receivedLabel: "30 oct.",
    category: "Renseignements",
    history: [
      {
        id: 9,
        title: "Reçu depuis le formulaire de contact",
        description: "30 oct. · objet : Renseignements",
      },
      {
        id: 10,
        title: "Attribué à Lou Reid",
        description: "30 oct. · message pris en charge",
      },
    ],
  },
  {
    id: 7,
    initials: "AK",
    sender: "Ahmed Karim",
    email: "a.karim@exemple.tn",
    subject: "Inscription à la plateforme",
    excerpt:
      "Je rencontre un problème lors de la création de mon compte...",
    content:
      "Bonjour, je rencontre un problème lors de la création de mon compte sur votre plateforme. Après avoir rempli le formulaire d'inscription, je reçois un message d'erreur et je ne peux pas finaliser mon inscription.",
    initialReply:
      "Bonjour Monsieur Karim, nous vous remercions pour votre signalement. Pourriez-vous nous préciser le message d'erreur affiché afin que notre équipe puisse vous aider ?",
    assignedTo: "Personne",
    status: "new",
    receivedAt: "2026-10-29T11:00:00",
    receivedLabel: "29 oct.",
    category: "Assistance",
    history: [
      {
        id: 11,
        title: "Reçu depuis le formulaire de contact",
        description: "29 oct. · objet : Assistance",
      },
    ],
  },
  {
    id: 8,
    initials: "SB",
    sender: "Sarah Brown",
    email: "s.brown@exemple.com",
    subject: "Partenariat commercial",
    excerpt:
      "Notre entreprise souhaite discuter d'une collaboration...",
    content:
      "Bonjour, notre entreprise souhaite discuter d'une éventuelle collaboration commerciale avec BCD. Nous aimerions échanger avec votre équipe afin de présenter nos activités et explorer les possibilités de partenariat.",
    initialReply:
      "Bonjour Madame Brown, merci pour votre proposition. Nous vous invitons à nous transmettre une présentation de votre entreprise afin que nous puissions étudier votre demande.",
    assignedTo: "Carlos Santanna",
    status: "answered",
    receivedAt: "2026-10-28T09:00:00",
    receivedLabel: "28 oct.",
    category: "Partenariat",
    history: [
      {
        id: 12,
        title: "Reçu depuis le formulaire de contact",
        description: "28 oct. · objet : Partenariat",
      },
      {
        id: 13,
        title: "Réponse envoyée",
        description: "28 oct. · réponse envoyée par Carlos Santanna",
      },
    ],
  },
  {
    id: 9,
    initials: "YM",
    sender: "Youssef Mansour",
    email: "y.mansour@exemple.tn",
    subject: "Modification de mes informations",
    excerpt:
      "Je souhaite mettre à jour les informations de mon profil...",
    content:
      "Bonjour, je souhaite mettre à jour les informations de mon profil, notamment mon adresse email et mon numéro de téléphone. Pourriez-vous m'indiquer comment effectuer ces modifications ?",
    initialReply:
      "Bonjour Monsieur Mansour, vous pouvez modifier vos coordonnées depuis les paramètres de votre compte, dans la rubrique Informations personnelles.",
    assignedTo: "Personne",
    status: "new",
    receivedAt: "2026-10-27T14:00:00",
    receivedLabel: "27 oct.",
    category: "Données personnelles",
    history: [
      {
        id: 14,
        title: "Reçu depuis le formulaire de contact",
        description: "27 oct. · objet : Données personnelles",
      },
    ],
  },
  {
    id: 10,
    initials: "EC",
    sender: "Emma Clarke",
    email: "e.clarke@exemple.co.uk",
    subject: "Question concernant un événement",
    excerpt:
      "Pouvez-vous me confirmer les modalités de participation...",
    content:
      "Bonjour, je souhaiterais obtenir des précisions concernant les modalités de participation à votre prochain événement. L'inscription est-elle ouverte aux personnes qui ne sont pas encore membres de BCD ?",
    initialReply:
      "Bonjour Madame Clarke, certains événements sont ouverts aux non-membres. Les modalités précises sont indiquées sur la page de chaque événement.",
    assignedTo: "Tina Turnor",
    status: "answered",
    receivedAt: "2026-10-26T10:00:00",
    receivedLabel: "26 oct.",
    category: "Événement",
    history: [
      {
        id: 15,
        title: "Reçu depuis le formulaire de contact",
        description: "26 oct. · objet : Événement",
      },
      {
        id: 16,
        title: "Réponse envoyée",
        description: "26 oct. · réponse envoyée par Tina Turnor",
      },
    ],
  },
];