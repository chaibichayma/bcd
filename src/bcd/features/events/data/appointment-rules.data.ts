
export interface AppointmentRule {
  id: string;
  message: string;
}

export const appointmentRules: AppointmentRule[] = [
  {
    id: "request-confirmation",
    message:
      "Une demande ne réserve pas le créneau : la première confirmée des deux côtés l’emporte, les autres sont libérées.",
  },
  {
    id: "appointment-cancellation",
    message:
      "Un rendez-vous confirmé peut être annulé jusqu’au début du créneau.",
  },
  {
    id: "multiple-appointments",
    message:
      "Plusieurs rendez-vous possibles entre deux mêmes personnes, y compris entre collègues.",
  },
];
