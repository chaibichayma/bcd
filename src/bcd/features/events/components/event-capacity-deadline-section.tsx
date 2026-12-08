import { UsersRound } from "lucide-react";

import { FormSection } from "@/components/common/form-section";
import { InputField } from "@/components/common/input-field";

import { eventCapacityFields } from "../data/event-capacity-deadline.data";

export function EventCapacityDeadlineSection() {
  return (
    <FormSection
      title="Capacité et échéance"
      icon={<UsersRound size={22} />}
      contentClassName="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2"
    >
      {eventCapacityFields.map((field) => (
        <InputField
          key={field.name}
          id={`event-${field.name}`}
          name={field.name}
          label={field.label}
          type={field.type}
          defaultValue={field.defaultValue}
          description={field.description}
          required={field.required}
        />
      ))}
    </FormSection>
  );
}