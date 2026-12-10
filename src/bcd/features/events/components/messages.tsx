
import { InfoNote } from "@/components/common/info-note";

import { OrganizerMessagesForm } from "./organizer-messages-form";
import { MessageSendingHistory } from "./message-sending-history";
import { EmailPreviewSection } from "./email-preview-section";

export function Messages() {
  return (
    <div className="w-full min-w-0 max-w-full space-y-5 sm:space-y-6">
      {/* Information */}
      <div className="w-full min-w-0">
        <InfoNote
          message="Les organisateurs n'envoient pas de messages groupés : ils en font la demande à BCD. Les participants les lisent dans « Messages des organisateurs »."
          className="text-sm sm:text-base"
        />
      </div>

      {/* Formulaire et aperçu */}
      <div className="grid w-full min-w-0 grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
        {/* Formulaire de création du message */}
        <div className="w-full min-w-0">
          <OrganizerMessagesForm />
        </div>

        {/* Aperçu de l'email et historique */}
        <div className="flex w-full min-w-0 flex-col gap-4">
          <div className="w-full min-w-0">
            <EmailPreviewSection
              logoSrc="/media/images/bcd-logo.png"
              title="Il reste des créneaux pour vos rendez-vous"
              description={"Bonjour Muddy,\n\nVous êtes inscrit au Forum Agroalimentaire Méditerranée mais n'avez encore aucun rendez-vous. 61 structures vous attendent : parcourez les participants et envoyez vos demandes avant le 12 novembre au soir."}
              buttonLabel="Voir les participants"
            />
          </div>

          <div className="w-full min-w-0">
            <MessageSendingHistory />
          </div>
        </div>
      </div>
    </div>
  );
}
