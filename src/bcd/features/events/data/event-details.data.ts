import {
  Sun,
  Users,
  Handshake,
  Target,
  Send,
  BarChart3,
} from "lucide-react";
import type { TabItem } from "@/components/common/tabs-navigation";

import type { MainTab } from "@/components/common/main-tabs-navigation";

export const eventDetailsTabs: MainTab[] = [
  {
    label: "Configuration",
    value: "configuration",
    icon: Sun,
    to: "configuration",
  },
  {
    label: "Participants",
    value: "participants",
    icon: Users,
    to: "participants",
  },
  {
    label: "Rendez-vous",
    value: "appointments",
    icon: Handshake,
    to: "appointments",
  },
  {
    label: "Jour J",
    value: "event-day",
    icon: Target,
    to: "event-day",
  },
  {
    label: "Messages",
    value: "messages",
    icon: Send,
    to: "messages",
  },
  {
    label: "Statistiques",
    value: "statistics",
    icon: BarChart3,
    to: "statistics",
  },
];



export const eventConfigurationTabs: TabItem[] = [
  {
    id: "informations",
    label: "Informations",
  },
  {
    id: "sessions",
    label: "Sessions & capacités",
  },
  {
    id: "inscriptions",
    label: "Inscriptions",
  },
  {
    id: "rendez-vous",
    label: "Rendez-vous & rappels",
  },
  {
    id: "contenus",
    label: "Contenus",
  },
  {
    id: "referencement",
    label: "Référencement",
  },
];
