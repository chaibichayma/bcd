
import { useEffect, useState, type ChangeEvent } from "react";
import { Pencil } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import {
  LanguageSwitcher,
  type Language,
} from "@/components/common/language-switcher";
import { InputField } from "@/components/common/input-field";
import { InternalNote } from "@/components/common/internal-note";
import { AutomaticFields } from "@/components/common/automatic-fields";

import type { EmailTemplate } from "../types/email-templates.types";

interface EmailTemplateEditorProps {
  template: EmailTemplate;
  onChange: (updated: EmailTemplate) => void;
}

export function EmailTemplateEditor({
  template,
  onChange,
}: EmailTemplateEditorProps) {
  const [language, setLanguage] = useState<Language>("fr");
  const [subject, setSubject] = useState(template.subject);
  const [message, setMessage] = useState(template.message);
  const [buttonLabel, setButtonLabel] = useState(template.buttonLabel);

  // Réinitialiser les champs si le modèle sélectionné change
  useEffect(() => {
    setSubject(template.subject);
    setMessage(template.message);
    setButtonLabel(template.buttonLabel);
  }, [template.id]);

  // Transmettre les modifications à la page
  const updateTemplate = (
    newSubject: string,
    newMessage: string,
    newButtonLabel: string
  ) => {
    onChange({
      ...template,
      subject: newSubject,
      message: newMessage,
      buttonLabel: newButtonLabel,
    });
  };

  // Modifier l'objet
  const handleSubjectChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setSubject(value);
    updateTemplate(value, message, buttonLabel);
  };

  // Modifier le message
  const handleMessageChange = (value: string) => {
    setMessage(value);
    updateTemplate(subject, value, buttonLabel);
  };

  // Modifier le texte du bouton
  const handleButtonLabelChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    setButtonLabel(value);
    updateTemplate(subject, message, value);
  };

  // Insérer un champ automatique
  const insertField = (field: string) => {
    const separator =
      message.endsWith(" ") || message.endsWith("\n") ? "" : " ";

    handleMessageChange(`${message}${separator}${field}`);
  };

  return (
    <WhiteCard className="w-full">
      <div className="space-y-6">

        {/* En-tête */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SummaryHeader
            title="Modèle"
            icon={<Pencil size={23} className="text-[#303A75]" />}
            titleClassName="text-2xl font-bold text-[#202A44]"
          />

          <LanguageSwitcher
            value={language}
            onChange={setLanguage}
          />
        </div>

        {/* Objet */}
        <InputField
          label="Objet"
          value={subject}
          onChange={handleSubjectChange}
          placeholder="Objet de l'email"
          className="text-lg"
        />

        {/* Champs automatiques */}
        <AutomaticFields
          title="Champs automatiques, à insérer en un clic"
          fields={template.automaticFields}
          onSelect={insertField}
        />

        {/* Message */}
        <InternalNote
          label="Message"
          value={message}
          onChange={handleMessageChange}
          rows={9}
          placeholder="Rédigez le contenu de votre email..."
          className="[&_textarea]:min-h-[248px]"
        />

        {/* Texte du bouton */}
        <InputField
          label="Texte du bouton"
          value={buttonLabel}
          onChange={handleButtonLabelChange}
          placeholder="Texte du bouton"
          className="text-lg"
        />

      </div>
    </WhiteCard>
  );
}
