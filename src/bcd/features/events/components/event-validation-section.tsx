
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
    <div className="w-full min-w-0 max-w-full">
      <WhiteCard className="w-full min-w-0 max-w-full space-y-4 p-4 sm:space-y-5 sm:p-5 md:p-7">
        {/* En-tête */}
        <div className="w-full min-w-0">
          <SummaryHeader
            title="Validation des demandes"
            icon={<CheckCircle2 size={23} />}
            titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
          />
        </div>

        {/* Options de validation */}
        <div className="w-full min-w-0 space-y-3">
          {eventValidationOptions.map((option) => (
            <div key={option.name} className="w-full min-w-0">
              <ToggleField
                title={option.title}
                description={option.description}
                value={options[option.name] ?? false}
                onChange={(value: boolean) =>
                  handleToggle(option.name, value)
                }
              />
            </div>
          ))}
        </div>
      </WhiteCard>
    </div>
  );
}
