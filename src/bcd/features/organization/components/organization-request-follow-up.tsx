
import { Pencil } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InternalNote } from "@/components/common/internal-note";

interface OrganizationRequestFollowUpProps {
  internalNote: string;
  onInternalNoteChange: (value: string) => void;
  disabled?: boolean;
}

export function OrganizationRequestFollowUp({
  internalNote,
  onInternalNoteChange,
  disabled = false,
}: OrganizationRequestFollowUpProps) {
  return (
    <WhiteCard className="!p-7">
      <SummaryHeader
        title="Suivi"
        icon={<Pencil size={25} />}
        className="mb-6"
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      <InternalNote
        label="Notes internes (visibles des seuls administrateurs)"
        value={internalNote}
        onChange={onInternalNoteChange}
        rows={4}
        disabled={disabled}
        placeholder="Ajoutez vos notes de suivi..."
        className="text-lg"
      />
    </WhiteCard>
  );
}
