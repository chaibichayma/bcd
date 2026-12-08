
import { MessageSquare, X } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { Message } from "@/components/common/message";
import { AppButton } from "@/components/common/app-button";

export interface ConversationMessage {
  id: string | number;
  sender: string;
  content: string;
  date: string;
  variant: "received" | "sent";
  canDelete?: boolean;
}

interface ConversationSectionProps {
  messages: ConversationMessage[];
  description?: string;
  onDeleteMessage?: (message: ConversationMessage) => void;
  className?: string;
}

export function ConversationSection({
  messages,
  description = "Messages autour du passage signalé",
  onDeleteMessage,
  className,
}: ConversationSectionProps) {
  return (
    <WhiteCard className={className}>
      <SummaryHeader
        title="Conversation"
        icon={<MessageSquare size={23} />}
        description={description}
        className="mb-6"
      />

      <div className="space-y-4">
        {messages.map((message) => (
          <Message
            key={message.id}
            sender={message.sender}
            content={message.content}
            date={message.date}
            variant={message.variant}
            actions={
              message.canDelete && onDeleteMessage ? (
                <AppButton
                  variant="danger"
                  label="Supprimer ce message"
                  icon={<X size={19} />}
                  onClick={() => onDeleteMessage(message)}
                  className="h-[56px] px-5 text-base"
                />
              ) : undefined
            }
          />
        ))}
      </div>
    </WhiteCard>
  );
}
