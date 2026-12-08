
import { useState } from "react";
import { CalendarDays, Plus } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { FilterTabs } from "@/components/common/filter-tabs";
import type { FilterTabOption } from "@/components/common/filter-tabs";
import { AppButton } from "@/components/common/app-button";

export interface ProgramDay {
  id: string;
  label: string;
  title: string;
  items: ProgramItem[];
}

export interface ProgramItem {
  id: string | number;
  time: string;
  title: string;
}

interface EventProgramSectionProps {
  days: ProgramDay[];
  onAddLine: (dayId: string) => void;
  onEditLine?: (item: ProgramItem) => void;
}

export function EventProgramSection({
  days,
  onAddLine,
  onEditLine,
}: EventProgramSectionProps) {
  const [activeDay, setActiveDay] = useState(days[0]?.id ?? "");

  const currentDay = days.find((day) => day.id === activeDay);

  const tabs: FilterTabOption[] = days.map((day) => ({
    label: day.label,
    value: day.id,
  }));

  const history: HistoryItem[] = (currentDay?.items ?? []).map((item) => ({
    id: item.id,
    title: item.title,
    time: item.time,
  }));

  const handleEdit = (item: HistoryItem) => {
    const programItem = currentDay?.items.find(
      (entry) => entry.id === item.id
    );

    if (programItem && onEditLine) {
      onEditLine(programItem);
    }
  };

  return (
    <DetailsCard
      title={currentDay?.title ?? "Programme"}
      icon={<CalendarDays size={23} />}
      contentClassName="!pb-5"
      footer={
        <AppButton
          variant="outline-blue"
          label="Ajouter une ligne"
          icon={<Plus size={20} />}
          onClick={() => currentDay && onAddLine(currentDay.id)}
        />
      }
      footerClassName="justify-start"
    >
      <div className="space-y-5">
        <FilterTabs
          tabs={tabs}
          value={activeDay}
          onChange={setActiveDay}
          size="large"
        />

        <HistorySection
          history={history}
          showHeader={false}
          variant="schedule"
          onEditItem={onEditLine ? handleEdit : undefined}
          emptyMessage="Aucune ligne dans le programme."
          className="!rounded-none !border-0 !p-0 !shadow-none"
        />
      </div>
    </DetailsCard>
  );
}
