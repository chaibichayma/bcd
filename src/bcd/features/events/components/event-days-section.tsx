
import { useState } from "react";
import { CalendarDays, Plus } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { EventScheduleItem } from "@/components/common/event-schedule-item";
import { AppButton } from "@/components/common/app-button";

interface EventDay {
  id: number;
  date: string;
  hours: string;
}

interface EventDaysSectionProps {
  initialDays?: EventDay[];
  onEditDay?: (day: EventDay) => void;
  onAddDay?: () => void;
}

export function EventDaysSection({
  initialDays = [
    {
      id: 1,
      date: "Samedi 14 nov. 2026",
      hours: "8 h 30 – 18 h 00",
    },
    {
      id: 2,
      date: "Dimanche 15 nov. 2026",
      hours: "9 h 00 – 16 h 00",
    },
  ],
  onEditDay,
  onAddDay,
}: EventDaysSectionProps) {
  const [days] = useState<EventDay[]>(initialDays);

  return (
    <div className="w-full min-w-0">
      <WhiteCard className="space-y-6">
        {/* En-tête */}
        <SummaryHeader
  title="Journées"
  description="Chaque journée porte sa propre plage horaire."
  icon={<CalendarDays size={24} />}
  titleClassName="text-2xl font-bold text-[#202A44]"
/>

        {/* Liste des journées */}
        <div className="space-y-3">
          {days.map((day) => (
            <EventScheduleItem
              key={day.id}
              date={day.date}
              hours={day.hours}
              onEdit={() => onEditDay?.(day)}
            />
          ))}
        </div>

        {/* Bouton ajouter une journée */}
        <AppButton
          variant="outline-blue"
          label="Ajouter une journée"
          icon={<Plus size={20} />}
          onClick={onAddDay}
        />
      </WhiteCard>
    </div>
  );
}
