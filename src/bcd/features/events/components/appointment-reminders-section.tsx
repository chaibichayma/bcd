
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
    <WhiteCard className="space-y-5">
      <SummaryHeader
        title="Rappels"
        icon={<Bell size={24} />}
      />

      <div className="space-y-3">
        {appointmentReminderFields.map((field) => (
          <ToggleField
            key={field.name}
            title={field.title}
            description={field.description}
            value={values[field.name]}
            onChange={(value: boolean) =>
              handleChange(field.name, value)
            }
          />
        ))}
      </div>
    </WhiteCard>
  );
}
