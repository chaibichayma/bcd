
import { useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Clock, Eye } from "lucide-react";

import { Breadcrumb } from "@/components/common/breadcrumb";
import { AppButton } from "@/components/common/app-button";
import { SummaryHeader } from "@/components/common/summary-header";


import { NewsArticleForm } from "../components/news-article-form";
import { NewsSeoForm } from "../components/news-seo-form";
import { NewsMainImageForm } from "../components/news-main-image-form";
import { NewsPublicationCard } from "../components/news-publication-card";

import { newNewsPageData } from "../data/new-news-page.data";

import type { Language } from "@/components/common/language-switcher";
import { EventSaveBar } from "../../events/components/event-save-bar";

export function NewNewsPage() {
  const navigate = useNavigate();

  // Langue
  const [language, setLanguage] = useState<Language>("fr");

  // Article
  const [title, setTitle] = useState(
    "Bilan des Rencontres Énergies renouvelables Méditerranée"
  );

  const [summary, setSummary] = useState(
    "412 rendez-vous d'affaires en deux jours à Valence : retour sur une édition record."
  );

  const [sector, setSector] = useState("Énergie");
  const [author, setAuthor] = useState("Équipe BCD");

  const [content, setContent] = useState(
    "<p>Les 18 et 19 juin, 146 participants venus de 11 pays se sont retrouvés à Valence et en ligne...</p><h2>Des rendez-vous qui débouchent</h2><p>Trois mois plus tard, 27 accords ont été signalés par les participants...</p>"
  );

  const [internalNote, setInternalNote] = useState("");

  // Référencement
  const [seoTitle, setSeoTitle] = useState(
    "Bilan des Rencontres Énergies renouvelables 2026 | BCD"
  );

  const [slug, setSlug] = useState(
    "/actualites/bilan-rencontres-energies-renouvelables-2026"
  );

  const [seoDescription, setSeoDescription] = useState(
    "412 rendez-vous d'affaires en deux jours à Valence : retour sur les Rencontres Énergies renouvelables Méditerranée 2026."
  );

  const [indexed, setIndexed] = useState(true);

  // Image principale
  const [mainImage, setMainImage] = useState(
    "/images/default-news-banner.jpg"
  );

  const [mainImageFile, setMainImageFile] = useState<File | null>(null);

  const [imageAlt] = useState("Salle de rendez-vous à Valence");

  // Enregistrement
  const [isSaving, setIsSaving] = useState(false);

  const handleImageChange = (file: File) => {
    setMainImageFile(file);
  };

  const handleCancel = () => {
    navigate("/bcd/news");
  };

  const handleSave = async () => {
    const newsData = {
      language,
      title,
      summary,
      sector,
      author,
      content,
      internalNote,
      seoTitle,
      slug,
      seoDescription,
      indexed,
      mainImage,
      mainImageFile,
      imageAlt,
    };

    // TODO : connecter à l'API de création d'actualité.
    console.log("Données de l'actualité :", newsData);
  };

  return (
    <div className="w-full space-y-6 pb-28">

      {/* Breadcrumb */}
      <Breadcrumb items={newNewsPageData.breadcrumbItems} />

      {/* Page Header */}
      <SummaryHeader
        title="Bilan des Rencontres Énergies renouvelables"
        actions={
          <div className="flex items-center gap-3">
            <AppButton
              variant="secondary"
              label="Aperçu"
              icon={<Eye size={20} />}
              className="h-[60px] px-6 text-lg"
              onClick={() => {}}
            />

            <AppButton
              variant="secondary"
              label="Programmer"
              icon={<Clock size={20} />}
              className="h-[60px] px-6 text-lg"
              onClick={() => {}}
            />

            <AppButton
              variant="primary"
              label="Publier"
              icon={<Check size={20} />}
              className="h-[60px] px-7 text-lg"
              onClick={() => {}}
            />
          </div>
        }
      />

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">

        {/* Left Column */}
        <div className="space-y-6 xl:col-span-2">

          {/* Article Form */}
          <NewsArticleForm
            title={title}
            onTitleChange={setTitle}
            summary={summary}
            onSummaryChange={setSummary}
            sector={sector}
            onSectorChange={setSector}
            author={author}
            onAuthorChange={setAuthor}
            content={content}
            onContentChange={setContent}
            language={language}
            onLanguageChange={setLanguage}
            internalNote={internalNote}
            onInternalNoteChange={setInternalNote}
          />

          {/* SEO Form */}
          <NewsSeoForm
            seoTitle={seoTitle}
            onSeoTitleChange={setSeoTitle}
            slug={slug}
            onSlugChange={setSlug}
            description={seoDescription}
            onDescriptionChange={setSeoDescription}
            indexed={indexed}
            onIndexedChange={setIndexed}
          />

        </div>

        {/* Right Column */}
        <div className="space-y-6">

          {/* Main Image */}
          <NewsMainImageForm
            image={mainImage}
            onImageChange={handleImageChange}
            imageAlt={imageAlt}
          />

          {/* Publication Card */}
          <NewsPublicationCard
            status="draft"
            type="Actualité"
            englishStatus="warning"
            englishStatusLabel="À rédiger"
            featuredIn={"Accueil,\nrubrique Actualités"}
          />

        </div>
      </div>

      {/* Save Bar */}
      <EventSaveBar
        onCancel={handleCancel}
        onSave={handleSave}
        isSaving={isSaving}
      />

    </div>
  );
}
