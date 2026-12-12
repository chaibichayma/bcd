
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";

import { AccountForm } from "../components/account-form/AccountForm";
import { initialAccounts } from "../data/accounts.data";
import type { Account } from "../types/accounts.types";

const emptyAccount: Account = {
  id: 0,
  name: "",
  email: "",
  initials: "",
  type: "Membre",
  country: "",
  affiliation: "Aucune",
  status: "active",
  verification: "unverified",
  registeredAt: "",
};

export default function AccountFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const accountFromState = (
    location.state as { account?: Account } | null
  )?.account;

  const existingAccount =
    accountFromState ??
    initialAccounts.find((account) => account.id === Number(id));

  const [values, setValues] = useState<Account>(
    isEditMode && existingAccount
      ? { ...existingAccount }
      : { ...emptyAccount }
  );

  const handleChange = (
    field: keyof Account,
    value: string
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!values.name.trim() || !values.email.trim()) {
      return;
    }

    if (isEditMode) {
      console.log("Compte à modifier :", values);
      // À connecter à l'API de modification.
    } else {
      console.log("Nouveau compte :", values);
      // À connecter à l'API de création.
    }

    navigate("/bcd/accounts");
  };

  if (isEditMode && !existingAccount) {
    return (
      <div className="w-full min-w-0 space-y-5 p-4 md:p-6">
        <PageHeader
          title="Compte introuvable"
          description="Ce compte n'existe pas ou n'est plus disponible."
        />

        <AppButton
          label="Retour aux comptes"
          icon={<ArrowLeft size={18} />}
          onClick={() => navigate("/bcd/accounts")}
        />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title={isEditMode ? "Modifier un compte" : "Ajouter un compte"}
          description={
            isEditMode
              ? "Modifiez les informations du compte sélectionné."
              : "Renseignez les informations pour créer un nouveau compte."
          }
        />

        <AppButton
          variant="secondary"
          label="Retour"
          icon={<ArrowLeft size={18} />}
          onClick={() => navigate("/bcd/accounts")}
          className="w-full sm:w-auto"
        />
      </div>

      {/* FORMULAIRE */}
      <DetailsCard
        className="w-full"
        headerClassName="px-5 pt-5 sm:px-7 sm:pt-6"
        contentClassName="space-y-5 px-5 pb-6 sm:px-7 sm:pb-7"
        footerClassName="flex-col items-start px-5 py-4 sm:flex-row sm:items-center sm:px-7"
        header={
          <SummaryHeader
            title="Informations du compte"
            description="Informations personnelles et coordonnées."
            className="!mb-0"
            titleClassName="text-2xl font-bold text-[#202A44]"
          />
        }
        footer={
          <>
            <InfoNote
              message={
                isEditMode
                  ? "Les modifications seront enregistrées sur ce compte."
                  : "Les champs nom et email sont obligatoires."
              }
            />

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <AppButton
                variant="secondary"
                label="Annuler"
                onClick={() => navigate("/bcd/accounts")}
                className="w-full sm:w-auto"
              />

              <AppButton
                variant="primary"
                label={isEditMode ? "Enregistrer les modifications" : "Créer le compte"}
                icon={<Check size={18} />}
                onClick={handleSubmit}
                disabled={!values.name.trim() || !values.email.trim()}
                className="w-full sm:w-auto"
              />
            </div>
          </>
        }
      >
        <AccountForm
          values={values}
          onChange={handleChange}
        />
      </DetailsCard>
    </div>
  );
}
