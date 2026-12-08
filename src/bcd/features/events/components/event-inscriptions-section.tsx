
import type { ComponentProps } from "react";

import { EventCapacityDeadlineSection } from "./event-capacity-deadline-section";
import { EventValidationSection } from "./event-validation-section";
import { EventRegistrationQuestionsSection } from "./event-registration-questions-section";
import { EventSaveBar } from "./event-save-bar";

import {
  ChecklistCard,
  type ChecklistItem,
} from "@/components/common/checklist-card";
import { InfoNote } from "@/components/common/info-note";

import type { NetworkingEvent, EventRegistrationQuestion } from "../types/events.types";

// Critères de publication pour l'onglet Inscriptions
const publicationChecklist: ChecklistItem[] = [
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

interface EventInscriptionsSectionProps {
  event: NetworkingEvent;
  onCancel?: () => void;
  onSave?: () => void;
  onEditQuestion?: (question: EventRegistrationQuestion) => void;
}

export function EventInscriptionsSection({
  event,
  onCancel,
  onSave,
  onEditQuestion,
}: EventInscriptionsSectionProps) {
  return (
    <div className="space-y-6">
      {/* Contenu principal */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_375px]">

        {/* Colonne gauche */}
        <div className="min-w-0 space-y-6">
          <EventCapacityDeadlineSection />

          <EventValidationSection />

          <EventRegistrationQuestionsSection
            onEditQuestion={onEditQuestion}
          />
        </div>

        {/* Colonne droite : Checklist */}
        <div className="min-w-0">
          <ChecklistCard
            title="Prêt à publier"
            items={publicationChecklist}
            footer={
              <InfoNote
                message={
                  event.status === "published"
                    ? `Publié le 1er octobre 2026${
                        event.organizer
                          ? ` par ${event.organizer}`
                          : ""
                      }. Chaque modification est en ligne dès l’enregistrement.`
                    : "Cet événement n'est pas encore publié."
                }
                variant="default"
              />
            }
          />
        </div>
      </div>

      {/* Barre de sauvegarde */}
      <EventSaveBar
        onCancel={onCancel ?? (() => {})}
        onSave={onSave ?? (() => {})}
      />
    </div>
  );
}
