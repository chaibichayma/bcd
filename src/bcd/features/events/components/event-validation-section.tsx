
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ToggleField } from "@/components/common/toggle-field";

import { eventValidationOptions } from "../data/event-validation.data";

export function EventValidationSection() {
  const [options, setOptions] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        eventValidationOptions.map((option) => [
          option.name,
          option.defaultValue,
        ])
      )
  );

  const handleToggle = (name: string, value: boolean) => {
    setOptions((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <WhiteCard className="space-y-5">
      <SummaryHeader
        title="Validation des demandes"
        icon={<CheckCircle2 size={23} />}
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      <div className="space-y-3">
        {eventValidationOptions.map((option) => (
          <ToggleField
  key={option.name}
  title={option.title}
  description={option.description}
  value={options[option.name] ?? false}
  onChange={(value: boolean) => handleToggle(option.name, value)}
/>
        ))}
      </div>
    </WhiteCard>
  );
}
