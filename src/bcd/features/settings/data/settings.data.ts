
import {
  Flag,
  List,
  Award,
  Cookie,
  Handshake,
  Video,
  MessageSquare,
  Mail,
  Bell,
} from "lucide-react";

import type {
  SettingsMenuItem,
  PlatformIdentity,
  NavigationSettings,
  PartnersSettings,
  CookieSettings,
} from "../types/settings.types";

// ============================================
// SETTINGS MENU
// ============================================

export const SETTINGS_MENU: SettingsMenuItem[] = [
  { id: "identity", label: "Identité", icon: Flag },
  { id: "navigation", label: "Navigation et pied de page", icon: List },
  { id: "partners", label: "Partenaires et sponsors", icon: Award },
  { id: "cookies", label: "Cookies et données", icon: Cookie },
  { id: "default-events", label: "Événements par défaut", icon: Handshake },
  { id: "video-conference", label: "Visioconférence", icon: Video },
  { id: "messaging", label: "Messagerie", icon: MessageSquare },
  { id: "sender-addresses", label: "Adresses d'envoi", icon: Mail },
  { id: "admin-alerts", label: "Alertes de l'administration", icon: Bell },
];

// ============================================
// IDENTITY SETTINGS
// ============================================

export const INITIAL_IDENTITY: PlatformIdentity = {
  platformName: "Business Country Desk",
  shortName: "BCD",
  owner: "BUSINESSMED",
  contactEmail: "contact@bcd.exemple",
  logo: "/assets/logo-bcd.png",
  savedAt: "28 oct. 2026",
};

// ============================================
// NAVIGATION SETTINGS
// ============================================

export const INITIAL_NAVIGATION: NavigationSettings = {
  items: [
    {
      id: "main-menu",
      title: "Menu principal",
      links: [
        "Accueil",
        "Trouver un partenaire",
        "Marché B2B",
        "Opportunités",
        "Ressources",
        "Actualité",
        "Événements de réseautage",
      ],
    },
    {
      id: "top-bar",
      title: "Barre supérieure",
      links: [
        "À propos",
        "Contact",
        "Langue",
        "Réseaux sociaux",
      ],
    },
    {
      id: "footer-about",
      title: "Pied de page, À propos",
      links: [
        "Qui sommes-nous",
        "Actualités",
        "Nos partenaires",
        "Contact",
      ],
    },
    {
      id: "footer-discover",
      title: "Pied de page, Découvrir",
      links: [
        "Structures",
        "Experts",
        "Marché B2B",
        "Opportunités",
        "Ressources",
      ],
    },
    {
      id: "footer-participate",
      title: "Pied de page, Participer",
      links: [
        "Créer un compte",
        "Se connecter",
        "Événements de réseautage",
        "Agenda",
        "Questions fréquentes",
      ],
    },
    {
      id: "legal-links",
      title: "Liens légaux",
      links: [
        "Mentions légales",
        "Politique de confidentialité",
        "Conditions d’utilisation",
        "Gérer les cookies",
      ],
    },
  ],
  savedAt: "28 oct. 2026",
};

// ============================================
// PARTNERS AND SPONSORS SETTINGS
// ============================================

export const INITIAL_PARTNERS: PartnersSettings = {
  showPartners: true,
  showSponsors: true,

  items: [
    {
      id: "partner-1",
      name: "Partenaire institutionnel 1",
      type: "Partenaire",
      logo: "",
      website: "",
    },
    {
      id: "partner-2",
      name: "Partenaire institutionnel 2",
      type: "Partenaire",
      logo: "",
      website: "",
    },
    {
      id: "sponsor-1",
      name: "Sponsor 1",
      type: "Sponsor",
      logo: "",
      website: "",
    },
    {
      id: "sponsor-2",
      name: "Sponsor 2",
      type: "Sponsor",
      logo: "",
      website: "",
    },
  ],

  savedAt: "28 oct. 2026",
};

// ============================================
// COOKIES AND DATA SETTINGS
// ============================================

export const INITIAL_COOKIES: CookieSettings = {
  analyticsEnabled: true,
  consentDuration: "6-months",
  inactiveAccountRetention: "provider",
  journalRetention: "provider",
  deletedMessageRetention: "provider",
  savedAt: "28 oct. 2026",
};

// Consent duration options
export const CONSENT_DURATION_OPTIONS = [
  { label: "3 mois", value: "3-months" },
  { label: "6 mois", value: "6-months" },
  { label: "12 mois", value: "12-months" },
  { label: "24 mois", value: "24-months" },
];

// Data retention options
export const RETENTION_OPTIONS = [
  { label: "Fixée par le prestataire", value: "provider" },
  { label: "6 mois", value: "6-months" },
  { label: "12 mois", value: "12-months" },
  { label: "24 mois", value: "24-months" },
];

import type { DefaultEventSettings } from "../types/settings.types";

export const INITIAL_DEFAULT_EVENTS: DefaultEventSettings = {
  unansweredRequestReminder: "24-hours",
  requestDeadline: "reservation-closure",
  pendingRequestsLimit: "20",
  defaultTimezone: "Africa/Tunis",
  appointmentDuration: "25",
  appointmentBreak: "5",
  dayBeforeReminder: "18:00",
  appointmentReminder: "15-minutes",
  savedAt: "28 oct. 2026",
};

export const REQUEST_REMINDER_OPTIONS = [
  { label: "12 h avant l’échéance", value: "12-hours" },
  { label: "24 h avant l’échéance", value: "24-hours" },
  { label: "48 h avant l’échéance", value: "48-hours" },
];

export const REQUEST_DEADLINE_OPTIONS = [
  {
    label: "Clôture des réservations, ou 6 h avant le créneau",
    value: "reservation-closure",
  },
  { label: "12 h avant le créneau", value: "12-hours" },
  { label: "24 h avant le créneau", value: "24-hours" },
];

export const TIMEZONE_OPTIONS = [
  { label: "Afrique/Tunis (UTC+1)", value: "Africa/Tunis" },
  { label: "Europe/Paris (UTC+1)", value: "Europe/Paris" },
  { label: "Europe/London (UTC+0)", value: "Europe/London" },
  { label: "UTC", value: "UTC" },
];

export const APPOINTMENT_DURATION_OPTIONS = [
  { label: "15 minutes", value: "15" },
  { label: "20 minutes", value: "20" },
  { label: "25 minutes", value: "25" },
  { label: "30 minutes", value: "30" },
  { label: "45 minutes", value: "45" },
  { label: "60 minutes", value: "60" },
];

export const APPOINTMENT_BREAK_OPTIONS = [
  { label: "Aucune pause", value: "0" },
  { label: "5 minutes", value: "5" },
  { label: "10 minutes", value: "10" },
  { label: "15 minutes", value: "15" },
  { label: "20 minutes", value: "20" },
];

export const DAY_BEFORE_REMINDER_OPTIONS = [
  { label: "09 h 00, heure du participant", value: "09:00" },
  { label: "12 h 00, heure du participant", value: "12:00" },
  { label: "18 h 00, heure du participant", value: "18:00" },
  { label: "20 h 00, heure du participant", value: "20:00" },
];

export const APPOINTMENT_REMINDER_OPTIONS = [
  { label: "5 minutes avant", value: "5-minutes" },
  { label: "10 minutes avant", value: "10-minutes" },
  { label: "15 minutes avant", value: "15-minutes" },
  { label: "30 minutes avant", value: "30-minutes" },
  { label: "1 heure avant", value: "1-hour" },
];

import type { VideoConferenceSettings } from "../types/settings.types";

export const INITIAL_VIDEO_CONFERENCE: VideoConferenceSettings = {
  maxSimultaneousRooms: "30",
  roomOpening: "slot-time",
  supportedBrowsers:
    "Deux dernières versions de Chrome, Edge, Firefox et Safari",
  serviceKey: "",
  savedAt: "28 oct. 2026",
};

export const ROOM_OPENING_OPTIONS = [
  {
    label: "À l’heure du créneau, pas avant",
    value: "slot-time",
  },
  {
    label: "5 minutes avant le créneau",
    value: "5-minutes",
  },
  {
    label: "10 minutes avant le créneau",
    value: "10-minutes",
  },
  {
    label: "15 minutes avant le créneau",
    value: "15-minutes",
  },
];

import type { MessagingSettings } from "../types/settings.types";

export const INITIAL_MESSAGING: MessagingSettings = {
  dailyNewContactsLimit: "5",
  savedAt: "28 oct. 2026",
};

import type { SenderAddressesSettings } from "../types/settings.types";

export const INITIAL_SENDER_ADDRESSES: SenderAddressesSettings = {
  senderEmail: "BCD <notifications@bcd.exemple>",
  replyAddress: "contact@bcd.exemple",
  alertCopy: "admin@bcd.exemple",
  savedAt: "28 oct. 2026",
};

import type { AdminAlertsSettings } from "../types/settings.types";

export const INITIAL_ADMIN_ALERTS: AdminAlertsSettings = {
  emailAlertsEnabled: true,
  dailySummaryEnabled: false,
  savedAt: "28 oct. 2026",
};