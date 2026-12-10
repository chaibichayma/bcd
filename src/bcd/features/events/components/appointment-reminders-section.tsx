
import { useState } from "react";
import { Bell } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ToggleField } from "@/components/common/toggle-field";

import { appointmentReminderFields } from "../data/appointment-reminders.data";

export function AppointmentRemindersSection() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(
      appointmentReminderFields.map((field) => [
        field.name,
        field.defaultValue,
      ])
    )
  );

  const handleChange = (name: string, value: boolean) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full min-w-0 max-w-full">
      <WhiteCard className="w-full min-w-0 max-w-full space-y-4 p-4 sm:space-y-5 sm:p-5 md:p-7">
        {/* Titre */}
        <div className="w-full min-w-0">
          <SummaryHeader
            title="Rappels"
            icon={<Bell size={24} />}
          />
        </div>

        {/* Liste des rappels */}
        <div className="flex w-full min-w-0 max-w-full flex-col gap-3">
          {appointmentReminderFields.map((field) => (
            <div
              key={field.name}
              className="w-full min-w-0 max-w-full"
            >
              <ToggleField
                title={field.title}
                description={field.description}
                value={values[field.name]}
                onChange={(value: boolean) =>
                  handleChange(field.name, value)
                }
              />
            </div>
          ))}
        </div>
      </WhiteCard>
    </div>
  );
}
