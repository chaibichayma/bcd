import type {
  DashboardStat,
  ChartData,
  TrafficSource,
  DeviceData,
  TopPage,
} from "../types/dashboard.types";

// ==========================================
// AUDIENCE STATISTICS
// ==========================================

export const audienceStats: DashboardStat[] = [
  {
    title: "Visites",
    value: "48 210",
    trend: { value: "+9 %", type: "positive" },
  },
  {
    title: "Visiteurs",
    value: "31 870",
    trend: { value: "+7 %", type: "positive" },
  },
  {
    title: "Pages vues",
    value: "162 400",
    trend: { value: "+11 %", type: "positive" },
  },
  {
    title: "Durée moyenne",
    value: "3 min 12",
    trend: { value: "stable", type: "neutral" },
  },
  {
    title: "Inscriptions",
    value: "312",
    trend: { value: "+5 %", type: "positive" },
  },
  {
    title: "Taux d'inscription",
    value: "0,98 %",
    trend: { value: "−0,1 point", type: "negative" },
  },
];

// ==========================================
// VISITS CHART
// ==========================================

export const visitsData: ChartData[] = [
  { month: "déc.", accounts: 32, emails: 25 },
  { month: "janv.", accounts: 35, emails: 26 },
  { month: "févr.", accounts: 36, emails: 27 },
  { month: "mars", accounts: 39, emails: 28 },
  { month: "avr.", accounts: 42, emails: 30 },
  { month: "mai", accounts: 41, emails: 29 },
  { month: "juin", accounts: 38, emails: 28 },
  { month: "juil.", accounts: 35, emails: 26 },
  { month: "août", accounts: 44, emails: 31 },
  { month: "sept.", accounts: 48, emails: 33 },
  { month: "oct.", accounts: 53, emails: 36 },
];

// ==========================================
// TRAFFIC SOURCES
// ==========================================

export const trafficSources: TrafficSource[] = [
  { name: "Recherche", value: 18420 },
  { name: "Accès direct", value: 12110 },
  { name: "Réseaux sociaux", value: 9870 },
  { name: "Sites partenaires", value: 5240 },
  { name: "Emails BCD", value: 2570 },
];

// ==========================================
// DEVICES
// ==========================================

export const devices: DeviceData[] = [
  { name: "Ordinateur", percentage: 58 },
  { name: "Téléphone", percentage: 36 },
  { name: "Tablette", percentage: 6 },
];

// ==========================================
// TOP PAGES
// ==========================================

export const topPages: TopPage[] = [
  {
    id: 1,
    page: "Accueil",
    views: 38120,
    exits: 31,
  },
  {
    id: 2,
    page: "Partenariats, catalogue",
    views: 21540,
    exits: 18,
  },
  {
    id: 3,
    page: "Opportunités",
    views: 16980,
    exits: 22,
  },
  {
    id: 4,
    page: "Forum Agroalimentaire Méditerranée",
    views: 9870,
    exits: 14,
  },
  {
    id: 5,
    page: "Experts, catalogue",
    views: 8310,
    exits: 20,
  },
];