
import { useState } from "react";
import { Megaphone, X, Plus } from "lucide-react";

import { ProfileField } from "@/components/common/profile-field";
import { DetailsCard } from "@/components/common/details-card";
import { AppButton } from "@/components/common/app-button";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

import type { OrganizationRequest } from "../types/organization-request.types";

interface CloseRequestData {
  reason: string;
  confirmationName: string;
  reasonType?: string;
}

interface OrganizationRequestDetailsProps {
  request: OrganizationRequest;
  onClose: (data: CloseRequestData) => void;
  onConvert: () => void;
  disabled?: boolean;
}

const closeReasonOptions = [
  { label: "Hors périmètre", value: "out_of_scope" },
  { label: "Demande non réalisable", value: "not_feasible" },
  { label: "Informations insuffisantes", value: "insufficient_information" },
  { label: "Demande en doublon", value: "duplicate" },
  { label: "Autre motif", value: "other" },
];

export function OrganizationRequestDetails({
  request,
  onClose,
  onConvert,
  disabled = false,
}: OrganizationRequestDetailsProps) {
  const [isCloseDialogOpen, setIsCloseDialogOpen] = useState(false);

  const statusConfig = {
    pending: {
      status: "pending" as const,
      label: "À instruire",
    },
    converted: {
      status: "decided" as const,
      label: "Convertie en événement",
    },
    closed: {
      status: "neutral" as const,
      label: "Clôturée · hors périmètre",
    },
  };

  const badge = statusConfig[request.status];
  const isPending = request.status === "pending";

  const handleConfirmClose = (data: CloseRequestData) => {
    onClose(data);
    setIsCloseDialogOpen(false);
  };

  return (
    <>
      <DetailsCard
        title={request.title}
        icon={<Megaphone size={25} />}
        status={badge.status}
        statusLabel={badge.label}
        footer={
          <div className="flex flex-wrap items-center justify-between gap-4">
            <AppButton
              variant="danger"
              label="Clôturer avec un motif"
              icon={<X size={20} />}
              disabled={disabled || !isPending}
              onClick={() => setIsCloseDialogOpen(true)}
              className="!h-[58px] !min-w-0 !border-[#D9A6A9] !bg-white !px-1 !text-[#A51D2D] hover:!bg-red-50"
            />

            <AppButton
              variant="primary"
              label="Convertir en événement"
              icon={<Plus size={21} />}
              disabled={disabled || !isPending}
              onClick={onConvert}
              className="!h-[58px] !min-w-0 !border-[#681B1D] !bg-[#681B1D] !px-1 !text-white hover:!bg-[#501416]"
            />
          </div>
        }
      >
        <ProfileField
          label="Structure"
          value={request.organization}
          visibility="public"
        />

        <ProfileField
          label="Demandeur"
          value={request.requester}
          visibility="private"
        />

        <ProfileField
          label="Intitulé"
          value={request.title}
          visibility="public"
        />

        <ProfileField
          label="Objectif"
          value={request.objective}
          visibility="public"
        />

        <ProfileField
          label="Format souhaité"
          value={request.format}
          visibility="public"
        />

        <ProfileField
          label="Dates souhaitées"
          value={request.desiredDates}
          visibility="public"
        />

        <ProfileField
          label="Volume attendu"
          value={request.expectedVolume}
          visibility="public"
        />

        <ProfileField
          label="Reçue le"
          value={request.receivedAt}
          visibility="private"
        />
      </DetailsCard>

      {/* Dialogue de clôture */}
      <ConfirmationDialog
        open={isCloseDialogOpen}
        onClose={() => setIsCloseDialogOpen(false)}
        onConfirm={handleConfirmClose}
        title="Clôturer la demande d'organisation"
        description="Veuillez préciser le motif de clôture de cette demande. Cette action modifiera son statut."
        icon={<X size={24} />}
        confirmLabel="Confirmer la clôture"
        cancelLabel="Annuler"
        variant="danger"
        requireReason
        reasonLabel="Motif de clôture"
        reasonPlaceholder="Expliquez pourquoi cette demande est clôturée..."
        reasonTypeOptions={closeReasonOptions}
        reasonTypeLabel="Catégorie du motif"
        messageLabel="Justification complémentaire"
      />
    </>
  );
}
