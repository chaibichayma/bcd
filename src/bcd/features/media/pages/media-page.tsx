
import { useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { Search, Upload } from "lucide-react";
import { InfoNote } from "@/components/common/info-note";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { FilterTabs } from "@/components/common/filter-tabs";
import { MediaCard } from "@/components/common/media-card";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import { FileDropzone } from "@/components/common/file-dropzone";

import {
  mediaItems,
  mediaViewTabs,
  mediaTypeOptions,
  mediaCategoryOptions,
  mediaDateOptions,
} from "../data/media-page.data";

import type {
  MediaItem,
  MediaViewMode,
} from "../types/media.types";

export function MediaPage() {
  const [viewMode, setViewMode] = useState<MediaViewMode>("grid");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDate, setSelectedDate] = useState("all");
  const [selectedMedia, setSelectedMedia] = useState<number | null>(2);

  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>([]);

  // Fenêtre de dépôt
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const allMedia = useMemo(
    () => [...mediaItems, ...uploadedMedia],
    [uploadedMedia]
  );

  // Filtrage des médias
  const filteredMedia = useMemo(() => {
    let result = allMedia.filter((media) => {
      const matchesSearch = media.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "all" || media.type === selectedType;

      const matchesCategory =
        selectedCategory === "all" ||
        media.category === selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
    });

    if (selectedDate === "recent") {
      result = [...result].sort((a, b) =>
        b.date.localeCompare(a.date)
      );
    }

    if (selectedDate === "oldest") {
      result = [...result].sort((a, b) =>
        a.date.localeCompare(b.date)
      );
    }

    return result;
  }, [
    allMedia,
    search,
    selectedType,
    selectedCategory,
    selectedDate,
  ]);

  // Sélection d'un média
  const handleSelectMedia = (id: string | number) => {
    setSelectedMedia(Number(id));
  };

  // Ouvrir la fenêtre de dépôt
  const handleOpenUpload = () => {
  setSelectedFiles([]);
  setIsUploadDialogOpen(true);
};

const handleCloseUpload = () => {
  setSelectedFiles([]);
  setIsUploadDialogOpen(false);
};

  // Confirmer le dépôt
  const handleConfirmUpload = () => {
  if (selectedFiles.length === 0) return;

  const newItems: MediaItem[] = selectedFiles.map((file, index) => {
    const isImage = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf";

    return {
      id: Date.now() + index,
      name: file.name,
      type: isImage ? "image" : isPdf ? "pdf" : "document",
      dimensions: undefined,
      size: `${(file.size / 1024 / 1024).toFixed(2)} Mo`,
      category: "Non utilisée",
      image: isImage ? URL.createObjectURL(file) : undefined,
      date: new Date().toISOString().slice(0, 10),
    };
  });

  setUploadedMedia((previous) => [...previous, ...newItems]);

  setSelectedMedia(Number(newItems[0].id));

  handleCloseUpload();
};
  return (
    <div className="w-full space-y-6">

      {/* En-tête */}
      <SummaryHeader
        title="Médias"
        description={
          <>
            Images et documents de toute la plateforme. Aucun justificatif
            de vérification n’est stocké :
            <br />
            ils s’échangent hors plateforme.
          </>
        }
        actions={
          <AppButton
            variant="primary"
            label="Déposer des fichiers"
            icon={<Upload size={20} />}
            onClick={handleOpenUpload}
            className="h-[60px] px-6 text-lg"
          />
        }
      />

      {/* Modes d'affichage */}
      <FilterTabs<MediaViewMode>
        tabs={[...mediaViewTabs]}
        value={viewMode}
        onChange={setViewMode}
        size="large"
      />

      {/* Barre de filtres */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#DDE3ED] bg-white p-4">

        {/* Recherche */}
        <div className="relative min-w-[240px] flex-1">
          <Search
            size={21}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#667085]"
          />

          <input
            type="text"
            value={search}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setSearch(event.target.value)
            }
            placeholder="Nom de fichier, texte alternatif..."
            className="h-[58px] w-full rounded-lg border border-[#D0D5DD] bg-white pl-12 pr-4 text-lg text-[#202A44] outline-none focus:border-[#303A75]"
          />
        </div>

        {/* Type */}
        <select
          value={selectedType}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setSelectedType(event.target.value)
          }
          className="h-[58px] min-w-[200px] rounded-lg border border-[#D0D5DD] bg-white px-4 text-lg text-[#202A44] outline-none"
        >
          {mediaTypeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {/* Catégorie */}
        <select
          value={selectedCategory}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setSelectedCategory(event.target.value)
          }
          className="h-[58px] min-w-[175px] rounded-lg border border-[#D0D5DD] bg-white px-4 text-lg text-[#202A44] outline-none"
        >
          {mediaCategoryOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {/* Date */}
        <select
          value={selectedDate}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setSelectedDate(event.target.value)
          }
          className="h-[58px] min-w-[190px] rounded-lg border border-[#D0D5DD] bg-white px-4 text-lg text-[#202A44] outline-none"
        >
          {mediaDateOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Liste des médias */}
      {filteredMedia.length === 0 ? (
        <EmptyState
          title="Aucun média trouvé"
          description="Aucun média ne correspond à votre recherche. Essayez de modifier vos filtres ou votre recherche."
        />
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {filteredMedia.map((media) => (
            <MediaCard
              key={media.id}
              {...media}
              selected={selectedMedia === media.id}
              onClick={handleSelectMedia}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white">
          {filteredMedia.map((media) => (
            <button
              key={media.id}
              type="button"
              onClick={() => handleSelectMedia(media.id)}
              className={`flex w-full items-center gap-4 border-b border-[#DDE3ED] p-4 text-left transition hover:bg-[#F8F9FC] ${
                selectedMedia === media.id ? "bg-[#F0F2FA]" : ""
              }`}
            >
              <div className="size-16 shrink-0 overflow-hidden rounded-lg bg-[#F2F4FA]">
                {media.image ? (
                  <img
                    src={media.image}
                    alt={media.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#303A75]">
                    {media.type.toUpperCase()}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-bold text-[#202A44]">
                  {media.name}
                </p>

                <p className="text-base text-[#667085]">
                  {media.category}
                </p>
              </div>

              <span className="text-base text-[#667085]">
                {media.dimensions ?? media.size}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Fenêtre de dépôt */}
      <ConfirmationDialog
  open={isUploadDialogOpen}
  onClose={handleCloseUpload}
  onConfirm={handleConfirmUpload}
  title="Déposer des fichiers"
  description={
    <div className="space-y-3">
      <FileDropzone
        files={selectedFiles}
        onFilesChange={setSelectedFiles}
        accept=".jpg,.jpeg,.png,.webp,.pdf"
        title="Glissez vos fichiers ici"
        description="Images JPG, PNG ou WebP jusqu’à 10 Mo ; PDF jusqu’à 20 Mo."
        className="min-h-[230px]"
      />

     <InfoNote
  message="Un texte alternatif vous sera demandé pour chaque image."
  variant="muted"
/>
    </div>
  }
  icon={<Upload size={25} />}
  confirmLabel="Déposer"
  cancelLabel="Fermer"
  variant="primary"
/>
    </div>
  );
}
