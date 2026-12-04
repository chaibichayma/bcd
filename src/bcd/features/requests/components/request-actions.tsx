
import { useState } from "react";
import { Check, Mail, X } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";
import { WhiteCard } from "@/components/common/white-card";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

interface RequestActionsProps {
  onContact: (message: string) => void;
  onReject: () => void;
  onApprove: () => void;
  isSubmitting: boolean;
}

export function RequestActions({
  onContact,
  onReject,
  onApprove,
  isSubmitting,
}: RequestActionsProps) {
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  const rejectionReasons = [
    {
      label: "Justificatif non transmis",
      value: "missing_document",
    },
    {
      label: "Document non conforme",
      value: "invalid_document",
    },
    {
      label: "Informations incorrectes",
      value: "incorrect_information",
    },
    {
      label: "Autre",
      value: "other",
    },
  ];

  const handleReject = () => {
    onReject();
    setIsRejectDialogOpen(false);
  };

  const handleContact = (data: {
    reason: string;
    confirmationName: string;
  }) => {
    onContact(data.reason);
    setIsContactDialogOpen(false);
  };

  return (
    <>
      {/* Barre d'actions fixe */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#F0F3FA]/95 px-6 py-3 backdrop-blur">
        <WhiteCard className="mx-auto max-w-[1800px] !rounded-xl !border !border-[#DCE1EA] !px-5 !py-4 shadow-[0_4px_16px_rgba(32,42,68,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-4">

            {/* Information */}
            <InfoNote
              message="Le demandeur est prévenu par email de votre décision."
              className="text-base text-[#667085]"
            />

            {/* Boutons d'action */}
            <div className="flex flex-wrap items-center gap-3">

              <AppButton
                type="button"
                variant="outline-blue"
                label="Contacter le demandeur"
                icon={<Mail size={19} />}
                onClick={() => setIsContactDialogOpen(true)}
                className="h-[58px] rounded-lg px-6 text-base"
                disabled={isSubmitting}
              />

              <AppButton
                type="button"
                variant="outline-blue"
                label="Refuser"
                icon={<X size={19} />}
                onClick={() => setIsRejectDialogOpen(true)}
                className="h-[58px] rounded-lg border-[#DCA5AA] px-6 text-base text-[#A61B29]"
                disabled={isSubmitting}
              />

              <AppButton
                type="button"
                variant="primary"
                label="Accorder la vérification"
                icon={<Check size={19} />}
                onClick={onApprove}
                className="h-[58px] rounded-lg bg-[#218477] px-6 text-base font-bold hover:bg-[#196E64]"
                disabled={isSubmitting}
              />

            </div>
          </div>
        </WhiteCard>
      </div>

      {/* Dialogue de contact */}
      <ConfirmationDialog
        open={isContactDialogOpen}
        onClose={() => setIsContactDialogOpen(false)}
        onConfirm={handleContact}
        title="Contacter le demandeur"
        description="La demande passe en « Contacté hors plateforme » et reste dans la file. Le demandeur reçoit votre message par email ; il vous répond par email ou par téléphone."
        icon={<Mail size={24} />}
        confirmLabel="Envoyer"
        cancelLabel="Annuler"
        variant="primary"
        requireReason
        useInternalNote
        messageLabel="Pièce ou précision attendue"
        reasonPlaceholder="Ex. : la preuve que Sam Coque représente légalement la structure"
      />

      {/* Dialogue de refus */}
      <ConfirmationDialog
        open={isRejectDialogOpen}
        onClose={() => setIsRejectDialogOpen(false)}
        onConfirm={handleReject}
        title="Refuser la vérification de Delta Foods ?"
        description="Le motif est envoyé tel quel à Sam Coque. Elle pourra déposer une nouvelle demande."
        icon={<X size={24} />}
        confirmLabel="Refuser la vérification"
        cancelLabel="Annuler"
        variant="danger"
        requireReason
        reasonTypeOptions={rejectionReasons}
        reasonTypeLabel="Motif type"
        messageLabel="Message au demandeur"
        reasonPlaceholder="Écrivez le motif du refus..."
      />
    </>
  );
}
