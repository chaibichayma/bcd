
import { CheckCircle2 } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { AppCheckbox } from "@/components/common/app-checkbox";
import { WhiteCard } from "@/components/common/white-card";

import type { RequestCheck } from "../types/requests-details.types";

interface RequestChecklistProps {
  checks: RequestCheck[];
  onToggle: (id: number) => void;
}

export function RequestChecklist({
  checks,
  onToggle,
}: RequestChecklistProps) {
  return (
    <WhiteCard className="w-full min-w-0">
      <SummaryHeader
        title="Points de contrôle"
        description="Aide à la décision ; non enregistrée tant que vous ne décidez pas."
        icon={<CheckCircle2 size={23} />}
        className="mb-5 min-w-0 gap-1"
        titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
        descriptionClassName="text-sm leading-6 text-[#667085] sm:text-base sm:leading-7"
      />

      <div className="grid grid-cols-1 gap-3">
        {checks.map((check) => (
          <AppCheckbox
            key={check.id}
            checked={check.checked}
            onChange={() => onToggle(check.id)}
            label={check.title}
            description={check.description}
          />
        ))}
      </div>
    </WhiteCard>
  );
}
