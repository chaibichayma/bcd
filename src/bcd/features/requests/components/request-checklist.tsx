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
    <WhiteCard>
      <SummaryHeader
        title="Points de contrôle"
        description="Aide à la décision ; non enregistrée tant que vous ne décidez pas."
        icon={<CheckCircle2 size={23} />}
        className="mb-5 gap-1"
        titleClassName="text-2xl font-bold text-[#202A44]"
        descriptionClassName="text-base leading-7 text-[#667085]"
      />

      <div className="space-y-3">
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