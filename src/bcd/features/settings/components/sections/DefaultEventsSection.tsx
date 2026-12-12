
import { useState } from "react";
import { Check, Handshake } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { SelectField } from "@/components/common/select-field";
import { InputField } from "@/components/common/input-field";

import {
  INITIAL_DEFAULT_EVENTS,
  REQUEST_REMINDER_OPTIONS,
  REQUEST_DEADLINE_OPTIONS,
  TIMEZONE_OPTIONS,
  APPOINTMENT_DURATION_OPTIONS,
  APPOINTMENT_BREAK_OPTIONS,
  DAY_BEFORE_REMINDER_OPTIONS,
  APPOINTMENT_REMINDER_OPTIONS,
} from "../../data/settings.data";

import type { DefaultEventSettings } from "../../types/settings.types";

export function DefaultEventsSection() {
  const [settings, setSettings] =
    useState<DefaultEventSettings>(INITIAL_DEFAULT_EVENTS);

  const handleChange = (
    field: keyof DefaultEventSettings,
    value: string
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Événements par défaut :", settings);

    // À connecter à l'API backend.
  };

  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-5 pt-5 sm:px-7 sm:pt-6"
      contentClassName="space-y-5 px-5 pb-6 sm:px-7 sm:pb-7"
      footerClassName="flex-col items-start px-5 py-4 sm:flex-row sm:items-center sm:px-7"
      header={
        <SummaryHeader
          title="Événements par défaut"
          icon={<Handshake size={23} />}
          className="!mb-0"
          titleClassName="text-2xl font-bold text-[#202A44]"
        />
      }
      footer={
        <>
          <InfoNote
            message={`Enregistré le ${settings.savedAt}`}
          />

          <AppButton
            variant="primary"
            label="Enregistrer"
            icon={<Check size={18} />}
            onClick={handleSave}
            className="w-full sm:w-auto"
          />
        </>
      }
    >
      <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">

        {/* Relance d'une demande */}
        <SelectField
          label="Relance d’une demande sans réponse"
          value={settings.unansweredRequestReminder}
          options={REQUEST_REMINDER_OPTIONS}
          onChange={(value) =>
            handleChange("unansweredRequestReminder", value)
          }
        />

        {/* Échéance d'une demande */}
        <SelectField
          label="Échéance d’une demande"
          value={settings.requestDeadline}
          options={REQUEST_DEADLINE_OPTIONS}
          onChange={(value) =>
            handleChange("requestDeadline", value)
          }
        />

        {/* Demandes en attente */}
        <div>
          <InputField
            label="Demandes en attente par participant"
            name="pendingRequestsLimit"
            type="number"
            min={1}
            value={settings.pendingRequestsLimit}
            onChange={(e) =>
              handleChange("pendingRequestsLimit", e.target.value)
            }
          />

          <InfoNote
            message="Plafond par événement ; pas de limite de rendez-vous."
            className="mt-1"
          />
        </div>

        {/* Fuseau horaire */}
        <div>
          <SelectField
            label="Fuseau horaire par défaut"
            value={settings.defaultTimezone}
            options={TIMEZONE_OPTIONS}
            onChange={(value) =>
              handleChange("defaultTimezone", value)
            }
          />

          <InfoNote
            message="Chaque participant voit aussi son heure locale."
            className="mt-1"
          />
        </div>

        {/* Durée rendez-vous */}
        <SelectField
          label="Durée d’un rendez-vous"
          value={settings.appointmentDuration}
          options={APPOINTMENT_DURATION_OPTIONS}
          onChange={(value) =>
            handleChange("appointmentDuration", value)
          }
        />

        {/* Pause entre rendez-vous */}
        <div>
          <SelectField
            label="Pause entre deux rendez-vous"
            value={settings.appointmentBreak}
            options={APPOINTMENT_BREAK_OPTIONS}
            onChange={(value) =>
              handleChange("appointmentBreak", value)
            }
          />

          <InfoNote
            message="Le temps de changer de table ou de room."
            className="mt-1"
          />
        </div>

        {/* Rappel de la veille */}
        <SelectField
          label="Rappel de la veille"
          value={settings.dayBeforeReminder}
          options={DAY_BEFORE_REMINDER_OPTIONS}
          onChange={(value) =>
            handleChange("dayBeforeReminder", value)
          }
        />

        {/* Rappel avant rendez-vous */}
        <SelectField
          label="Rappel avant le rendez-vous"
          value={settings.appointmentReminder}
          options={APPOINTMENT_REMINDER_OPTIONS}
          onChange={(value) =>
            handleChange("appointmentReminder", value)
          }
        />

      </div>

      <InfoNote
        message="Valeurs reprises à la création de chaque événement ; modifiables ensuite événement par événement."
        className="mt-5"
      />
    </DetailsCard>
  );
}
