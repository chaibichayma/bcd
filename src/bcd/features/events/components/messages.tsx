
import { InfoNote } from "@/components/common/info-note";

import { OrganizerMessagesForm } from "./organizer-messages-form";
import { MessageSendingHistory } from "./message-sending-history";
import { EmailPreviewSection } from "./email-preview-section";

export function Messages() {
  return (
    <div className="w-full space-y-6">
      {/* Information */}
      <InfoNote
        message="Les organisateurs n'envoient pas de messages groupés : ils en font la demande à BCD. Les participants les lisent dans « Messages des organisateurs »."
        className="text-base"
      />

      {/* Formulaire et aperçu */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.2fr_0.9fr]">
        {/* Formulaire de création du message */}
        <div className="w-full min-w-0">
          <OrganizerMessagesForm />
        </div>

        {/* Aperçu de l'email et historique */}
        <div className="w-full min-w-0 space-y-4">
          <EmailPreviewSection
            logoSrc="/media/images/bcd-logo.png"
            title="Il reste des créneaux pour vos rendez-vous"
            description={"Bonjour Muddy,\n\nVous êtes inscrit au Forum Agroalimentaire Méditerranée mais n'avez encore aucun rendez-vous. 61 structures vous attendent : parcourez les participants et envoyez vos demandes avant le 12 novembre au soir."}
            buttonLabel="Voir les participants"
          />

          <MessageSendingHistory />
        </div>
      </div>
    </div>
  );
}
