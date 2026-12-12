
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-field";
import { AppButton } from "@/components/common/app-button";
import { SummaryHeader } from "@/components/common/summary-header";

import type {
  MemberContent,
  ContentCategory,
} from "../types/member-content.types";

interface MemberContentFormProps {
  content?: MemberContent | null;
  onSave: (content: MemberContent) => void;
  onCancel: () => void;
}

interface ContentForm {
  title: string;
  category: ContentCategory;
  author: string;
}

const emptyForm: ContentForm = {
  title: "",
  category: "product",
  author: "",
};

const categoryOptions = [
  { label: "Produit", value: "product" },
  { label: "Service", value: "service" },
  { label: "Structure", value: "structure" },
  { label: "Expert", value: "expert" },
  { label: "Opportunité", value: "opportunity" },
  { label: "Événement Agenda", value: "event" },
];

const categoryLabels: Record<ContentCategory, string> = {
  product: "Produit",
  service: "Service",
  structure: "Structure",
  expert: "Expert",
  opportunity: "Opportunité",
  event: "Événement Agenda",
};

export function MemberContentForm({
  content,
  onSave,
  onCancel,
}: MemberContentFormProps) {
  const isEditMode = Boolean(content);

  const [form, setForm] = useState<ContentForm>(emptyForm);

  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);

  const [editingContent, setEditingContent] =
  useState<MemberContent | null>(null);

  useEffect(() => {
    if (content) {
      setForm({
        title: content.title,
        category: content.category,
        author: content.author,
      });
    } else {
      setForm(emptyForm);
    }
  }, [content]);

  const handleChange = (
    field: keyof ContentForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };
  

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const savedContent: MemberContent = {
      ...content,
      id: content?.id ?? Date.now(),
      title: form.title.trim(),
      category: form.category,
      categoryLabel: categoryLabels[form.category],
      author: form.author.trim(),
      requestType: content?.requestType ?? "new",
      requestLabel: content?.requestLabel ?? "Nouvelle publication",
      requestDescription: content?.requestDescription,
      received: content?.received ?? "À l'instant",
    };

    onSave(savedContent);
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <PageHeader
        title={isEditMode ? "Modifier un contenu" : "Ajouter un contenu"}
        description={
          isEditMode
            ? "Modifiez les informations du contenu sélectionné."
            : "Renseignez les informations nécessaires pour ajouter un nouveau contenu."
        }
      />

      {/* FORMULAIRE */}
      <form onSubmit={handleSubmit} className="w-full min-w-0">

        <div className="w-full min-w-0 rounded-2xl border border-[#DDE2EA] bg-white p-4 shadow-sm sm:p-6 md:p-8">

          {/* INFORMATIONS GÉNÉRALES */}
          <div className="mb-6">
            <SummaryHeader
              title="Informations générales"
              description="Informations principales du contenu publié par le membre."
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="md:col-span-2">
              <InputField
                label="Titre du contenu"
                name="title"
                placeholder="Ex. : Huile d'olive aromatisée"
                value={form.title}
                onChange={(e) =>
                  handleChange("title", e.target.value)
                }
                required
              />
            </div>

            <SelectField
              label="Type de contenu"
              value={form.category}
              onChange={(value) =>
                handleChange("category", value)
              }
              placeholder="Sélectionner un type"
              options={categoryOptions}
            />

            <InputField
              label="Auteur"
              name="author"
              placeholder="Nom de l'auteur ou de la structure"
              value={form.author}
              onChange={(e) =>
                handleChange("author", e.target.value)
              }
              required
            />

          </div>

          {/* BOUTONS */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

            <AppButton
              type="button"
              variant="secondary"
              label="Annuler"
              icon={<ArrowLeft size={18} />}
              onClick={onCancel}
              className="w-full sm:w-auto"
            />

            <AppButton
              type="submit"
              variant="primary"
              label={
                isEditMode
                  ? "Modifier le contenu"
                  : "Ajouter le contenu"
              }
              className="w-full sm:w-auto"
            />

          </div>

        </div>
      </form>
    </div>
  );
}
