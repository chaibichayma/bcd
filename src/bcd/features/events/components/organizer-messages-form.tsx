
import { useState } from "react";
import {
  Pencil,
  Users,
  Mail,
  Clock,
  Send,
  Info,
  Hourglass,
} from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { StatusBadge } from "@/components/common/status-badge";
import { InputField } from "@/components/common/input-field";
import { InternalNote } from "@/components/common/internal-note";
import { ToggleField } from "@/components/common/toggle-field";
import { InfoAlert } from "@/components/common/info-alert";
import { AppButton } from "@/components/common/app-button";

import type { Language } from "@/components/common/language-switcher";
import { NotificationChannels } from "../../../../components/common/notification-channels";
import { AppCheckbox } from "../../../../components/common/app-checkbox";

interface MessageContent {
  subject: string;
  message: string;
}

type MessageContents = Record<Language, MessageContent>;

type RecipientType =
  | "accepted"
  | "without-appointments"
  | "pending"
  | "waiting-list";

interface RecipientOption {
  value: RecipientType;
  label: string;
  count: number;
}

interface OrganizerMessagesFormProps {
  onSend?: (data: {
    language: Language;
    recipient: RecipientType;
    subject: string;
    message: string;
    privateNotification: boolean;
    email: boolean;
  }) => void;
  onSchedule?: () => void;
  onSendTest?: () => void;
}

const recipients: RecipientOption[] = [
  {
    value: "accepted",
    label: "Tous les inscrits acceptés",
    count: 184,
  },
  {
    value: "without-appointments",
    label: "Acceptés sans rendez-vous",
    count: 23,
  },
  {
    value: "pending",
    label: "Inscription en attente",
    count: 12,
  },
  {
    value: "waiting-list",
    label: "Liste d'attente",
    count: 0,
  },
];

const initialContent: MessageContents = {
  fr: {
    subject: "Il reste des créneaux pour vos rendez-vous",
    message:
      "Bonjour {prénom},\n\nVous êtes inscrit au Forum Agroalimentaire Méditerranée mais n'avez encore aucun rendez-vous. 61 structures vous attendent : parcourez les participants et envoyez vos demandes avant le 12 novembre au soir.",
  },
  en: {
    subject: "",
    message: "",
  },
};

export function OrganizerMessagesForm({
  onSend,
  onSchedule,
  onSendTest,
}: OrganizerMessagesFormProps) {
  const [language, setLanguage] = useState<Language>("fr");

const [recipient, setRecipient] =
  useState<RecipientType>("without-appointments");

const [contents, setContents] =
  useState<MessageContents>(initialContent);

const [privateNotification, setPrivateNotification] =
  useState(true);

const [email, setEmail] = useState(true);

  const selectedRecipient = recipients.find(
    (item) => item.value === recipient
  )!;

  
  
 const currentContent = contents[language];

const updateContent = (
  field: keyof MessageContent,
  value: string
) => {
  setContents((previous) => ({
    ...previous,
    [language]: {
      ...previous[language],
      [field]: value,
    },
  }));
};

  const handleSend = () => {
    onSend?.({
      language,
      recipient,
      subject: currentContent.subject,
      message: currentContent.message,
      privateNotification,
      email,
    });
  };

  return (
    <DetailsCard
      className="w-full"
      headerClassName="px-7 pt-6 pb-5"
      contentClassName="space-y-6 px-7 pb-7"
      footerClassName="flex-col items-stretch gap-4 px-7 py-5"
      header={
        <SummaryHeader
          title="Nouveau message"
          icon={<Pencil size={23} />}
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <LanguageSwitcher
                value={language}
                onChange={setLanguage}
              />

              {language === "en" && (
                <StatusBadge
                  status="warning"
                  label="À traduire"
                />
              )}
            </div>
          }
        />
      }
      footer={
        <>
          {/* Envoyer un test */}
          <div>
            <AppButton
              type="button"
              variant="outline-blue"
              label="Envoyer un test à moi-même"
              icon={<Mail size={20} />}
              onClick={onSendTest}
              className="h-14 px-5 text-base"
            />
          </div>

          {/* Actions principales */}
          <div className="flex flex-wrap items-center gap-3">
            <AppButton
              type="button"
              variant="outline-blue"
              label="Programmer"
              icon={<Clock size={20} />}
              onClick={onSchedule}
              className="h-14 px-6 text-base"
            />

            <AppButton
              type="button"
              variant="burgundy"
              label={`Envoyer à ${selectedRecipient.count} personnes`}
              icon={<Send size={20} />}
              onClick={handleSend}
              disabled={
                selectedRecipient.count === 0 ||
                (!privateNotification && !email) ||
                !currentContent.subject.trim() ||
                !currentContent.message.trim()
              }
              className="h-14 px-7 text-base"
            />
          </div>
        </>
      }
    >
      {/* Destinataires */}
      <section className="space-y-3">
        <h3 className="text-xl font-bold text-[#202A44]">
          Destinataires
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {recipients.map((item) => {
            const isSelected = recipient === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setRecipient(item.value)}
                aria-pressed={isSelected}
                className={`
                  flex min-h-[82px] items-start gap-4 rounded-xl
                  border p-4 text-left transition-all
                  ${
                    isSelected
                      ? "border-[#303A75] bg-[#F6F8FC]"
                      : "border-[#DCE1E8] bg-white hover:border-[#303A75]"
                  }
                `}
              >
                <span
                  className={`
                    mt-0.5 flex size-6 shrink-0 items-center
                    justify-center rounded-full border
                    ${
                      isSelected
                        ? "border-[#303A75]"
                        : "border-gray-400"
                    }
                  `}
                >
                  {isSelected && (
                    <span className="size-3 rounded-full bg-[#303A75]" />
                  )}
                </span>

                <span className="min-w-0">
                  <span className="block text-lg font-bold text-[#202A44]">
                    {item.label}
                  </span>

                  <span className="mt-0.5 block text-base text-[#667085]">
                    {item.count} {item.count > 1 ? "personnes" : "personne"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Information destinataires */}
      <InfoAlert
        type="info"
        icon={<Users size={20} />}
        description={
          <>
            <strong>{selectedRecipient.count} destinataires</strong>{" "}
            recevront ce message. Ils ne pourront pas y répondre.
          </>
        }
      />

      {/* Objet */}
      <InputField
  label="Objet"
  name="subject"
  value={currentContent.subject}
  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
    updateContent("subject", event.target.value)
  }
  placeholder="Saisir l'objet du message..."
/>

      {/* Message */}
      <section className="space-y-2">
        <InternalNote
  label="Message"
  value={currentContent.message}
  onChange={(value: string) => updateContent("message", value)}
  placeholder="Rédiger votre message..."
  rows={6}
/>

        <p className="text-base text-[#667085]">
          Champs automatiques : {"{prénom}"}, {"{événement}"},{" "}
          {"{lien}"}
        </p>
      </section>

      {/* Canaux */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-[#202A44]">
          Canaux
        </h3>

        <div className="space-y-3">
  <AppCheckbox
    checked={privateNotification}
    onChange={() => setPrivateNotification((prev) => !prev)}
    label="Notification dans l’espace privé"
    className="border-0 bg-transparent p-0 shadow-none"
  />

  <AppCheckbox
    checked={email}
    onChange={() => setEmail((prev) => !prev)}
    label="Email (le réglage de chacun est respecté)"
    className="border-0 bg-transparent p-0 shadow-none"
  />
</div>
      </section>
    </DetailsCard>
  );
}
