
import { useState } from "react";
import { LockKeyhole } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { InfoAlert } from "@/components/common/info-alert";
import { AppButton } from "@/components/common/app-button";

import { FindConversationForm } from "../components/find-conversation-form";
import { RecentConsultations } from "../components/recent-consultations";
import { ConversationSection } from "../components/conversation-section";
import { MessageContextCard } from "../components/message-context-card";

import { recentConsultations } from "../data/recent-consultations.data";
import {
  initialConversationMessages,
  messageModerationData,
  messageContextData,
} from "../data/message-moderation.data";

import type {
  ConversationMessage,
  ConversationSearchData,
} from "../types/message-moderation.types";

export function MessageModerationPage() {
  const [conversationOpened, setConversationOpened] = useState(false);

  const [conversationData, setConversationData] =
    useState<ConversationSearchData | null>(null);

  const [conversationMessages, setConversationMessages] =
    useState<ConversationMessage[]>(initialConversationMessages);

  const handleOpenConversation = (data: ConversationSearchData) => {
    setConversationData(data);
    setConversationMessages(initialConversationMessages);
    setConversationOpened(true);
  };

  const handleDeleteMessage = (message: ConversationMessage) => {
    setConversationMessages((previous) =>
      previous.filter((item) => item.id !== message.id)
    );
  };

  const handleBackToSearch = () => {
    setConversationOpened(false);
    setConversationData(null);
  };

  return (
    <div className="w-full space-y-6">
      <SummaryHeader
  title={messageModerationData.title}
  description={messageModerationData.description}
  titleClassName="text-[32px] font-bold text-[#202A44]"
  descriptionClassName="max-w-[900px] text-xl leading-8 text-[#596579]"
  actions={
    conversationOpened ? (
      <AppButton
        type="button"
        variant="primary"
        label="Retour à la recherche"
        onClick={handleBackToSearch}
        className="h-[56px] px-5 text-base"
      />
    ) : undefined
  }
/>

      <InfoAlert
        type="warning"
        icon={<LockKeyhole size={21} />}
        description={
          <>
            <strong>{messageModerationData.alertTitle}</strong>{" "}
            {messageModerationData.alertDescription}
          </>
        }
        className="min-h-[94px] px-6 py-4"
      />

      {!conversationOpened ? (
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">
          <div className="xl:col-span-3">
            <FindConversationForm
              onOpenConversation={handleOpenConversation}
            />
          </div>

          <div className="xl:col-span-2">
            <RecentConsultations
              consultations={recentConsultations}
              onOpenJournal={() => {
                // Navigation vers le journal
              }}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">
  {/* Conversation : 3/5 */}
  <div className="min-w-0 xl:col-span-3">
    <ConversationSection
      messages={conversationMessages}
      description={`${conversationMessages.length} messages autour du passage signalé · 11 autres plus anciens`}
      onDeleteMessage={handleDeleteMessage}
    />
  </div>

  {/* Contexte : 2/5 */}
  <div className="min-w-0 xl:col-span-2">
    <MessageContextCard
      data={{
        ...messageContextData,
        firstParticipant:
          conversationData?.firstParticipant ??
          messageContextData.firstParticipant,
        secondParticipant:
          conversationData?.secondParticipant ??
          messageContextData.secondParticipant,
      }}
    />
  </div>
</div>
        </div>
      )}
    </div>
  );
}
