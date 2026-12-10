
import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";

import type { NetworkingEvent } from "../types/events.types";
import { EventDaysSection } from "./event-days-section";
import { SelectField } from "@/components/common/select-field";
import { InfoNote } from "@/components/common/info-note";
import {
  LanguageSwitcher,
  type Language,
} from "@/components/common/language-switcher";
import { FormSection } from "@/components/common/form-section";
import { FormField } from "@/components/common/form-field";
import { InputField } from "@/components/common/input-field";
import {
  ChecklistCard,
  type ChecklistItem,
} from "@/components/common/checklist-card";
import { EventMediaSection } from "../../../../components/common/event-media-section";

const publicationChecklist: ChecklistItem[] = [
  {
    id: "french-content",
    label: "Titre, description et dates, en français",
    completed: true,
  },
  {
    id: "english-content",
    label: "Version anglaise des champs publics",
    completed: true,
  },
  {
    id: "sessions",
    label: "Au moins une session avec sa capacité",
    completed: false,
  },
  {
    id: "registration",
    label: "Jauge et date limite d’inscription",
    completed: false,
  },
  {
    id: "appointments",
    label: "Délais des rendez-vous et rappels",
    completed: false,
  },
  {
    id: "organizer",
    label: "Un organisateur au moins",
    completed: false,
  },
  {
    id: "banner",
    label: "Bannière de l’événement",
    completed: false,
  },
];

const inputClassName =
  "w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3.5 text-base text-[#202A44] outline-none transition focus:border-[#303A75] focus:ring-2 focus:ring-[#303A75]/10";

interface EventInformationSectionProps {
  event: NetworkingEvent;
}

export function EventInformationSection({
  event,
}: EventInformationSectionProps) {
  const [language, setLanguage] = useState<Language>("fr");

  const [format, setFormat] = useState(event.format);
  const [timezone, setTimezone] = useState(
    event.timezone ?? "Africa/Tunis"
  );

  useEffect(() => {
    setFormat(event.format);
    setTimezone(event.timezone ?? "Africa/Tunis");
  }, [event.id, event.format, event.timezone]);

  const formatOptions = [
    { label: "Hybride", value: "Hybride" },
    { label: "En ligne", value: "En ligne" },
    { label: "En salle", value: "En salle" },
  ];

  const timezoneOptions = [
    { label: "Afrique/Tunis (UTC+1)", value: "Africa/Tunis" },
    { label: "Europe/Paris", value: "Europe/Paris" },
    { label: "Europe/London", value: "Europe/London" },
    { label: "Europe/Madrid", value: "Europe/Madrid" },
    { label: "Afrique/Casablanca", value: "Africa/Casablanca" },
  ];

  const description = event.description ?? "";

  return (
    <div className="grid w-full min-w-0 grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(280px,375px)]">

      {/* Colonne gauche : Général + Journées */}
      <div className="w-full min-w-0 space-y-5 sm:space-y-6">

        {/* Formulaire Général */}
        <div className="w-full min-w-0">
          <FormSection
            title="Général"
            icon={<Pencil size={22} />}
            actions={
              <LanguageSwitcher
                value={language}
                onChange={setLanguage}
              />
            }
            className="!p-4 sm:!p-5 md:!p-7"
          >
            {/* Titre */}
            <InputField
              id="event-title"
              name="title"
              label="Titre"
              required
              type="text"
              defaultValue={event.title}
              placeholder="Saisir le titre de l'événement"
            />

            {/* Description */}
            <FormField
              label="Description"
              required
              htmlFor="event-description"
              description={`${description.length} / 480 caractères`}
            >
              <textarea
                id="event-description"
                name="description"
                defaultValue={description}
                maxLength={480}
                rows={4}
                placeholder="Décrire l'événement..."
                className={`${inputClassName} min-h-[130px] resize-y leading-7`}
              />
            </FormField>

            {/* Format et fuseau horaire */}
            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
              <FormField
                label="Format"
                required
                description="Fixe les modes possibles ; chaque session peut les restreindre."
              >
                <SelectField
                  value={format}
                  onChange={setFormat}
                  options={formatOptions}
                />
              </FormField>

              <FormField
                label="Fuseau de l'événement"
                required
                description="Les participants voient les heures dans leur propre fuseau."
              >
                <SelectField
                  value={timezone}
                  onChange={setTimezone}
                  options={timezoneOptions}
                />
              </FormField>
            </div>

            {/* Pays et lieu */}
            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
              <InputField
                id="event-country"
                name="country"
                label="Pays"
                type="text"
                defaultValue={event.country ?? ""}
                placeholder="Pays"
              />

              <InputField
                id="event-location"
                name="location"
                label="Lieu"
                type="text"
                defaultValue={event.location}
                placeholder="Lieu de l'événement"
              />
            </div>

            {/* Secteurs ciblés et public visé */}
            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
              <InputField
                id="event-sectors"
                name="sectors"
                label="Secteurs ciblés"
                type="text"
                defaultValue={event.sectors ?? ""}
                placeholder="Secteurs ciblés"
              />

              <InputField
                id="event-audience"
                name="audience"
                label="Public visé"
                type="text"
                defaultValue={event.audience ?? ""}
                placeholder="Public visé"
              />
            </div>
          </FormSection>
        </div>

        {/* Journées */}
        <div className="w-full min-w-0">
          <EventDaysSection
            onEditDay={(day) => {
              console.log("Modifier la journée :", day);
            }}
            onAddDay={() => {
              console.log("Ajouter une journée");
            }}
          />
        </div>

        {/* Média */}
        {event.media && (
          <div className="w-full min-w-0">
            <EventMediaSection
              media={event.media}
              onReplaceBanner={() =>
                console.log("Remplacer la bannière")
              }
              onRemovePhoto={() =>
                console.log("Retirer la photo")
              }
            />
          </div>
        )}
      </div>

      {/* Colonne droite : Checklist */}
      <div className="w-full min-w-0">
        <ChecklistCard
          title="Prêt à publier"
          items={publicationChecklist}
          footer={
            <InfoNote
              message={
                event.status === "published"
                  ? `Publié le 1er octobre 2026${event.organizer ? ` par ${event.organizer}` : ""}. Chaque modification est en ligne dès l’enregistrement.`
                  : "Cet événement n'est pas encore publié."
              }
              variant="default"
            />
          }
        />
      </div>
    </div>
  );
}
