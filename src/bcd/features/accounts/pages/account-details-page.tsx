import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  UserRound,
  BookOpen,
  Handshake,
  History,
  ChevronRight,
  LockOpen,
} from "lucide-react";

import { FilterTabs } from "@/components/common/filter-tabs";
import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { EmptyState } from "@/components/common/empty-state";
import { AppButton } from "@/components/common/app-button";
import { InfoAlert } from "@/components/common/info-alert";

import { initialAccounts } from "../data/accounts.data";
import type { Account } from "../types/accounts.types";

import { AccountDetailsHeader } from "../components/account-details/account-details-header";
import { AccountProfileCard } from "../components/account-details/account-profile-card";
import { AccountAffiliationCard } from "../components/account-details/account-affiliation-card";
import { AccountActionsCard } from "../components/account-details/account-action-card";
import { AccountAdminActionsCard } from "../components/account-details/account-admin-actions-card";
import { AccountModerationCard } from "../components/account-details/account-moderation-card";
import { AccountParticipationsCard } from "../components/account-details/account-participations-card";

type AccountTab =
  | "profile"
  | "affiliation"
  | "publications"
  | "participations"
  | "journal";

const accountTabs = [
  { label: "Profil", value: "profile" },
  { label: "Affiliation", value: "affiliation" },
  { label: "Publications", value: "publications" },
  { label: "Participations", value: "participations" },
  { label: "Journal", value: "journal" },
] satisfies { label: string; value: AccountTab }[];

export default function AccountDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState<AccountTab>("profile");

  // Compte affiché et modifiable localement
  const [account, setAccount] = useState<Account | undefined>(() =>
    initialAccounts.find((item) => item.id === Number(id))
  );

  // Permet d'afficher l'alerte verte uniquement après réactivation
  const [showActivatedAlert, setShowActivatedAlert] = useState(false);

  // Actualiser le compte si l'identifiant de l'URL change
  useEffect(() => {
    const selectedAccount = initialAccounts.find(
      (item) => item.id === Number(id)
    );

    setAccount(selectedAccount);
    setShowActivatedAlert(false);
    setActiveTab("profile");
  }, [id]);

  if (!account) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Compte introuvable"
          description="Le compte demandé n'existe pas ou n'est plus disponible."
          icon={UserRound}
        />

        <AppButton
          variant="outline-blue"
          label="Retour aux comptes"
          onClick={() => navigate("/bcd/accounts")}
        />
      </div>
    );
  }

  // Lever la suspension et actualiser le statut dans l'en-tête
  const handleLiftSuspension = () => {
    setAccount((currentAccount) => {
      if (!currentAccount) return currentAccount;

      return {
        ...currentAccount,
        status: "active",
      };
    });

    setShowActivatedAlert(true);
  };

  return (
    <div className="space-y-6">
      {/* Fil d'Ariane */}
      <div className="flex items-center gap-2 text-base">
        <AppButton
          variant="tertiary"
          label="Comptes"
          onClick={() => navigate("/bcd/accounts")}
          className="h-auto min-w-0 p-0 text-base"
        />

        <ChevronRight size={18} className="text-[#98A2B3]" />

        <span className="text-[#667085]">
          {account.name}
        </span>
      </div>

      {/* En-tête du compte */}
      <AccountDetailsHeader
        account={account}
        onEdit={() => {
          // À connecter au formulaire de modification.
        }}
        onActAs={() => {
          // À connecter au workflow d'administration.
        }}
      />

      {/* Alerte après réactivation */}
      {account.status === "active" && showActivatedAlert && (
        <InfoAlert variant="success">
          <span className="font-bold">Compte activé.</span>{" "}
          {account.name} peut se connecter ; il a reçu un email
          l’invitant à choisir son mot de passe. Action enregistrée
          au journal.
        </InfoAlert>
      )}

      {/* Alerte du compte suspendu */}
      {account.status === "suspended" && (
        <InfoAlert
          variant="error"
          className="items-center"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="min-w-0 text-base leading-relaxed">
              <span className="font-bold">
                Compte suspendu le 1er novembre 2026 par Patti Smyth.
              </span>{" "}
              Motif : « Inscriptions multiples avec la même adresse ».
              Fiche masquée, connexion bloquée, sa demande d’inscription
              au Forum est retirée.
            </p>

            <AppButton
              variant="tertiary"
              label="Lever la suspension"
              icon={<LockOpen size={19} />}
              onClick={handleLiftSuspension}
              className="h-auto min-w-fit shrink-0 p-0 text-base font-semibold text-[#991B1B]"
            />
          </div>
        </InfoAlert>
      )}

      {/* Navigation */}
      <div className="border-b border-[#DDE3ED]">
        <FilterTabs
          tabs={accountTabs}
          value={activeTab}
          onChange={setActiveTab}
          size="large"
          className="rounded-none bg-transparent p-0"
        />
      </div>

      {/* Profil */}
      {activeTab === "profile" && (
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.65fr_1fr]">
          <div className="space-y-6">
            <AccountProfileCard account={account} />

            <AccountAffiliationCard account={account} />

            <AccountParticipationsCard account={account} />
          </div>

          <div className="space-y-6">
            <AccountActionsCard
              account={account}
              onViewJournal={() => setActiveTab("journal")}
            />

            <AccountAdminActionsCard
  accountName={account.name}
  accountId={account.id}
  accountStatus={account.status}
/>

            <AccountModerationCard
  accountName={account.name}
  onSuspend={(reason) => {
    console.log("Motif de suspension :", reason);

    // À connecter à la logique de suspension.
  }}
  onDelete={(reason) => {
    console.log("Motif de suppression :", reason);

    // À connecter à la logique de suppression.
  }}
/>
          </div>
        </div>
      )}

      {/* Affiliation */}
      {activeTab === "affiliation" && (
        <AccountAffiliationCard account={account} />
      )}

      {/* Publications */}
      {activeTab === "publications" && (
        <WhiteCard>
          <SummaryHeader
            title="Publications"
            icon={<BookOpen size={25} />}
          />

          <EmptyState
            title="Aucune publication"
            description="Ce compte ne possède pas encore de publication."
            icon={BookOpen}
            className="mt-6"
          />
        </WhiteCard>
      )}

      {/* Participations */}
      {activeTab === "participations" && (
        <AccountParticipationsCard account={account} />
      )}

      {/* Journal */}
      {activeTab === "journal" && (
        <WhiteCard>
          <SummaryHeader
            title="Journal d'activité"
            icon={<History size={25} />}
          />

          <EmptyState
            title="Aucune activité"
            description="Aucune activité n'est disponible dans le journal de ce compte."
            icon={History}
            className="mt-6"
          />
        </WhiteCard>
      )}
    </div>
  );
}