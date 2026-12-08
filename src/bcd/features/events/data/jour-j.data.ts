
import type { AttendanceItem } from "@/components/common/attendance-status-grid";
import type { MeetingIncident } from "@/components/common/meeting-incident-card";

export const jourJStats = [
  {
    title: "Rendez-vous en cours",
    value: 61,
    trend: {
      value: "créneau 14 h 30",
      type: "neutral" as const,
    },
  },
  {
    title: "Taux de présence",
    value: "91 %",
    trend: {
      value: "depuis 9 h 00",
      type: "neutral" as const,
    },
  },
  {
    title: "Absences",
    value: 11,
    trend: {
      value: "+3 sur ce créneau",
      type: "negative" as const,
    },
  },
  {
    title: "Rooms actives",
    value: "18 / 20",
    trend: {
      value: "2 libres",
      type: "neutral" as const,
    },
  },
  {
    title: "À traiter",
    value: 3,
    trend: {
      value: "voir ci-contre",
      type: "negative" as const,
    },
  },
];

export const attendanceItems: AttendanceItem[] = [
  { id: 1, number: 1, status: "present" },
  { id: 2, number: 2, status: "present" },
  { id: 3, number: 3, status: "present" },
  { id: 4, number: 4, status: "present" },
  { id: 5, number: 5, status: "present" },
  { id: 6, number: 6, status: "present" },
  { id: 7, number: 7, status: "present" },
  { id: 8, number: 8, status: "present" },
  { id: 9, number: 9, status: "present" },
  { id: 10, number: 10, status: "absent" },
  { id: 11, number: 11, status: "present" },
  { id: 12, number: 12, status: "pending" },
  { id: 13, number: 13, status: "present" },
  { id: 14, number: 14, status: "present" },
  { id: 15, number: 15, status: "free" },
  { id: 16, number: 16, status: "present" },
  { id: 17, number: 17, status: "pending" },
  { id: 18, number: 18, status: "present" },
  { id: 19, number: 19, status: "absent" },
  { id: 20, number: 20, status: "present" },
];

export const onlineIncidents: MeetingIncident[] = [
  {
    id: 1,
    status: "connection-error",
    participants: "Miles Davies ↔ Bibi King",
    room: "room 7",
    description:
      "Le navigateur de Miles Davies n'est pas pris en charge. Il a reçu le lien pour passer sur Chrome ou Edge.",
  },
  {
    id: 2,
    status: "participant-absent",
    participants: "Ella Fitzgerald ↔ Jimi Hendrix",
    room: "room 3",
    description:
      "Ella Fitzgerald attend seule. Jimi Hendrix ne s'est pas connecté.",
    elapsedTime: "6 min",
    contactLabel: "Contacter Jimi Hendrix",
  },
  {
    id: 3,
    status: "poor-quality",
    participants: "Nina Simon ↔ Chuck Berri",
    room: "room 11",
    description:
      "Connexion faible côté Chuck Berri ; la vidéo est coupée, le son passe.",
  },
];
