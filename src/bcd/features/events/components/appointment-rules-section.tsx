
import { BookOpen, Info } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InfoNote } from "@/components/common/info-note";

import { appointmentRules } from "../data/appointment-rules.data";

export function AppointmentRulesSection() {
  return (
    <div className="w-full min-w-0 max-w-full">
      <WhiteCard className="w-full min-w-0 max-w-full space-y-5 p-4 sm:space-y-6 sm:p-5 md:space-y-7 md:p-7">

        {/* Titre */}
        <div className="w-full min-w-0">
          <SummaryHeader
            title="Règles appliquées"
            description="Communes à tous les événements ; rappelées ici pour mémoire."
            icon={<BookOpen size={24} />}
            titleClassName="text-xl font-bold text-[#202A44] sm:text-2xl"
          />
        </div>

        {/* Liste des règles */}
        <ul className="flex w-full min-w-0 max-w-full flex-col gap-3">
          {appointmentRules.map((rule) => (
            <li
              key={rule.id}
              className="flex w-full min-w-0 max-w-full items-start gap-2 sm:gap-3"
            >
              <Info
                size={17}
                className="mt-1 shrink-0 text-[#667085]"
              />

              <div className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                <InfoNote
                  message={rule.message}
                  className="text-base leading-6 text-[#596579] sm:text-lg sm:leading-7"
                />
              </div>
            </li>
          ))}
        </ul>
      </WhiteCard>
    </div>
  );
}
