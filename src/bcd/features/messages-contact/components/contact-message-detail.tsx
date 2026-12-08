import { useState } from "react";
import { Archive, Mail, Send } from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { Message } from "@/components/common/message";
import { InternalNote } from "@/components/common/internal-note";
import { InfoNote } from "@/components/common/info-note";
import { AppButton } from "@/components/common/app-button";

interface ContactMessageDetailProps {
  subject: string;
  sender: string;
  email: string;
  initials: string;
  content: string;
  receivedAt: string;
  initialReply?: string;
  onSendReply?: (reply: string) => void;
  onArchive?: () => void;
  className?: string;
}

export function ContactMessageDetail({
  subject,
  sender,
  email,
  initials,
  content,
  receivedAt,
  initialReply = "",
  onSendReply,
  onArchive,
  className,
}: ContactMessageDetailProps) {
  const [reply, setReply] = useState(initialReply);

  const handleSendReply = () => {
    if (!reply.trim()) return;

    onSendReply?.(reply.trim());
    setReply("");
  };

  return (
    <DetailsCard
      title={subject}
      icon={<Mail size={23} />}
      className={className}
      headerClassName="px-7 pt-6 pb-5"
      contentClassName="space-y-6"
      footer={
        <div className="flex w-full flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <InfoNote
              message="Envoyée depuis contact@bcd.exemple, signée de votre nom."
              variant="muted"
            />

            <AppButton
              type="button"
              variant="outline-blue"
              label="Archiver"
              icon={<Archive size={20} />}
              onClick={onArchive}
              className="h-[56px] px-5 text-lg"
            />
          </div>

          <div>
            <AppButton
              type="button"
              variant="primary"
              label="Envoyer la réponse"
              icon={<Send size={20} />}
              onClick={handleSendReply}
              disabled={!reply.trim()}
              className="h-[56px] px-6 text-lg"
            />
          </div>
        </div>
      }
      footerClassName="px-7 py-5"
    >
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDF5] text-base font-bold text-[#303A75]">
            {initials}
          </div>

          <div className="min-w-0">
            <p className="text-lg text-[#596579]">
              <span className="font-bold text-[#202A44]">{sender}</span>
              {" · "}
              {email}
              {" · reçu "}
              {receivedAt}
            </p>
          </div>
        </div>
      </div>

      <Message
        sender=""
        content={`« ${content} »`}
        date=""
        variant="received"
        className="ml-[50px] max-w-[calc(100%-50px)] rounded-xl bg-[#F0F3FA] px-5 py-4 [&>p:first-child]:hidden [&>div]:hidden [&>p:last-of-type]:italic"
      />

      <InternalNote
        label="Votre réponse, envoyée par email"
        value={reply}
        onChange={setReply}
        placeholder="Rédigez votre réponse..."
        rows={5}
        className="space-y-2"
      />
    </DetailsCard>
  );
}