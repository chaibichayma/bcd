export type EventStatus =
  | "published"
  | "draft"
  | "withdrawn"
  | "closed";

export type EventFormat =
  | "Hybride"
  | "En ligne"
  | "En salle";

export interface NetworkingEvent {
  id: number;
  title: string;
  day: number;
  month: string;
  dateLabel: string;
  location: string;
  format: EventFormat;
  status: EventStatus;
  registrations: number | null;
  capacity: number | null;
  followUp: string;
  year: number;
  organizer?: string;
  registrationDeadline?: string;

  // Informations supplémentaires
  description?: string;
  country?: string;
  timezone?: string;
  sectors?: string;
  audience?: string;
  media?: EventMedia;
}

export interface EventMedia {
  banner: {
    image: string;
    title: string;
    description: string;
  };

  photo?: {
    image: string;
    title: string;
    description: string;
  };
}

export interface EventSessionFormData {
  startTime: string;
  endTime: string;
  appointmentDuration: number;
  breakDuration: number;
  format: string;
  roomsCount: number | "";
  tablesPerRoom: number | "";
  onlineRooms: number | "";
}

interface DaySummary {
  id: number;
  day: string;
  slotsPerPerson: number;
  possibleAppointments: number;
}

interface EventDaysSummaryProps {
  data: DaySummary[];
}

export interface EventCapacityField {
  name: string;
  label: string;
  type: "number" | "datetime-local";
  defaultValue: string;
  description: string;
  required?: boolean;
}

export interface EventValidationOption {
  name: string;
  title: string;
  description: string;
  defaultValue: boolean;
}

export interface EventRegistrationQuestion {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: "target" | "users";
}


import type { ReactNode } from "react";

export type ParticipantStatus = "pending" | "accepted" | "refused";

export type ParticipantFilter = ParticipantStatus;

export interface ParticipantData {
  id: number;
  name: string;
  role: string;
  organization: string;
  country: string;
  preference: string;
  profileStatus: string;
  objectives: string;
  message: string;
  requestDate: string;
  status: ParticipantStatus;
}

export interface ParticipantProps {
  accepted?: number;
  total?: number;
  pending?: number;
  refused?: number;
  deadline?: string;

  participants?: ParticipantData[];

  onFilterChange?: (filter: ParticipantFilter) => void;

  onAccept?: (participant: ParticipantData) => void;
  onReject?: (participant: ParticipantData) => void;

  onAccountClick?: (participant: ParticipantData) => void;

  onBulkAccept?: (ids: number[]) => void;
  onBulkReject?: (ids: number[]) => void;
}

export interface ParticipantTab {
  label: string;
  value: ParticipantFilter;
}

export interface ParticipantAction {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
}


export type AppointmentStatus =
  | "confirmed"
  | "pending"
  | "cancelled"
  | "expired";

export type AppointmentPresence = "onsite" | "online";

export type AppointmentTab = "all" | "without";

export interface AppointmentParticipant {
  name: string;
  organization: string;
  role: string;
  avatarColor: string;
}

export interface AppointmentData {
  id: number;
  date: string;
  time: string;
  session: string;
  table: string;
  requester: AppointmentParticipant;
  participant: AppointmentParticipant;
  status: AppointmentStatus;
  statusLabel?: string;
  presence: AppointmentPresence;
  createdByBcd?: boolean;
}

