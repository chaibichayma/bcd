import { useEffect, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { AppButton } from "@/components/common/app-button";

import type { NetworkingEvent } from "../types/events.types";

interface EventFormData {
  title: string;
  description: string;
  day: string;
  month: string;
  dateLabel: string;
  year: string;
  location: string;
  format: string;
  status: string;
  registrations: string;
  capacity: string;
  followUp: string;
  registrationDeadline: string;
  organizer: string;
  country: string;
  timezone: string;
  sectors: string;
  audience: string;
}

const emptyEvent: EventFormData = {
  title: "",
  description: "",
  day: "",
  month: "",
  dateLabel: "",
  year: "",
  location: "",
  format: "En salle",
  status: "draft",
  registrations: "",
  capacity: "",
  followUp: "",
  registrationDeadline: "",
  organizer: "",
  country: "",
  timezone: "Africa/Tunis",
  sectors: "",
  audience: "",
};

export default function AjouterModifierEvent() {
  const navigate = useNavigate();
  const location = useLocation();

  const event = (
    location.state as { event?: NetworkingEvent } | null
  )?.event;

  const isEditMode = Boolean(event);

  const [formData, setFormData] = useState<EventFormData>(emptyEvent);

  // PRÉREMPLIR LE FORMULAIRE EN MODE MODIFICATION
  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title ?? "",
        description: event.description ?? "",
        day: event.day?.toString() ?? "",
        month: event.month ?? "",
        dateLabel: event.dateLabel ?? "",
        year: event.year?.toString() ?? "",
        location: event.location ?? "",
        format: event.format ?? "En salle",
        status: event.status ?? "draft",
        registrations: event.registrations?.toString() ?? "",
        capacity: event.capacity?.toString() ?? "",
        followUp: event.followUp ?? "",
        registrationDeadline: event.registrationDeadline ?? "",
        organizer: event.organizer ?? "",
        country: event.country ?? "",
        timezone: event.timezone ?? "Africa/Tunis",
        sectors: event.sectors ?? "",
        audience: event.audience ?? "",
      });
    } else {
      setFormData(emptyEvent);
    }
  }, [event]);

  // MODIFIER UN CHAMP
  const updateField = (field: keyof EventFormData, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ENREGISTRER
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const eventData: Partial<NetworkingEvent> = {
      title: formData.title,
      description: formData.description,
      day: Number(formData.day),
      month: formData.month,
      dateLabel: formData.dateLabel,
      year: Number(formData.year),
      location: formData.location,
      format: formData.format,
      status: formData.status as NetworkingEvent["status"],
      registrations:
        formData.registrations === ""
          ? null
          : Number(formData.registrations),
      capacity:
        formData.capacity === ""
          ? null
          : Number(formData.capacity),
      followUp: formData.followUp,
      registrationDeadline: formData.registrationDeadline,
      organizer: formData.organizer,
      country: formData.country,
      timezone: formData.timezone,
      sectors: formData.sectors,
      audience: formData.audience,
    };

    if (isEditMode && event) {
      eventData.id = event.id;
    }

    // À connecter à la fonction réelle d'ajout ou de modification.
    console.log(
      isEditMode ? "Modifier l'événement :" : "Créer l'événement :",
      eventData
    );

    navigate("/bcd/events/networking");
  };

  const handleCancel = () => {
    navigate("/bcd/events/networking");
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <PageHeader
        title={isEditMode ? "Modifier un événement" : "Créer un événement"}
        description={
          isEditMode
            ? "Modifiez les informations et les paramètres de votre événement."
            : "Renseignez les informations nécessaires pour créer votre événement de réseautage."
        }
      />

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* INFORMATIONS GÉNÉRALES */}
        <section className="w-full min-w-0 space-y-6 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6">

          <SummaryHeader
            title="Informations générales"
            description="Titre, description et informations principales de l'événement."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="md:col-span-2">
              <InputField
                label="Titre de l'événement"
                name="title"
                placeholder="Ex. Forum Agroalimentaire Méditerranée"
                value={formData.title}
                onChange={(e) => updateField("title", e.target.value)}
                required
              />
            </div>

            <div className="md:col-span-2">
              <InputField
                label="Description"
                name="description"
                placeholder="Présentez votre événement..."
                value={formData.description}
                onChange={(e) => updateField("description", e.target.value)}
                required
              />
            </div>

            <InputField
              label="Organisateur"
              name="organizer"
              placeholder="Nom de l'organisateur"
              value={formData.organizer}
              onChange={(e) => updateField("organizer", e.target.value)}
            />

            <InputField
              label="Pays"
              name="country"
              placeholder="Ex. Tunisie"
              value={formData.country}
              onChange={(e) => updateField("country", e.target.value)}
            />

          </div>
        </section>

        {/* DATE ET LOCALISATION */}
        <section className="w-full min-w-0 space-y-6 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6">

          <SummaryHeader
            title="Date et localisation"
            description="Définissez la date, le lieu et le fuseau horaire de l'événement."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <InputField
              label="Jour"
              name="day"
              inputMode="numeric"
              placeholder="Ex. 14"
              value={formData.day}
              onChange={(e) => updateField("day", e.target.value)}
              required
            />

            <InputField
              label="Mois"
              name="month"
              placeholder="Ex. nov."
              value={formData.month}
              onChange={(e) => updateField("month", e.target.value)}
              required
            />

            <InputField
              label="Année"
              name="year"
              inputMode="numeric"
              placeholder="Ex. 2026"
              value={formData.year}
              onChange={(e) => updateField("year", e.target.value)}
              required
            />

            <InputField
              label="Date affichée"
              name="dateLabel"
              placeholder="Ex. 14 et 15 nov. 2026"
              value={formData.dateLabel}
              onChange={(e) => updateField("dateLabel", e.target.value)}
              required
            />

            <InputField
              label="Lieu"
              name="location"
              placeholder="Ex. Tunis et en ligne"
              value={formData.location}
              onChange={(e) => updateField("location", e.target.value)}
              required
            />

            <InputField
              label="Fuseau horaire"
              name="timezone"
              placeholder="Ex. Africa/Tunis"
              value={formData.timezone}
              onChange={(e) => updateField("timezone", e.target.value)}
            />

          </div>
        </section>

        {/* ORGANISATION ET INSCRIPTIONS */}
        <section className="w-full min-w-0 space-y-6 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6">

          <SummaryHeader
            title="Organisation et inscriptions"
            description="Configurez le format, la capacité et les inscriptions."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <SelectField
              label="Format"
              value={formData.format}
              onChange={(value) => updateField("format", value)}
              options={[
                { label: "En salle", value: "En salle" },
                { label: "En ligne", value: "En ligne" },
                { label: "Hybride", value: "Hybride" },
              ]}
            />

            <InputField
              label="Date limite d'inscription"
              name="registrationDeadline"
              placeholder="Ex. 7 nov."
              value={formData.registrationDeadline}
              onChange={(e) =>
                updateField("registrationDeadline", e.target.value)
              }
            />

            <InputField
              label="Nombre d'inscrits"
              name="registrations"
              inputMode="numeric"
              placeholder="Ex. 184"
              value={formData.registrations}
              onChange={(e) =>
                updateField("registrations", e.target.value)
              }
            />

            <InputField
              label="Capacité maximale"
              name="capacity"
              inputMode="numeric"
              placeholder="Ex. 200"
              value={formData.capacity}
              onChange={(e) => updateField("capacity", e.target.value)}
            />

          </div>
        </section>

        {/* PARAMÈTRES DE L'ÉVÉNEMENT */}
        <section className="w-full min-w-0 space-y-6 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6">

          <SummaryHeader
            title="Paramètres de l'événement"
            description="Définissez le statut, les secteurs concernés et le public cible."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <SelectField
              label="Statut"
              value={formData.status}
              onChange={(value) => updateField("status", value)}
              options={[
                { label: "Brouillon", value: "draft" },
                { label: "Publié", value: "published" },
                { label: "Retiré", value: "withdrawn" },
                { label: "Clos", value: "closed" },
              ]}
            />

            <InputField
              label="À suivre"
              name="followUp"
              placeholder="Ex. 12 à valider"
              value={formData.followUp}
              onChange={(e) => updateField("followUp", e.target.value)}
            />

            <InputField
              label="Secteurs concernés"
              name="sectors"
              placeholder="Ex. Agroalimentaire, Distribution"
              value={formData.sectors}
              onChange={(e) => updateField("sectors", e.target.value)}
            />

            <InputField
              label="Public cible"
              name="audience"
              placeholder="Ex. Producteurs, acheteurs, distributeurs"
              value={formData.audience}
              onChange={(e) => updateField("audience", e.target.value)}
            />

          </div>
        </section>

        {/* ACTIONS */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

          <button
            type="button"
            onClick={handleCancel}
            className="min-h-[48px] rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Annuler
          </button>

          <AppButton
            type="submit"
            variant="burgundy"
            label={
              isEditMode
                ? "Modifier l'événement"
                : "Créer l'événement"
            }
          />

        </div>
      </form>
    </div>
  );
}