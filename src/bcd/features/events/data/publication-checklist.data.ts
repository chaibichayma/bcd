import { ChecklistItem } from "../../../../components/common/checklist-card";

export const publicationChecklist: ChecklistItem[] = [
  {
    id: "french-content",
    label: "Informations générales",
    completed: true,
  },
  {
    id: "english-content",
    label: "Version anglaise des champs publics",
    completed: true,
  },
  {
    id: "sessions",
    label: "Sessions et capacités",
    completed: true,
  },
  {
    id: "registration",
    label: "Jauge et date limite d’inscription",
    completed: true,
  },
  {
    id: "appointments",
    label: "Délais des rendez-vous et rappels",
    completed: false,
  },
  {
    id: "organizer",
    label: "Organisateur",
    completed: false,
  },
  {
    id: "banner",
    label: "Bannière de l’événement",
    completed: false,
  },
];