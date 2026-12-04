
import { useState } from "react";
import {
  AlertTriangle,
  Lock,
  X,
  EyeOff,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import { ConfirmationInfoList } from "@/components/common/confirmation-info-list";

interface AccountModerationCardProps {
  accountName: string;
  onSuspend?: (reason: string) => void;
  onDelete?: (reason: string) => void;
}

export function AccountModerationCard({
  accountName,
  onSuspend,
  onDelete,
}: AccountModerationCardProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSuspendDialogOpen, setIsSuspendDialogOpen] = useState(false);

  const handleSuspend = ({ reason }: { reason: string }) => {
    onSuspend?.(reason);
    setIsSuspendDialogOpen(false);
  };

  const handleDelete = ({ reason }: { reason: string }) => {
    onDelete?.(reason);
    setIsDeleteDialogOpen(false);
  };

  return (
    <>
      <WhiteCard className="border-[#E8C5C8] p-6">
        <SummaryHeader
          title="Modération"
          description="Motif obligatoire, enregistré au journal."
          icon={<AlertTriangle size={25} />}
        />

        <div className="mt-5 space-y-2.5">
          <AppButton
            variant="outline-blue"
            label="Suspendre le compte"
            icon={<Lock size={19} />}
            onClick={() => setIsSuspendDialogOpen(true)}
            className="h-[61px] w-full justify-start border-[#DCAFB4] px-6 text-base font-semibold text-[#A31525] hover:border-[#A31525] hover:bg-[#FFF5F5]"
          />

          <AppButton
            variant="outline-blue"
            label="Supprimer le compte"
            icon={<X size={21} />}
            onClick={() => setIsDeleteDialogOpen(true)}
            className="h-[61px] w-full justify-start border-[#DCAFB4] px-6 text-base font-semibold text-[#A31525] hover:border-[#A31525] hover:bg-[#FFF5F5]"
          />
        </div>
      </WhiteCard>

      {/* Confirmation de suppression */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Supprimer définitivement ce compte ?"
        icon={<X size={27} />}
        variant="danger"
        confirmLabel="Supprimer le compte"
        description={
          <>
            Le profil, les messages et l’historique de participation de{" "}
            {accountName} seront effacés. Seule la trace au journal est
            conservée.{" "}
            <strong className="font-bold">
              Cette action est irréversible.
            </strong>
          </>
        }
        requireName
        expectedName={accountName}
        nameLabel="Pour confirmer, saisissez le nom du compte"
        namePlaceholder={accountName}
        requireReason
        reasonLabel="Motif"
        reasonPlaceholder=""
      />

      {/* Confirmation de suspension */}
      <ConfirmationDialog
        open={isSuspendDialogOpen}
        onClose={() => setIsSuspendDialogOpen(false)}
        onConfirm={handleSuspend}
        title={`Suspendre le compte de ${accountName} ?`}
        icon={<Lock size={25} />}
        variant="danger"
        confirmLabel="Suspendre le compte"
        description={
          <ConfirmationInfoList
            title="Ce qui se passe pour ce compte :"
            items={[
              {
                icon: <EyeOff size={18} />,
                text: "Fiche et publications masquées du site",
              },
              {
                icon: <Lock size={18} />,
                text: "Connexion bloquée, avec un message qui donne le motif",
              },
              {
                icon: <CalendarDays size={18} />,
                text: "Rendez-vous à venir annulés, interlocuteurs prévenus",
              },
              {
                icon: <RefreshCw size={18} />,
                text: "Réversible à tout moment depuis la fiche",
              },
            ]}
          />
        }
        requireReason
        reasonLabel="Motif de la suspension"
        reasonPlaceholder="Ex. : publications répétées hors du cadre de la plateforme..."
      />
    </>
  );
}
