
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Mail, UserRound, MessageSquare, ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { SummaryHeader } from "@/components/common/summary-header";
import { WhiteCard } from "@/components/common/white-card";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { InternalNote } from "@/components/common/internal-note";
import { AppButton } from "@/components/common/app-button";

import type {
  ContactMessage,
  ContactMessageStatus,
} from "../types/contact-messages.types";

interface ContactMessageFormState {
  mode: "create" | "edit";
  message?: ContactMessage;
}

interface ContactMessageFormData {
  sender: string;
  email: string;
  subject: string;
  category: string;
  assignedTo: string;
  status: ContactMessageStatus;
  content: string;
  initialReply: string;
}

const categoryOptions = [
  { label: "Partenariat", value: "Partenariat" },
  { label: "Données personnelles", value: "Données personnelles" },
  { label: "Réclamation", value: "Réclamation" },
  { label: "Événement", value: "Événement" },
  { label: "Rendez-vous", value: "Rendez-vous" },
  { label: "Assistance", value: "Assistance" },
  { label: "Renseignements", value: "Renseignements" },
];

const assignedOptions = [
  { label: "Personne", value: "Personne" },
  { label: "Patti Smyth (moi)", value: "Patti Smyth (moi)" },
  { label: "Lou Reid", value: "Lou Reid" },
  { label: "Carlos Santanna", value: "Carlos Santanna" },
  { label: "Tina Turnor", value: "Tina Turnor" },
];

const statusOptions = [
  { label: "Nouveau", value: "new" },
  { label: "Attribué", value: "assigned" },
  { label: "Répondu", value: "answered" },
  { label: "Archivé", value: "archived" },
];

export function NewContactMessagePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as ContactMessageFormState | null;

  const mode = state?.mode ?? "create";
  const message = state?.message;

  const [formData, setFormData] = useState<ContactMessageFormData>({
    sender: message?.sender ?? "",
    email: message?.email ?? "",
    subject: message?.subject ?? "",
    category: message?.category ?? "Renseignements",
    assignedTo: message?.assignedTo ?? "Personne",
    status: message?.status ?? "new",
    content: message?.content ?? "",
    initialReply: message?.initialReply ?? "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactMessageFormData, string>>
  >({});

  const handleChange = (
    field: keyof ContactMessageFormData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.sender.trim()) {
      newErrors.sender = "Le nom de l'expéditeur est obligatoire.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'adresse email est obligatoire.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Veuillez saisir une adresse email valide.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "L'objet du message est obligatoire.";
    }

    if (!formData.content.trim()) {
      newErrors.content = "Le contenu du message est obligatoire.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) return;

    const now = new Date();

    const savedMessage: ContactMessage = {
      id: message?.id ?? Date.now(),

      initials: formData.sender
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),

      sender: formData.sender.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      excerpt: formData.content.trim().slice(0, 150),
      content: formData.content.trim(),
      initialReply: formData.initialReply.trim(),
      assignedTo: formData.assignedTo,
      status: formData.status,

      receivedAt: message?.receivedAt ?? now.toISOString(),
      receivedLabel: message?.receivedLabel ?? "À l'instant",

      category: formData.category,

      history: message?.history ?? [
        {
          id: Date.now(),
          title: "Message créé",
          description: `Créé le ${now.toLocaleString("fr-FR")}`,
        },
      ],
    };

    navigate(-1, {
      state: {
        savedMessage,
        action: mode,
      },
    });
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="w-full min-w-0 space-y-6 p-3 sm:p-4 md:p-6">
      {/* EN-TÊTE DE PAGE */}
      <PageHeader
        title={
          mode === "edit"
            ? "Modifier un message"
            : "Créer un message"
        }
        description={
          mode === "edit"
            ? "Modifiez les informations du message sélectionné."
            : "Ajoutez un nouveau message de contact."
        }
      />

      {/* FORMULAIRE */}
      <form onSubmit={handleSubmit} className="w-full min-w-0 space-y-6">
        <WhiteCard className="space-y-7 p-4 sm:p-6 md:p-7">
          {/* INFORMATIONS EXPÉDITEUR */}
          <section className="space-y-5">
            <SummaryHeader
              title="Informations de l'expéditeur"
              description="Renseignez les coordonnées de la personne qui envoie le message."
              icon={<UserRound size={23} />}
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <InputField
                label="Nom de l'expéditeur"
                required
                placeholder="Ex. Rania Salah"
                value={formData.sender}
                onChange={(e) =>
                  handleChange("sender", e.target.value)
                }
                error={errors.sender}
              />

              <InputField
                label="Adresse email"
                required
                type="email"
                placeholder="Ex. exemple@email.com"
                value={formData.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                error={errors.email}
              />
            </div>
          </section>

          <div className="border-t border-[#E8EBF0]" />

          {/* INFORMATIONS MESSAGE */}
          <section className="space-y-5">
            <SummaryHeader
              title="Informations du message"
              description="Définissez l'objet, la catégorie, l'attribution et le statut du message."
              icon={<Mail size={23} />}
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <InputField
                label="Objet du message"
                required
                placeholder="Saisissez l'objet du message"
                value={formData.subject}
                onChange={(e) =>
                  handleChange("subject", e.target.value)
                }
                error={errors.subject}
                wrapperClassName="md:col-span-2"
              />

              <SelectField
                label="Catégorie"
                value={formData.category}
                options={categoryOptions}
                onChange={(value) =>
                  handleChange("category", value)
                }
              />

              <SelectField
                label="Attribué à"
                value={formData.assignedTo}
                options={assignedOptions}
                onChange={(value) =>
                  handleChange("assignedTo", value)
                }
              />

             <SelectField
  label="État du message"
  value={formData.status}
  options={statusOptions}
  onChange={(value) =>
    handleChange("status", value as ContactMessageStatus)
  }
  className="md:col-span-2"
/>
            </div>
          </section>

          <div className="border-t border-[#E8EBF0]" />

          {/* CONTENU DU MESSAGE */}
          <section className="space-y-5">
            <SummaryHeader
              title="Contenu du message"
              description="Saisissez le contenu du message et la réponse initiale éventuelle."
              icon={<MessageSquare size={23} />}
            />

            <InternalNote
              label="Message"
              value={formData.content}
              onChange={(value) =>
                handleChange("content", value)
              }
              placeholder="Saisissez le contenu du message..."
              rows={5}
            />

            {errors.content && (
              <p className="-mt-3 text-sm text-red-600">
                {errors.content}
              </p>
            )}

            <InternalNote
              label="Réponse initiale"
              value={formData.initialReply}
              onChange={(value) =>
                handleChange("initialReply", value)
              }
              placeholder="Saisissez une réponse si nécessaire..."
              rows={4}
            />
          </section>
        </WhiteCard>

        {/* ACTIONS */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <AppButton
            type="button"
            variant="outline-blue"
            label="Annuler"
            onClick={handleCancel}
            className="h-12 w-full px-6 sm:w-auto"
          />

          <AppButton
            type="submit"
            variant="primary"
            label={
              mode === "edit"
                ? "Enregistrer les modifications"
                : "Créer le message"
            }
            className="h-12 w-full px-6 sm:w-auto"
          />
        </div>
      </form>
    </div>
  );
}
