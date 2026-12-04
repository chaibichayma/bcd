
import {
  ChartNoAxesColumn,
  Bell,
  List,
  Users,
  Inbox,
  Building2,
  Upload,
  Download,
  Megaphone,
  Handshake,
  CircleDot,
  Layers,
  Newspaper,
  LayoutGrid,
  FileText,
  Images,
  MessageSquare,
  Mail,
  Send,
  Tags,
  Globe,
  Sun,
  Key,
  CalendarDays,
  Activity,
} from "lucide-react";

import type { NavigationGroup } from "./navigation.types";

export const BCD_NAVIGATION: NavigationGroup[] = [
  {
    title: "Pilotage",
    items: [
      {
        title: "Tableau de bord",
        path: "/bcd/dashboard",
        icon: ChartNoAxesColumn,
      },
      {
        title: "Notifications",
        path: "/bcd/notifications",
        icon: Bell,
        badge: 7,
      },
      {
        title: "Journal d'activité",
        path: "/bcd/activity",
        icon: List,
      },
    ],
  },
  {
    title: "Comptes",
    items: [
      {
        title: "Comptes",
        path: "/bcd/accounts",
        icon: Users,
      },
      {
        title: "Demandes à instruire",
        path: "/bcd/requests",
        icon: Inbox,
        badge: 14,
      },
      {
        title: "Structures à surveiller",
        path: "/bcd/structures",
        icon: Building2,
        badge: 4,
      },
      {
        title: "Doublons",
        path: "/bcd/duplicates",
        icon: Users,
        badge: 2,
      },
      {
        title: "Import en masse",
        path: "/bcd/import",
        icon: Upload,
      },
      {
        title: "Exports",
        path: "/bcd/exports",
        icon: Download,
      },
    ],
  },
  {
    title: "Événements",
    items: [
      {
        title: "Demandes d'organisation",
        path: "/bcd/events/requests",
        icon: Megaphone,
        badge: 2,
      },
      {
        title: "Événements de réseautage",
        path: "/bcd/events/networking",
        icon: Handshake,
      },
      {
        title: "Cockpit du jour J",
        path: "/bcd/events/cockpit",
        icon: CircleDot,
      },
    ],
  },
  {
    title: "Contenus",
    items: [
      {
        title: "Contenus des membres",
        path: "/bcd/member-content",
        icon: Layers,
        badge: 11,
      },
      {
        title: "Actualités et ressources",
        path: "/bcd/news",
        icon: Newspaper,
      },
      {
        title: "Carrousel de l'accueil",
        path: "/bcd/carousel",
        icon: LayoutGrid,
      },
      {
        title: "Pages fixes",
        path: "/bcd/pages",
        icon: FileText,
      },
      {
        title: "Médias",
        path: "/bcd/media",
        icon: Images,
      },
    ],
  },
  {
    title: "Messagerie et contact",
    items: [
      {
        title: "Modération des messages",
        path: "/bcd/messages/moderation",
        icon: MessageSquare,
      },
      {
        title: "Messages de contact",
        path: "/bcd/messages/contact",
        icon: Mail,
        badge: 6,
      },
      {
        title: "Diffusion générale",
        path: "/bcd/messages/broadcast",
        icon: Send,
      },
    ],
  },
  {
    title: "Paramètres",
    items: [
      {
        title: "Référentiels",
        path: "/bcd/settings/referentials",
        icon: Tags,
      },
      {
        title: "Modèles d'emails",
        path: "/bcd/settings/email-templates",
        icon: Mail,
      },
      {
        title: "Référencement",
        path: "/bcd/settings/seo",
        icon: Globe,
      },
      {
        title: "Réglages",
        path: "/bcd/settings/general",
        icon: Sun,
      },
      {
        title: "Administrateurs",
        path: "/bcd/settings/administrators",
        icon: Key,
      },
    ],
  },
];
