
import { useState } from "react";
import {
  ShieldCheck,
  Link2,
  Handshake,
  KeyRound,
  RefreshCw,
  Award,
  UsersRound,
  Eye,
  Check,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ClickableActionCard } from "@/components/common/clickable-action-card";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";

interface AccountAdminActionsCardProps {
  accountName: string;
  accountId: number;
  accountStatus: "active" | "suspended" | "email_unconfirmed";
}

export function AccountAdminActionsCard({
  accountName,
  accountId,
  accountStatus,
}: AccountAdminActionsCardProps) {
  const navigate = useNavigate();

  const [isActivateDialogOpen, setIsActivateDialogOpen] =
    useState(false);

  const isSuspended = accountStatus === "suspended";
  const isActive = accountStatus === "active";
  const isEmailUnconfirmed = accountStatus === "email_unconfirmed";

  const adminActions = [
    // Activation : uniquement si l'email n'est pas confirmé
    ...(isEmailUnconfirmed
      ? [
          {
            id: "activate",
            title: "Activer le compte sans email",
            description: "Activer directement le compte",
            icon: <Check size={20} />,
            disabled: false,
            onClick: () => setIsActivateDialogOpen(true),
          },
        ]
      : []),

    {
      id: "affiliation",
      title: "Rattacher à une structure",
      description: "Crée et valide l'affiliation en une fois",
      icon: <Link2 size={20} />,
      disabled: isSuspended,
      onClick: () =>
        navigate(`/bcd/accounts/${accountId}/affiliation`),
    },
    {
      id: "forum",
      title: "Accepter son inscription au Forum",
      description: "À la place des validateurs de l'événement",
      icon: <Handshake size={20} />,
      disabled: false,
      onClick: () =>
        navigate(`/bcd/accounts/${accountId}/forum`),
    },
    {
      id: "administrator",
      title: "Nommer ou retirer administrateur d’une structure",
      description: "3 places par structure ; sans invitation à accepter",
      icon: <KeyRound size={20} />,
      disabled: isSuspended,
      onClick: () =>
        navigate(`/bcd/accounts/${accountId}/administrator`),
    },
    {
      id: "expert",
      title: "Convertir en profil expert",
      description:
        "Données communes conservées ; champs propres à l'ancien type supprimés après 30 jours",
      icon: <RefreshCw size={20} />,
      disabled: isSuspended,
      onClick: () =>
        navigate(`/bcd/accounts/${accountId}/convert-expert`),
    },
    {
      id: "badge",
      title: "Retirer un badge « Vérifié »",
      description: "Pour un expert ou une structure, motif obligatoire",
      icon: <Award size={20} />,
      disabled: isSuspended,
      onClick: () =>
        navigate(`/bcd/accounts/${accountId}/remove-badge`),
    },
    {
      id: "merge",
      title: "Fusionner avec un autre compte",
      description: "Doublon : contenus, messages et rendez-vous regroupés",
      icon: <UsersRound size={20} />,
      disabled: false,
      onClick: () =>
        navigate(`/bcd/accounts/${accountId}/merge`),
    },

    // Agir en tant que : uniquement pour un compte actif
    ...(isActive
      ? [
          {
            id: "act-as",
            title: `Agir en tant que ${accountName}`,
            description: "Super Admin seulement · bandeau permanent",
            icon: <Eye size={20} />,
            disabled: false,
            onClick: () =>
              navigate(`/bcd/accounts/${accountId}/act-as`),
            className: "border-[#303A75]",
          },
        ]
      : []),
  ];

  const handleActivate = () => {
    setIsActivateDialogOpen(false);
    navigate(`/bcd/accounts/${accountId}/activate`);
  };

  return (
    <>
      <WhiteCard className="border-[#E7D49B] bg-[#FFF7E5] p-6">
        <SummaryHeader
          title="Agir à la place de la personne"
          description="Ces actions sont faites en son nom. Chacune demande une confirmation, et la personne en est informée par email."
          icon={<ShieldCheck size={25} />}
          titleClassName="text-[#73520B]"
        />

        <div className="mt-5 space-y-2.5">
          {adminActions.map((action) => (
            <ClickableActionCard
              key={action.id}
              title={action.title}
              description={action.description}
              icon={action.icon}
              onClick={action.onClick}
              disabled={action.disabled}
              className={action.className}
            />
          ))}
        </div>
      </WhiteCard>

      {/* Confirmation d'activation */}
      <ConfirmationDialog
        open={isActivateDialogOpen}
        onClose={() => setIsActivateDialogOpen(false)}
        onConfirm={handleActivate}
        title={`Activer le compte de ${accountName} sans email ?`}
        icon={<ShieldCheck size={25} />}
        variant="primary"
        confirmLabel="Activer le compte"
        description={
          <>
            Son adresse sera considérée comme confirmée. Il recevra
            un email pour choisir son mot de passe, et l'action sera
            enregistrée à votre nom.
          </>
        }
      />
    </>
  );
}
