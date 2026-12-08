
import { useState } from "react";
import type { ChangeEvent } from "react";
import {
  Clock,
  Hourglass,
  Mail,
  Pencil,
  Send,
  Users,
} from "lucide-react";

import { DetailsCard } from "@/components/common/details-card";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { SelectField } from "@/components/common/select-field";
import { InputField } from "@/components/common/input-field";
import { InternalNote } from "@/components/common/internal-note";
import { InfoNote } from "@/components/common/info-note";
import { NotificationChannels } from "@/components/common/notification-channels";
import type { NotificationChannelOption } from "@/components/common/notification-channels";
import { AppButton } from "@/components/common/app-button";

import {
  countryOptions,
  sectorOptions,
  accountTypeOptions,
  initialDiffusionData,
  automaticMessageFields,
} from "../data/diffusion-generale.data";

import type {
  DiffusionGeneraleFormData,
  DiffusionGeneraleFormProps,
} from "../types/diffusion-generale.types";
import { SummaryHeader } from "../../../../components/common/summary-header";

export function DiffusionGeneraleForm({
  onSendTest,
  onSchedule,
  onSend,
  className,
}: DiffusionGeneraleFormProps) {
  const [language, setLanguage] = useState(initialDiffusionData.language);
  const [countries, setCountries] = useState(initialDiffusionData.countries);
  const [sector, setSector] = useState(initialDiffusionData.sector);
  const [accountType, setAccountType] = useState(initialDiffusionData.accountType);
  const [recipient, setRecipient] = useState(initialDiffusionData.recipient);
  const [subject, setSubject] = useState(initialDiffusionData.subject);
  const [message, setMessage] = useState(initialDiffusionData.message);

  const [privateNotification, setPrivateNotification] = useState(
    initialDiffusionData.privateNotification
  );

  const [emailNotification, setEmailNotification] = useState(
    initialDiffusionData.emailNotification
  );

  const recipientCount = recipient.trim() ? 1 : 1306;

  const formData: DiffusionGeneraleFormData = {
    language,
    countries,
    sector,
    accountType,
    recipient,
    subject,
    message,
    privateNotification,
    emailNotification,
  };

  const notificationOptions: NotificationChannelOption[] = [
    {
      id: "private-notification",
      label: "Notification dans l'espace privé",
      checked: privateNotification,
      onChange: setPrivateNotification,
    },
    {
      id: "email-notification",
      label: "Email (le réglage de chacun est respecté)",
      checked: emailNotification,
      onChange: setEmailNotification,
    },
  ];

  const handleSendTest = (): void => {
    onSendTest?.(formData);
  };

  const handleSchedule = (): void => {
    onSchedule?.(formData);
  };

  const handleSend = (): void => {
    if (!subject.trim() || !message.trim()) return;
    onSend?.(formData);
  };

  return (
    <DetailsCard
      className={className}
      headerClassName="px-7 pt-6 pb-5"
      contentClassName="space-y-6 px-7 pb-7"
      header={
        <div className="flex flex-wrap items-center justify-between gap-5">
          <SummaryHeader
  title="Nouveau message"
  icon={<Pencil size={23} className="shrink-0" />}
  titleClassName="text-2xl"
/>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher
              value={language}
              onChange={setLanguage}
            />

            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF5DF] px-3 py-2 text-sm font-semibold text-[#896510]">
              <Hourglass size={16} />
              À traduire
            </span>
          </div>
        </div>
      }
      footer={
        <div className="flex w-full flex-col gap-4">
          <div>
            <AppButton
              type="button"
              variant="outline-blue"
              label="Envoyer un test à moi-même"
              icon={<Mail size={20} />}
              onClick={handleSendTest}
              className="h-[56px] px-5 text-lg"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AppButton
              type="button"
              variant="outline-blue"
              label="Programmer"
              icon={<Clock size={20} />}
              onClick={handleSchedule}
              className="h-[60px] px-6 text-lg"
            />

            <AppButton
              type="button"
              variant="primary"
              label={`Envoyer à ${recipientCount.toLocaleString("fr-FR")} personnes`}
              icon={<Send size={20} />}
              onClick={handleSend}
              disabled={!subject.trim() || !message.trim()}
              className="h-[60px] px-7 text-lg"
            />
          </div>
        </div>
      }
      footerClassName="px-7 py-5"
    >
      {/* Destinataires */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <SelectField
          label="Pays"
          value={countries}
          options={countryOptions}
          onChange={setCountries}
          className="w-full"
        />

        <SelectField
          label="Secteur"
          value={sector}
          options={sectorOptions}
          onChange={setSector}
          className="w-full"
        />

        <SelectField
          label="Type de compte"
          value={accountType}
          options={accountTypeOptions}
          onChange={setAccountType}
          className="w-full"
        />

        <InputField
          label="Ou une seule personne"
          value={recipient}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setRecipient(event.target.value)
          }
          placeholder="Nom ou email"
          className="h-[60px]"
        />
      </div>

      {/* Nombre de destinataires */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#EDF3FC] px-5 py-4 text-lg text-[#303A75]">
        <Users size={20} className="shrink-0" />

        <strong>
          {recipientCount.toLocaleString("fr-FR")} destinataires
        </strong>

        <span>
          recevront ce message. Ils ne pourront pas y répondre.
        </span>
      </div>

      {/* Objet */}
      <InputField
        label="Objet"
        value={subject}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          setSubject(event.target.value)
        }
        placeholder="Objet du message"
        className="h-[60px]"
      />

      {/* Message */}
      <div className="space-y-2">
        <InternalNote
          label="Message"
          value={message}
          onChange={setMessage}
          placeholder="Rédigez votre message..."
          rows={6}
          className="[&_textarea]:min-h-[215px] [&_textarea]:text-lg"
        />

        <InfoNote
          message={`Champs automatiques : ${automaticMessageFields.join(", ")}`}
          className="text-lg"
        />
      </div>

      {/* Canaux */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-[#202A44]">
          Canaux
        </h3>

        <NotificationChannels options={notificationOptions} />
      </div>
    </DetailsCard>
  );
}
