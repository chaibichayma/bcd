
import { useState } from "react";
import { ChartNoAxesColumn, Check } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";
import { EventFormat, EventSessionFormData } from "../types/events.types";
import { NumberField } from "../../../../components/common/number-field";

interface EventSessionEditorProps {
  onSave?: (session: EventSessionFormData) => void;
}

export function EventSessionEditor({
  onSave,
}: EventSessionEditorProps) {
  const [form, setForm] = useState<EventSessionFormData>({
    startTime: "09:00",
    endTime: "12:30",
    appointmentDuration: 25,
    breakDuration: 5,
    format: "Hybride",
    roomsCount: 2,
    tablesPerRoom: 30,
    onlineRooms: 37,
  });

  const formatOptions = [
    { label: "Hybride", value: "Hybride" },
    { label: "En salle", value: "En salle" },
    { label: "En ligne", value: "En ligne" },
  ];

  const updateField = <K extends keyof EventSessionFormData>(
    field: K,
    value: EventSessionFormData[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const getMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const totalMinutes =
    getMinutes(form.endTime) - getMinutes(form.startTime);

  const duration =
    form.appointmentDuration + form.breakDuration;

  const slots =
    duration > 0 && totalMinutes > 0
      ? Math.floor(totalMinutes / duration)
      : 0;

  const totalTables =
    Number(form.roomsCount) * Number(form.tablesPerRoom);

  const totalAppointments =
    slots * (totalTables + Number(form.onlineRooms));

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");
    return `${hours} h ${minutes}`;
  };

  const handleSave = () => {
    onSave?.(form);
  };

  return (
    <div className="w-full min-w-0 max-w-full">
      <DetailsCard
        title="Session en cours de modification"
        icon={<ChartNoAxesColumn size={23} />}
        className="w-full min-w-0 max-w-full"
        headerClassName="!px-4 !pt-4 !pb-4 sm:!px-5 sm:!pt-5 md:!px-7 md:!pt-6"
        contentClassName="!space-y-5 !px-4 sm:!px-5 md:!px-7"
        footer={
          <div className="flex w-full min-w-0 flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
            <div className="w-full min-w-0 sm:flex-1">
              <InfoNote
                message="Aucun rendez-vous n’est encore pris."
                variant="default"
              />
            </div>

            <div className="w-full min-w-0 sm:w-auto">
              <AppButton
                variant="primary"
                label="Enregistrer la session"
                icon={<Check size={19} />}
                onClick={handleSave}
              />
            </div>
          </div>
        }
      >
        {/* Fields */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
          <InputField
            id="session-start"
            name="startTime"
            label="Début"
            type="time"
            defaultValue={form.startTime}
            onChange={(value: string) =>
              updateField("startTime", value)
            }
          />

          <InputField
            id="session-end"
            name="endTime"
            label="Fin"
            type="time"
            defaultValue={form.endTime}
            onChange={(value: string) =>
              updateField("endTime", value)
            }
          />

          <InputField
            id="appointment-duration"
            name="appointmentDuration"
            label="Rendez-vous"
            type="number"
            defaultValue={String(form.appointmentDuration)}
            onChange={(value: string) =>
              updateField("appointmentDuration", Number(value))
            }
          />

          <InputField
            id="break-duration"
            name="breakDuration"
            label="Pause"
            type="number"
            defaultValue={String(form.breakDuration)}
            onChange={(value: string) =>
              updateField("breakDuration", Number(value))
            }
          />

          <SelectField
            label="Format"
            value={form.format}
            onChange={(value: EventFormat) =>
              updateField("format", value)
            }
            options={formatOptions}
          />

          <NumberField
            label="Salles"
            value={form.roomsCount}
            onChange={(value) => updateField("roomsCount", value)}
            min={0}
          />

          <NumberField
            label="Tables par salle"
            value={form.tablesPerRoom}
            onChange={(value) => updateField("tablesPerRoom", value)}
            min={0}
            helperText={`Tables 1 à ${totalTables}`}
          />

          <NumberField
            label="Rooms"
            value={form.onlineRooms}
            onChange={(value) => updateField("onlineRooms", value)}
            min={0}
            helperText="Saisi, jamais calculé"
          />
        </div>

        {/* Calculs */}
        <div className="w-full min-w-0 space-y-2 rounded-xl bg-[#F0F3FA] px-3 py-3 sm:px-4">
          <InfoNote
            className="whitespace-pre-line"
            message={`Créneaux = (${formatTime(form.endTime)} − ${formatTime(form.startTime)}) ÷ (${form.appointmentDuration} + ${form.breakDuration} min) = ${slots}
Rendez-vous possibles = ${slots} créneaux × (${totalTables} tables + ${form.onlineRooms || 0} rooms) = ${totalAppointments}`}
          />
        </div>
      </DetailsCard>
    </div>
  );
}
