
import { BookOpen, Info } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";

import { appointmentRules } from "../data/appointment-rules.data";

export function AppointmentRulesSection() {
  return (
    <WhiteCard className="space-y-7">
      <SummaryHeader
        title="Règles appliquées"
        description="Communes à tous les événements ; rappelées ici pour mémoire."
        icon={<BookOpen size={24} />}
      />

      <ul className="space-y-3">
        {appointmentRules.map((rule) => (
          <li
            key={rule.id}
            className="flex items-start gap-3"
          >
            <Info
              size={17}
              className="mt-1 shrink-0 text-[#667085]"
            />

            <InfoNote
              message={rule.message}
              className="text-lg leading-7 text-[#596579]"
            />
          </li>
        ))}
      </ul>
    </WhiteCard>
  );
}
