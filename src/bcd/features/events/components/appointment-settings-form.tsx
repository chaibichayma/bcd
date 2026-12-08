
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
    <div className="space-y-6">
      {/* Contenu principal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">

        {/* Colonne gauche : Paramètres */}
        <div className="min-w-0 space-y-6">
          <AppointmentDeadlinesSection />

          <AppointmentRemindersSection />

          <AppointmentRulesSection />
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
