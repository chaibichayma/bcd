
import { useState } from "react";
import { Check, Video } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";

import {
  INITIAL_VIDEO_CONFERENCE,
  ROOM_OPENING_OPTIONS,
} from "../../data/settings.data";

import type { VideoConferenceSettings } from "../../types/settings.types";

export function VideoConferenceSection() {
  const [settings, setSettings] =
    useState<VideoConferenceSettings>(INITIAL_VIDEO_CONFERENCE);

  const handleChange = (
    field: keyof VideoConferenceSettings,
    value: string
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Réglages visioconférence :", settings);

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
          title="Visioconférence"
          icon={<Video size={23} />}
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

        {/* Rooms simultanées */}
        <div>
          <InputField
            label="Rooms simultanées au plus"
            name="maxSimultaneousRooms"
            type="number"
            min={1}
            value={settings.maxSimultaneousRooms}
            onChange={(e) =>
              handleChange(
                "maxSimultaneousRooms",
                e.target.value
              )
            }
          />

          <InfoNote
            message="Plafond de l’abonnement de visioconférence ; bloque les sessions qui le dépassent."
            className="mt-1"
          />
        </div>

        {/* Ouverture de la room */}
        <SelectField
          label="Ouverture de la room"
          value={settings.roomOpening}
          options={ROOM_OPENING_OPTIONS}
          onChange={(value) =>
            handleChange("roomOpening", value)
          }
        />

        {/* Navigateurs pris en charge */}
        <div className="md:col-span-2">
          <InputField
            label="Navigateurs pris en charge"
            name="supportedBrowsers"
            value={settings.supportedBrowsers}
            onChange={(e) =>
              handleChange(
                "supportedBrowsers",
                e.target.value
              )
            }
          />
        </div>

        {/* Clé du service */}
        <div className="md:col-span-2">
          <InputField
            label="Clé du service"
            name="serviceKey"
            type="password"
            value={settings.serviceKey}
            onChange={(e) =>
              handleChange("serviceKey", e.target.value)
            }
            placeholder="Saisir la clé du service"
            autoComplete="new-password"
          />
        </div>

      </div>
    </DetailsCard>
  );
}
