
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
    <div className="w-full min-w-0 max-w-full">
      <FormSection
        title="Délais"
        icon={<Clock3 size={24} />}
        contentClassName="
          grid w-full min-w-0 max-w-full
          grid-cols-1 gap-x-4 gap-y-5
          space-y-0
          sm:grid-cols-1
          lg:grid-cols-2 lg:gap-x-5 lg:gap-y-6
        "
      >
        {appointmentDeadlineFields.map((field) => {
          if (field.type === "datetime-local") {
            return (
              <div
                key={field.name}
                className="w-full min-w-0 max-w-full"
              >
                <InputField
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
              </div>
            );
          }

          return (
            <div
              key={field.name}
              className="flex w-full min-w-0 max-w-full flex-col gap-1"
            >
              <SelectField
                label={field.label}
                value={values[field.name]}
                options={field.options ?? []}
                onChange={(value: string) =>
                  handleChange(field.name, value)
                }
              />

              {field.description && (
                <p className="w-full min-w-0 break-words text-sm leading-6 text-[#667085] sm:text-base">
                  {field.description}
                </p>
              )}
            </div>
          );
        })}
      </FormSection>
    </div>
  );
}
