
export interface AppointmentReminderField {
  name: string;
  title: string;
  description: string;
  defaultValue: boolean;
}

export const appointmentReminderFields: AppointmentReminderField[] = [
  {
    name: "dayBeforeReminder",
    title: "Rappel la veille",
    description:
      "Récapitulatif de la journée, à 18 h 00 dans le fuseau du participant. Notification et email.",
    defaultValue: true,
  },
  {
    name: "beforeAppointmentReminder",
    title: "Rappel 15 minutes avant",
    description:
      "Accès direct au rendez-vous. Notification et email ; le réglage email du participant est respecté.",
    defaultValue: true,
  },
];
