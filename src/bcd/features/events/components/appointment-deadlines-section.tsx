
import { useState } from "react";
import { Clock3 } from "lucide-react";

import { FormSection } from "@/components/common/form-section";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";

import { appointmentDeadlineFields } from "../data/appointment-deadlines.data";

export function AppointmentDeadlinesSection() {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(
      appointmentDeadlineFields.map((field) => [
        field.name,
        field.defaultValue ?? "",
      ])
    )
  );

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <FormSection
      title="Délais"
      icon={<Clock3 size={24} />}
      contentClassName="grid grid-cols-1 gap-x-5 gap-y-6 space-y-0 md:grid-cols-2"
    >
      {appointmentDeadlineFields.map((field) => {
        if (field.type === "datetime-local") {
          return (
            <InputField
              key={field.name}
              name={field.name}
              label={field.label}
              type="datetime-local"
              required={field.required}
              description={field.description}
              value={values[field.name]}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
  handleChange(field.name, e.target.value)
}
            />
          );
        }

        return (
          <div key={field.name} className="flex flex-col gap-1">
            <SelectField
  label={field.label}
  value={values[field.name]}
  options={field.options ?? []}
  onChange={(value: string) =>
    handleChange(field.name, value)
  }
/>

            {field.description && (
              <p className="text-base leading-6 text-[#667085]">
                {field.description}
              </p>
            )}
          </div>
        );
      })}
    </FormSection>
  );
}
