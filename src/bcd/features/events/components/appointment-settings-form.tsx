
import type { ChecklistItem } from "@/components/common/checklist-card";

import { AppointmentDeadlinesSection } from "./appointment-deadlines-section";
import { AppointmentRemindersSection } from "./appointment-reminders-section";
import { AppointmentRulesSection } from "./appointment-rules-section";

import { ChecklistCard } from "@/components/common/checklist-card";
import { InfoNote } from "@/components/common/info-note";
import { EventSaveBar } from "./event-save-bar";

interface AppointmentSettingsFormProps {
  event: {
    status: string;
    organizer?: string;
  };
  publicationChecklist: ChecklistItem[];
  onCancel?: () => void;
  onSave?: () => void;
}

export function AppointmentSettingsForm({
  event,
  publicationChecklist,
  onCancel,
  onSave,
}: AppointmentSettingsFormProps) {
  return (
    <div className="flex w-full min-w-0 max-w-full flex-col gap-5 sm:gap-6">

      {/* Contenu principal */}
      <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">

        {/* Colonne gauche : Paramètres */}
        <div className="flex w-full min-w-0 max-w-full flex-col gap-5 sm:gap-6">
          <AppointmentDeadlinesSection />

          <AppointmentRemindersSection />

          <AppointmentRulesSection />
        </div>

        {/* Colonne droite : Checklist */}
        <div className="w-full min-w-0 max-w-full">
          <ChecklistCard
            title="Prêt à publier"
            items={publicationChecklist}
            footer={
              <div className="w-full min-w-0 break-words">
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
              </div>
            }
          />
        </div>
      </div>

      {/* Barre de sauvegarde */}
      <div className="w-full min-w-0 max-w-full">
        <EventSaveBar
          onCancel={onCancel ?? (() => {})}
          onSave={onSave ?? (() => {})}
        />
      </div>
    </div>
  );
}
