
import { useEffect, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { AppButton } from "@/components/common/app-button";

import type { Account } from "../types/accounts.types";
import { SummaryHeader } from "../../../../components/common/summary-header";

interface AccountForm {
  name: string;
  email: string;
  type: string;
  country: string;
  affiliation: string;
  status: string;
  verification: string;
  registeredAt: string;
}

const emptyForm: AccountForm = {
  name: "",
  email: "",
  type: "",
  country: "",
  affiliation: "",
  status: "active",
  verification: "unverified",
  registeredAt: "",
};

export default function AjouterModifierCompte() {
  const navigate = useNavigate();
  const location = useLocation();

  // Le compte est transmis par la navigation en mode modification.
  const account = (location.state as { account?: Account } | null)?.account;

  const isEditMode = Boolean(account);

  const [form, setForm] = useState<AccountForm>(emptyForm);

  useEffect(() => {
    if (account) {
      setForm({
        name: account.name,
        email: account.email,
        type: account.type,
        country: account.country,
        affiliation: account.affiliation,
        status: account.status,
        verification: account.verification,
        registeredAt: account.registeredAt,
      });
    } else {
      setForm(emptyForm);
    }
  }, [account]);

  const handleChange = (field: keyof AccountForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleCancel = () => {
    navigate("/bcd/accounts");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const accountData = {
      ...account,
      ...form,
      id: account?.id ?? 0,
      initials: form.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .toUpperCase(),
    };

    // À connecter à la fonction d'ajout ou de modification du hook useAccounts.
    console.log(
      isEditMode ? "Modifier le compte :" : "Ajouter le compte :",
      accountData
    );

    navigate("/bcd/accounts");
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <PageHeader
        title={isEditMode ? "Modifier un compte" : "Ajouter un compte"}
        description={
          isEditMode
            ? "Modifiez les informations du compte sélectionné."
            : "Renseignez les informations nécessaires pour créer un nouveau compte."
        }
      />

      {/* FORMULAIRE */}
      <form onSubmit={handleSubmit} className="w-full min-w-0">

        <div className="w-full min-w-0 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6 md:p-8">

          {/* INFORMATIONS GÉNÉRALES */}
          <div className="mb-6">
            <SummaryHeader
  title="Informations du compte"
  description="Informations personnelles et coordonnées du compte."
/>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <InputField
              label="Nom complet"
              name="name"
              placeholder="Ex. : Jean Dupont"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
            />

            <InputField
              label="Adresse email"
              name="email"
              type="email"
              placeholder="Ex. : jean@exemple.tn"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
            />

            <SelectField
              label="Type de compte"
              value={form.type}
              onChange={(value) => handleChange("type", value)}
              placeholder="Sélectionner un type"
              options={[
                { label: "Membre", value: "Membre" },
                { label: "Expert", value: "Expert" },
                { label: "Experte", value: "Experte" },
              ]}
            />

            <SelectField
              label="Pays"
              value={form.country}
              onChange={(value) => handleChange("country", value)}
              placeholder="Sélectionner un pays"
              options={[
                { label: "Tunisie", value: "Tunisie" },
                { label: "France", value: "France" },
                { label: "Italie", value: "Italie" },
                { label: "Maroc", value: "Maroc" },
                { label: "Liban", value: "Liban" },
                { label: "Autre", value: "Autre" },
              ]}
            />

            <div className="md:col-span-2">
              <InputField
                label="Affiliation"
                name="affiliation"
                placeholder="Nom de la structure ou Aucune"
                value={form.affiliation}
                onChange={(e) =>
                  handleChange("affiliation", e.target.value)
                }
              />
            </div>

          </div>

          {/* PARAMÈTRES DU COMPTE */}
          <div className="mb-6 mt-8 border-t border-gray-100 pt-6">
            <SummaryHeader
  title="Paramètres du compte"
  description="État et vérification du compte."
/>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <SelectField
              label="État du compte"
              value={form.status}
              onChange={(value) => handleChange("status", value)}
              options={[
                { label: "Actif", value: "active" },
                { label: "Suspendu", value: "suspended" },
                {
                  label: "Email non confirmé",
                  value: "email_unconfirmed",
                },
              ]}
            />

            <SelectField
              label="Vérification"
              value={form.verification}
              onChange={(value) => handleChange("verification", value)}
              options={[
                { label: "Non vérifié", value: "unverified" },
                { label: "Vérifié", value: "verified" },
                { label: "En cours", value: "in_progress" },
              ]}
            />

            <div className="md:col-span-2">
              <InputField
                label="Date d'inscription"
                name="registeredAt"
                type="text"
                placeholder="Ex. : 10 déc. 2026"
                value={form.registeredAt}
                onChange={(e) =>
                  handleChange("registeredAt", e.target.value)
                }
              />
            </div>

          </div>

          {/* BOUTONS */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

            <AppButton
              type="button"
              variant="secondary"
              label="Annuler"
              icon={<ArrowLeft size={18} />}
              onClick={handleCancel}
              className="w-full sm:w-auto"
            />

           <AppButton
  type="submit"
  variant="primary"
  label={isEditMode ? "Modifier le compte" : "Ajouter le compte"}
/>

          </div>

        </div>
      </form>
    </div>
  );
}
