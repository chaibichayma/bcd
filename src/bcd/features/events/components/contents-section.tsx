
import { OrganizersSection } from "./organizers-section";
import type { OrganizerItem } from "./organizers-section";

import { SponsorsPartnersSection } from "./sponsors-partners-section";
import type { SponsorPartnerItem } from "./sponsors-partners-section";

import { DocumentsSection } from "./documents-section";
import type { EventDocument } from "./documents-section";

import { EventProgramSection } from "./event-program-section";
import type { ProgramDay, ProgramItem } from "./event-program-section";

import { AccessControlSection } from "./access-control-section";

import { ChecklistCard } from "@/components/common/checklist-card";
import type {
  ChecklistItem as PublicationChecklistItem,
} from "@/components/common/checklist-card";

import { InfoNote } from "@/components/common/info-note";
import { EventSaveBar } from "./event-save-bar";

interface ContentsSectionProps {
  organizers: OrganizerItem[];
  sponsorsPartners: SponsorPartnerItem[];
  documents: EventDocument[];
  programDays: ProgramDay[];
  publicationChecklist: PublicationChecklistItem[];

  event: {
    status: string;
    organizer?: string;
  };

  accessControlEnabled?: boolean;

  onRemoveOrganizer: (id: string | number) => void;
  onAddOrganizer: () => void;

  onRemoveSponsorPartner: (id: string | number) => void;
  onAddRegisteredPartner: () => void;
  onAddExternalPartner: () => void;

  onEditDocument: (document: EventDocument) => void;
  onAddDocument: () => void;

  onAddProgramLine: (dayId: string) => void;
  onEditProgramLine: (item: ProgramItem) => void;

  onAccessControlChange: (enabled: boolean) => void;

  onCancel: () => void;
  onSave: () => void;
}

export function ContentsSection({
  organizers,
  sponsorsPartners,
  documents,
  programDays,
  publicationChecklist,
  event,
  accessControlEnabled = true,

  onRemoveOrganizer,
  onAddOrganizer,

  onRemoveSponsorPartner,
  onAddRegisteredPartner,
  onAddExternalPartner,

  onEditDocument,
  onAddDocument,

  onAddProgramLine,
  onEditProgramLine,

  onAccessControlChange,

  onCancel,
  onSave,
}: ContentsSectionProps) {
  return (
    <div className="flex w-full min-w-0 max-w-full flex-col gap-5 sm:gap-6">

      {/* Contenu principal */}
      <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(280px,375px)]">

        {/* Colonne gauche */}
        <div className="flex w-full min-w-0 max-w-full flex-col gap-5 sm:gap-6">

          {/* Organisateurs */}
          <OrganizersSection
            organizers={organizers}
            onRemove={onRemoveOrganizer}
            onAdd={onAddOrganizer}
          />

          {/* Sponsors et partenaires */}
          <SponsorsPartnersSection
            sponsorsPartners={sponsorsPartners}
            onRemove={onRemoveSponsorPartner}
            onAddRegistered={onAddRegisteredPartner}
            onAddExternal={onAddExternalPartner}
          />

          {/* Documents */}
          <DocumentsSection
            documents={documents}
            onEdit={onEditDocument}
            onAdd={onAddDocument}
          />

          {/* Programme */}
          <EventProgramSection
            days={programDays}
            onAddLine={onAddProgramLine}
            onEditLine={onEditProgramLine}
          />
        </div>

        {/* Checklist */}
        <aside className="w-full min-w-0 max-w-full xl:sticky xl:top-6">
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
                />
              </div>
            }
          />
        </aside>
      </div>

      {/* Contrôle d'accès : pleine largeur */}
      <div className="w-full min-w-0 max-w-full">
        <AccessControlSection
          defaultEnabled={accessControlEnabled}
          onChange={onAccessControlChange}
        />
      </div>

      {/* Barre d'enregistrement */}
      <div className="w-full min-w-0 max-w-full">
        <EventSaveBar
          onCancel={onCancel}
          onSave={onSave}
        />
      </div>
    </div>
  );
}
