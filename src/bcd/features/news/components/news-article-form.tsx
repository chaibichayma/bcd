
import { ChangeEvent, useState } from "react";
import { Pencil, Hourglass } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { LanguageSwitcher, type Language } from "@/components/common/language-switcher";
import { InputField } from "@/components/common/input-field";
import { InternalNote } from "@/components/common/internal-note";
import { RichTextEditor } from "@/components/common/rich-text-editor";
import { StatusBadge } from "@/components/common/status-badge";

interface NewsArticleFormProps {
  title: string;
  onTitleChange: (value: string) => void;

  summary: string;
  onSummaryChange: (value: string) => void;

  sector: string;
  onSectorChange: (value: string) => void;

  author: string;
  onAuthorChange: (value: string) => void;

  content: string;
  onContentChange: (value: string) => void;

  internalNote?: string;
  onInternalNoteChange?: (value: string) => void;

  language: Language;
  onLanguageChange: (language: Language) => void;

  className?: string;
}

export function NewsArticleForm({
  title,
  onTitleChange,
  summary,
  onSummaryChange,
  sector,
  onSectorChange,
  author,
  onAuthorChange,
  content,
  onContentChange,
  internalNote = "",
  onInternalNoteChange,
  language,
  onLanguageChange,
  className,
}: NewsArticleFormProps) {
  const [englishNeedsTranslation, setEnglishNeedsTranslation] = useState(true);

  return (
    <WhiteCard className={className}>
      <div className="space-y-7">
        {/* Header */}
        <SummaryHeader
          title="Article"
          icon={<Pencil size={23} />}
          actions={
            <div className="flex items-center gap-3">
              <LanguageSwitcher
                value={language}
                onChange={onLanguageChange}
              />

              {language === "en" && englishNeedsTranslation && (
                <StatusBadge
                  status="warning"
                  label="À traduire"
                  className="bg-[#FFF6DD] text-[#8A6500]"
                />
              )}
            </div>
          }
        />

        {/* Title */}
        <InputField
          label="Titre"
          required
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
    onTitleChange(e.target.value)
  }
          placeholder="Saisir le titre de l'article"
        />

        {/* Summary */}
        <InternalNote
  label="Chapô"
  value={summary}
  onChange={onSummaryChange}
  placeholder="Saisir le chapô de l'article..."
  rows={4}
/>

<p className="text-base text-[#667085]">
  2 phrases au plus
</p>

        {/* Sector and author */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <InputField
  label="Secteurs"
  value={sector}
  onChange={(e: ChangeEvent<HTMLInputElement>) =>
    onSectorChange(e.target.value)
  }
  placeholder="Ex. : Énergie"
/>

<InputField
  label="Auteur affiché"
  value={author}
  onChange={(e: ChangeEvent<HTMLInputElement>) =>
    onAuthorChange(e.target.value)
  }
  placeholder="Ex. : Équipe BCD"
/>
        </div>

        {/* Article content */}
        <RichTextEditor
          label="Corps de l'article"
          value={content}
          onChange={onContentChange}
          placeholder="Rédigez le contenu de votre article..."
        />

       
      </div>
    </WhiteCard>
  );
}
