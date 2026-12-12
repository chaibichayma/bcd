
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, Save, UserRound, ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { AppButton } from "@/components/common/app-button";

import type { Administrator } from "../types/administrators.types";

interface AdministratorFormProps {
  administrator: Administrator | null;
  onSave: (administrator: Administrator) => void;
  onCancel: () => void;
}

export function AdministratorForm({
  administrator,
  onSave,
  onCancel,
}: AdministratorFormProps) {
  const [name, setName] = useState(administrator?.name ?? "");
  const [email, setEmail] = useState(administrator?.email ?? "");

  const [role, setRole] = useState(
    administrator?.role ?? "Administrateur"
  );

  const [status, setStatus] = useState<Administrator["status"]>(
    administrator?.status ?? "active"
  );

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
  }>({});

  const roleOptions = [
    {
      label: "Super administrateur",
      value: "Super administrateur",
    },
    {
      label: "Administrateur",
      value: "Administrateur",
    },
    {
      label: "Modérateur",
      value: "Modérateur",
    },
  ];

  const statusOptions = [
    {
      label: "Actif",
      value: "active",
    },
    {
      label: "Suspendu",
      value: "suspended",
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Le nom est obligatoire.";
    }

    if (!email.trim()) {
      newErrors.email = "L'adresse e-mail est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Veuillez saisir une adresse e-mail valide.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const savedAdministrator: Administrator = {
      id: administrator?.id ?? Date.now(),
      name: name.trim(),
      email: email.trim(),
      role,
      status,
      lastConnection:
        administrator?.lastConnection ?? "Jamais connecté",
    };

    onSave(savedAdministrator);
  };

  return (
    <div className="w-full min-w-0 space-y-6 p-3 sm:p-4 md:p-6">
      {/* EN-TÊTE */}
      <div className="space-y-4">

        <PageHeader
          title={
            administrator
              ? "Modifier un administrateur"
              : "Ajouter un administrateur"
          }
          description={
            administrator
              ? "Modifiez les informations et les accès de cet administrateur."
              : "Renseignez les informations du nouvel administrateur."
          }
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* INFORMATIONS GÉNÉRALES */}
        <section className="rounded-2xl border border-[#DDE3ED] bg-white p-4 shadow-sm sm:p-6">
          <SummaryHeader
            title="Informations de l'administrateur"
            description="Informations générales du compte administrateur."
            icon={<UserRound size={20} />}
            className="mb-6"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputField
              label="Nom complet"
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setErrors((previous) => ({
                  ...previous,
                  name: undefined,
                }));
              }}
              placeholder="Ex. Marie Dupont"
              error={errors.name}
            />

            <InputField
              label="Adresse e-mail"
              required
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((previous) => ({
                  ...previous,
                  email: undefined,
                }));
              }}
              placeholder="exemple@email.com"
              error={errors.email}
            />

            <SelectField
              label="Rôle"
              value={role}
              onChange={setRole}
              options={roleOptions}
              placeholder="Sélectionner un rôle"
            />

            <SelectField
              label="Statut du compte"
              value={status}
              onChange={(value) =>
                setStatus(value as Administrator["status"])
              }
              options={statusOptions}
              placeholder="Sélectionner un statut"
            />
          </div>
        </section>

        {/* ACTIONS */}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <AppButton
              type="button"
              variant="secondary"
              label="Annuler"
              onClick={onCancel}
              className="h-11 w-full sm:w-auto"
            />

            <AppButton
              type="submit"
              variant="primary"
              label={
                administrator
                  ? "Enregistrer les modifications"
                  : "Créer l'administrateur"
              }
              icon={<Save size={18} />}
              className="h-11 w-full sm:w-auto"
            />
          </div>
       
      </form>
    </div>
  );
}
