
export interface EventSession {
  id: number;
  day: string;
  hours: string;
  format: string;
  duration: string;
  roomsTables: string;
  rooms: number | null;
  slots: number;
  appointments: number;
  hasRoomWarning?: boolean;
}

export const initialSessions: EventSession[] = [
  {
    id: 1,
    day: "Sam. 14 nov.",
    hours: "9 h 00 – 12 h 30",
    format: "En salle",
    duration: "25 + 5 min",
    roomsTables: "2 × 30\ntables 1 à 60",
    rooms: null,
    slots: 7,
    appointments: 420,
  },
  {
    id: 2,
    day: "Sam. 14 nov.",
    hours: "14 h 00 – 17 h 30",
    format: "Hybride",
    duration: "25 + 5 min",
    roomsTables: "2 × 30\ntables 1 à 60",
    rooms: 20,
    slots: 7,
    appointments: 560,
  },
  {
    id: 3,
    day: "Dim. 15 nov.",
    hours: "9 h 00 – 12 h 30",
    format: "Hybride",
    duration: "25 + 5 min",
    roomsTables: "2 × 30\ntables 1 à 60",
    rooms: 25,
    slots: 7,
    appointments: 595,
    hasRoomWarning: true,
  },
];

export const sessionsSummary = {
  totalAppointments: 1575,
  slotsPerParticipant: 21,
};

export const sessionsWarning = {
  title: "Rooms insuffisantes dimanche 15 nov., 9 h 00.",
  description:
    "74 participants acceptés préfèrent l'en ligne, soit jusqu'à 37 rendez-vous simultanés pour 25 rooms. Portez les rooms à 37, ou limitez les demandes en ligne à 25 par créneau.",
};
