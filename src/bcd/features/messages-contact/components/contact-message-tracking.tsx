import { List, Mail } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { SelectField } from "@/components/common/select-field";
import type { SelectOption } from "@/components/common/select-field";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";

import type { ContactMessageHistory } from "../types/contact-messages.types";

interface ContactMessageTrackingProps {
  assignee: string;
  assigneeOptions: SelectOption[];
  onAssigneeChange: (value: string) => void;
  history: ContactMessageHistory[];
  className?: string;
}

export function ContactMessageTracking({
  assignee,
  assigneeOptions,
  onAssigneeChange,
  history,
  className,
}: ContactMessageTrackingProps) {
  const historyItems: HistoryItem[] = history.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
  }));

  return (
    <WhiteCard className={className}>
      <SummaryHeader
        title="Suivi"
        icon={<List size={23} />}
        titleClassName="text-2xl font-bold text-[#202A44]"
        className="mb-6"
      />

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="block text-lg font-semibold text-[#202A44]">
            Attribuer à
          </label>

          <SelectField
            value={assignee}
            options={assigneeOptions}
            onChange={onAssigneeChange}
            className="w-full"
          />
        </div>

        <HistorySection
          history={historyItems}
          showHeader={false}
          emptyMessage="Aucun historique disponible."
          className="!border-0 !bg-transparent !p-0 !shadow-none"
          renderItem={(item: HistoryItem) => (
            <div className="flex items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-[#303A75]">
                <Mail size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold text-[#202A44]">
                  {item.title}
                </p>

                <p className="text-lg leading-7 text-[#667085]">
                  {item.description}
                </p>
              </div>
            </div>
          )}
        />
      </div>
    </WhiteCard>
  );
}