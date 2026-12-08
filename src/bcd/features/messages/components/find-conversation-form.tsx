
import { useState } from "react";
import type { ChangeEvent } from "react";
import { Search } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import type { SelectOption } from "@/components/common/select-field";
import { HistorySection } from "@/components/common/history-section";
import type { HistoryItem } from "@/components/common/history-section";
import { AppButton } from "@/components/common/app-button";

interface FindConversationFormProps {
  onOpenConversation?: (data: {
    firstParticipant: string;
    secondParticipant: string;
    reason: string;
    complaintReference: string;
  }) => void;
}

const reasonOptions: SelectOption[] = [
  { label: "Plainte reçue par email", value: "email" },
  { label: "Signalement reçu par téléphone", value: "phone" },
  { label: "Demande de la direction", value: "management" },
  { label: "Autre motif", value: "other" },
];

export function FindConversationForm({
  onOpenConversation,
}: FindConversationFormProps) {
  const [firstParticipant, setFirstParticipant] = useState("Kurt Cobain");
  const [secondParticipant, setSecondParticipant] = useState("Helios Énergie");
  const [reason, setReason] = useState("email");
  const [complaintReference, setComplaintReference] = useState(
    "Email du 31 oct. 2026, 16 h 05"
  );

  const handleOpen = () => {
    if (
      !firstParticipant.trim() ||
      !secondParticipant.trim() ||
      !reason
    ) {
      return;
    }

    onOpenConversation?.({
      firstParticipant,
      secondParticipant,
      reason,
      complaintReference,
    });
  };

  const conversationHistory: HistoryItem[] = [
    {
      id: 1,
      title: `${firstParticipant} ↔ ${secondParticipant}`,
      description: "14 messages · dernier le 31 oct. 2026",
    },
  ];

  const initials = firstParticipant
    .trim()
    .split(/\s+/)
    .map((word: string) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <WhiteCard className="space-y-6">
      {/* En-tête */}
      <SummaryHeader
        title="Trouver une conversation"
        icon={<Search size={24} />}
        titleClassName="text-2xl font-bold text-[#202A44]"
      />

      {/* Formulaire */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <InputField
          label="Premier participant"
          value={firstParticipant}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setFirstParticipant(event.target.value)
          }
        />

        <InputField
          label="Second participant"
          value={secondParticipant}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setSecondParticipant(event.target.value)
          }
        />

        <SelectField
          label="Motif de la consultation"
          value={reason}
          options={reasonOptions}
          onChange={setReason}
        />

        <InputField
          label="Référence de la plainte"
          value={complaintReference}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setComplaintReference(event.target.value)
          }
        />
      </div>

      {/* Conversation trouvée */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <HistorySection
          history={conversationHistory}
          showHeader={false}
          className="min-w-0 flex-1 !border-0 !bg-transparent !p-0 !shadow-none"
          renderItem={(item: HistoryItem, index: number) => (
            <div className="flex items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-base font-bold text-[#303A75]">
                {initials || "?"}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold text-[#202A44]">
                  {item.title}
                </p>

                <p className="text-base text-[#667085]">
                  {item.description}
                </p>
              </div>
            </div>
          )}
        />

        <AppButton
          variant="primary"
          label="Ouvrir avec ce motif"
          onClick={handleOpen}
          disabled={
            !firstParticipant.trim() ||
            !secondParticipant.trim() ||
            !reason
          }
          className="h-[60px] shrink-0 px-6 text-lg"
        />
      </div>
    </WhiteCard>
  );
}
