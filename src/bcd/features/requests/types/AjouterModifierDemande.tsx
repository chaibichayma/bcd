
import { useEffect, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { AppButton } from "@/components/common/app-button";

import type { Request } from "./types/requests.types";

type RequestFormData = Omit<Request, "id">;

const emptyRequest: RequestFormData = {
  name: "",
  description: "",
  category: "verification",
  receivedAt: "",
  waiting: "",
  status: "pending",
  iconType: "person",
  initials: "",
};

export default function AjouterModifierDemande() {
  const navigate = useNavigate();
  const location = useLocation();

  const request = (
    location.state as { request?: Request } | null
  )?.request;

  const isEditMode = Boolean(request);

  const [formData, setFormData] = useState<RequestFormData>(
    request ? {
      name: request.name,
      description: request.description,
      category: request.category,
      receivedAt: request.receivedAt,
      waiting: request.waiting,
      status: request.status,
      iconType: request.iconType,
      initials: request.initials ?? "",
    } : emptyRequest
  );

  useEffect(() => {
    if (request) {
      setFormData({
        name: request.name,
        description: request.description,
        category: request.category,
        receivedAt: request.receivedAt,
        waiting: request.waiting,
        status: request.status,
        iconType: request.iconType,
        initials: request.initials ?? "",
      });
    }
  }, [request]);

  const updateField = (field: keyof RequestFormData, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const requestData = {
      ...formData,
      ...(isEditMode && request ? { id: request.id } : {}),
    };

    // À connecter à la fonction d'ajout ou de modification.
    console.log(
      isEditMode ? "Modifier la demande :" : "Ajouter la demande :",
      requestData
    );

    navigate("/bcd/requests");
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      <PageHeader
        title={isEditMode ? "Modifier une demande" : "Créer une demande"}
        description={
          isEditMode
            ? "Modifiez les informations de la demande."
            : "Renseignez les informations nécessaires pour créer une nouvelle demande."
        }
      />

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* INFORMATIONS DE LA DEMANDE */}
        <section className="w-full min-w-0 space-y-6 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6">

          <SummaryHeader
            title="Informations de la demande"
            description="Informations du demandeur et détails de la demande."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <InputField
              label="Nom du demandeur"
              name="name"
              placeholder="Ex. Delta Foods"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
            />

            <SelectField
              label="Catégorie"
              value={formData.category}
              onChange={(value) => updateField("category", value)}
              options={[
                { label: "Vérification", value: "verification" },
                { label: "Affiliation", value: "affiliation" },
              ]}
            />

            <div className="md:col-span-2">
              <InputField
                label="Description"
                name="description"
                placeholder="Description de la demande"
                value={formData.description}
                onChange={(e) => updateField("description", e.target.value)}
                required
              />
            </div>

            <InputField
              label="Date de réception"
              name="receivedAt"
              placeholder="Ex. 26 oct. 2026"
              value={formData.receivedAt}
              onChange={(e) => updateField("receivedAt", e.target.value)}
            />

            <InputField
              label="Durée d'attente"
              name="waiting"
              placeholder="Ex. 6 jours"
              value={formData.waiting}
              onChange={(e) => updateField("waiting", e.target.value)}
            />

          </div>
        </section>

        {/* PARAMÈTRES DE LA DEMANDE */}
        <section className="w-full min-w-0 space-y-6 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6">

          <SummaryHeader
            title="Paramètres de la demande"
            description="Définissez le statut et le type de demandeur."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <SelectField
              label="Statut"
              value={formData.status}
              onChange={(value) => updateField("status", value)}
              options={[
                { label: "En attente", value: "pending" },
                { label: "Sans réponse", value: "no_response" },
                { label: "En cours", value: "in_progress" },
                { label: "Contacté", value: "contacted" },
              ]}
            />

            <SelectField
              label="Type de demandeur"
              value={formData.iconType}
              onChange={(value) => updateField("iconType", value)}
              options={[
                { label: "Personne", value: "person" },
                { label: "Structure", value: "structure" },
              ]}
            />

            {formData.iconType === "person" && (
              <InputField
                label="Initiales"
                name="initials"
                placeholder="Ex. RC"
                value={formData.initials ?? ""}
                onChange={(e) => updateField("initials", e.target.value)}
              />
            )}

          </div>
        </section>

        {/* ACTIONS */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

          <button
            type="button"
            onClick={() => navigate("/bcd/requests")}
            className="min-h-[48px] rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Annuler
          </button>

          <AppButton
            type="submit"
            variant="primary"
            label={
              isEditMode
                ? "Modifier la demande"
                : "Ajouter la demande"
            }
          />

        </div>
      </form>
    </div>
  );
}
