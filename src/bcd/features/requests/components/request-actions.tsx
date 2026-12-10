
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
    { label: "Justificatif non transmis", value: "missing_document" },
    { label: "Document non conforme", value: "invalid_document" },
    { label: "Informations incorrectes", value: "incorrect_information" },
    { label: "Autre", value: "other" },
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
      {/* BARRE D'ACTIONS FIXE */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-[#F0F3FA]/95 px-2 py-2 backdrop-blur sm:px-4 sm:py-3">
        <WhiteCard className="mx-auto w-full max-w-[1800px] !rounded-xl !border !border-[#DCE1EA] !px-3 !py-3 shadow-[0_4px_16px_rgba(32,42,68,0.08)] sm:!px-5 sm:!py-4">
          <div className="grid w-full min-w-0 grid-cols-1 items-center gap-3 xl:grid-cols-[minmax(0,1fr)_auto]">
            <InfoNote
              message="Le demandeur est prévenu par email de votre décision."
              className="min-w-0 text-sm text-[#667085] sm:text-base"
            />

            <div className="grid w-full min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:flex-wrap xl:justify-end">
              <AppButton
                type="button"
                variant="outline-blue"
                label="Contacter le demandeur"
                icon={<Mail size={19} />}
                onClick={() => setIsContactDialogOpen(true)}
                className="h-11 w-full rounded-lg px-3 text-sm sm:h-[58px] sm:px-4 sm:text-base xl:w-auto xl:px-6"
                disabled={isSubmitting}
              />

              <AppButton
                type="button"
                variant="outline-blue"
                label="Refuser"
                icon={<X size={19} />}
                onClick={() => setIsRejectDialogOpen(true)}
                className="h-11 w-full rounded-lg border-[#DCA5AA] px-3 text-sm text-[#A61B29] sm:h-[58px] sm:px-4 sm:text-base xl:w-auto xl:px-6"
                disabled={isSubmitting}
              />

              <AppButton
                type="button"
                variant="primary"
                label="Accorder la vérification"
                icon={<Check size={19} />}
                onClick={onApprove}
                className="h-11 w-full rounded-lg bg-[#218477] px-3 text-sm font-bold hover:bg-[#196E64] sm:col-span-2 sm:h-[58px] sm:px-4 sm:text-base xl:col-span-1 xl:w-auto xl:px-6"
                disabled={isSubmitting}
              />
            </div>
          </div>
        </WhiteCard>
      </div>

      {/* DIALOGUE DE CONTACT */}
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

      {/* DIALOGUE DE REFUS */}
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
