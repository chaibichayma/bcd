import type {
  DashboardStat,
  PendingAction,
  ChartData,
  VigilanceItem,
  VerificationData,
  NetworkingDataItem,
} from "../types/dashboard.types";

// ==========================================
// BUSINESS STATISTICS
// ==========================================

export const businessStats: DashboardStat[] = [
  {
    title: "Comptes",
    value: "9 310",
    trend: { value: "+312 ce mois", type: "positive" },
  },
  {
    title: "Structures",
    value: "1 284",
    trend: { value: "+41 ce mois", type: "positive" },
  },
  {
    title: "Experts",
    value: "642",
    trend: { value: "+18 ce mois", type: "positive" },
  },
  {
    title: "Structures et experts vérifiés",
    value: "38 %",
    trend: { value: "+2 points", type: "positive" },
  },
  {
    title: "Contenus publiés",
    value: "2 417",
    trend: { value: "+96 ce mois", type: "positive" },
  },
  {
    title: "Rendez-vous B2B",
    value: "1 036",
    trend: { value: "−4 % sur un an", type: "negative" },
  },
];

// ==========================================
// PENDING ACTIONS
// ==========================================

export const pendingActions: PendingAction[] = [
  {
    title: "Contenus à valider",
    count: 9,
    description: "dont 3 modifications et 2 événements Agenda",
    icon: "layers",
    href: "/contents/validation",
  },
  {
    title: "Remises en ligne demandées",
    count: 2,
    description: "après correction d’un contenu masqué",
    icon: "send",
    href: "/contents/validation",
  },
  {
    title: "Vérifications à instruire",
    count: 11,
    description: "dont 2 badges suspendus après modification",
    icon: "shield-check",
    href: "/requests",
  },
  {
    title: "Messages de contact",
    count: 6,
    description: "dont 2 non attribués",
    icon: "mail",
    href: "/messages",
  },
];

// ==========================================
// REGISTRATIONS CHART
// ==========================================

export const registrationsData: ChartData[] = [
  { month: "déc.", accounts: 180, emails: 120 },
  { month: "janv.", accounts: 210, emails: 135 },
  { month: "févr.", accounts: 195, emails: 130 },
  { month: "mars", accounts: 245, emails: 155 },
  { month: "avr.", accounts: 270, emails: 165 },
  { month: "mai", accounts: 255, emails: 175 },
  { month: "juin", accounts: 235, emails: 160 },
  { month: "juil.", accounts: 215, emails: 150 },
  { month: "août", accounts: 265, emails: 175 },
  { month: "sept.", accounts: 300, emails: 190 },
  { month: "oct.", accounts: 315, emails: 200 },
];

// ==========================================
// ACCOUNT DISTRIBUTION
// ==========================================

export const accountDistribution = [
  { name: "Tunisie", value: 2412 },
  { name: "Maroc", value: 1630 },
  { name: "Italie", value: 1288 },
  { name: "France", value: 1104 },
  { name: "Espagne", value: 917 },
  { name: "Égypte", value: 744 },
  { name: "Autres pays", value: 1215 },
];

// ==========================================
// VIGILANCE ALERTS
// ==========================================

export const businessAlerts: VigilanceItem[] = [
  {
    id: "verification",
    type: "warning",
    title: "11 demandes de vérification et 3 d’affiliation en attente",
    description: "La plus ancienne attend depuis 6 jours.",
    action: "Instruire",
    href: "/bcd/verifications",
  },
  {
    id: "administrators",
    type: "danger",
    title: "3 structures sans administrateur",
    description: "Rattachées au compte de service depuis le 24 octobre.",
    action: "Désigner",
    href: "/bcd/structures",
  },
  {
    id: "emails",
    type: "warning",
    title: "41 comptes n’ont pas confirmé leur email depuis plus de 7 jours",
    description:
      "Ils sont conservés. Relancez-les, activez-les ou supprimez-les à la main.",
    action: "Voir les comptes",
    href: "/bcd/accounts",
  },
  {
    id: "deletion",
    type: "danger",
    title: "1 structure en cours de suppression",
    description:
      "Cèdre Numérique, supprimée par un administrateur le 25 octobre : annulation possible jusqu’au 24 novembre.",
    action: "Voir",
    href: "/bcd/structures",
  },
  {
    id: "forum",
    type: "info",
    title: "Forum Agroalimentaire Méditerranée : 12 inscriptions à valider",
    description: "Date limite d’inscription le 7 novembre.",
    action: "Valider",
    href: "/bcd/events",
  },
  {
    id: "duplicates",
    type: "info",
    title: "2 doublons probables",
    description:
      "Deux fiches « Atlas Logistique » à Tanger ; deux comptes au même nom chez Delta Foods.",
    action: "Comparer",
    href: "/bcd/duplicates",
  },
];

// ==========================================
// VERIFICATION
// ==========================================

export const verificationData: VerificationData[] = [
  { name: "Structures vérifiées", value: 41 },
  { name: "Experts vérifiés", value: 33 },
];

// ==========================================
// NETWORKING EVENTS
// ==========================================

export const networkingData: NetworkingDataItem[] = [
  { name: "Confirmés", value: 1036 },
  { name: "Annulés", value: 142 },
  { name: "Restés en attente", value: 88 },
];