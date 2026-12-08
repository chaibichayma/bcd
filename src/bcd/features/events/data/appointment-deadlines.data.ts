
import type { SelectOption } from "@/components/common/select-field";

export interface AppointmentDeadlineField {
  name: string;
  label: string;
  type: "datetime-local" | "select";
  required?: boolean;
  description?: string;
  defaultValue?: string;
  options?: SelectOption[];
}

export const appointmentDeadlineFields: AppointmentDeadlineField[] = [
  {
    name: "bookingDeadline",
    label: "Prise de rendez-vous jusqu'au",
    type: "datetime-local",
    required: true,
    description:
      "Ensuite, seule l’administration peut créer un rendez-vous.",
  },
  {
    name: "appointmentDuration",
    label: "Durée d’un rendez-vous",
    type: "select",
    defaultValue: "25",
    description: "Par défaut ; chaque session peut la changer.",
    options: [
      { label: "15 minutes + 5 minutes de pause", value: "15" },
      { label: "20 minutes + 5 minutes de pause", value: "20" },
      { label: "25 minutes + 5 minutes de pause", value: "25" },
      { label: "30 minutes + 5 minutes de pause", value: "30" },
      { label: "45 minutes + 10 minutes de pause", value: "45" },
      { label: "60 minutes + 10 minutes de pause", value: "60" },
    ],
  },
  {
    name: "requestReminder",
    label: "Relance d’une demande sans réponse",
    type: "select",
    defaultValue: "24",
    options: [
      { label: "6 h avant l’échéance", value: "6" },
      { label: "12 h avant l’échéance", value: "12" },
      { label: "24 h avant l’échéance", value: "24" },
      { label: "48 h avant l’échéance", value: "48" },
    ],
  },
  {
    name: "requestExpiry",
    label: "Échéance d’une demande",
    type: "select",
    defaultValue: "6",
    description:
      "La demande expire au premier des deux : clôture des réservations ou ce délai. Les deux personnes sont informées.",
    options: [
      { label: "1 h avant le créneau", value: "1" },
      { label: "3 h avant le créneau", value: "3" },
      { label: "6 h avant le créneau", value: "6" },
      { label: "12 h avant le créneau", value: "12" },
      { label: "24 h avant le créneau", value: "24" },
    ],
  },
];
