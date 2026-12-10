
import { UsersRound } from "lucide-react";

import { FormSection } from "@/components/common/form-section";
import { InputField } from "@/components/common/input-field";

import { eventCapacityFields } from "../data/event-capacity-deadline.data";

export function EventCapacityDeadlineSection() {
  return (
    <div className="w-full min-w-0 max-w-full">
      <FormSection
        title="Capacité et échéance"
        icon={<UsersRound size={22} />}
        contentClassName="
          grid w-full min-w-0 max-w-full
          grid-cols-1
          gap-x-4 gap-y-5
          space-y-0
          sm:gap-x-5 sm:gap-y-6
          lg:grid-cols-2
        "
      >
        {eventCapacityFields.map((field) => (
          <div
            key={field.name}
            className="w-full min-w-0 max-w-full"
          >
            <InputField
              id={`event-${field.name}`}
              name={field.name}
              label={field.label}
              type={field.type}
              defaultValue={field.defaultValue}
              description={field.description}
              required={field.required}
            />
          </div>
        ))}
      </FormSection>
    </div>
  );
}
