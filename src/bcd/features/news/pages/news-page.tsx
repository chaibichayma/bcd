
import { useMemo, useState } from "react";
import { createTableActionColumns } from "@/components/common/table-action-columns";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
import {
  Plus,
  List,
  FileText,
  Newspaper,
  CalendarClock,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import {
  Filters,
  type FilterConfig,
} from "@/components/common/filters";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { Pagination } from "@/components/common/pagination";
import { StatusBadge } from "@/components/common/status-badge";

import {
  initialNews,
  newsCategoryOptions,
  newsStatusOptions,
  newsLanguageOptions,
  newsStatusStyles,
} from "../data/news.data";

import type { NewsItem, NewsStatus } from "../types/news.types";

const pageSize = 4;

interface NewsPageProps {
  onCreateResource?: () => void;
  onCreateNews?: () => void;
  onOpenNews?: (news: NewsItem) => void;
}

function NewsStatusBadge({ item }: { item: NewsItem }) {
  const statusMap: Record<
    NewsStatus,
    "published" | "warning" | "draft"
  > = {
    published: "published",
    scheduled: "warning",
    draft: "draft",
  };

  return (
    <StatusBadge
      status={statusMap[item.status]}
      label={item.statusLabel}
      className={newsStatusStyles[item.status]}
    />
  );
}

function NewsLanguageBadge({ language }: { language: string }) {
  if (language === "FR + EN") {
    return (
      <span className="whitespace-nowrap text-sm font-medium text-[#596579] sm:text-base">
        FR + EN
      </span>
    );
  }

  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-[#FFF5DF] px-2.5 py-1.5 text-sm font-semibold text-[#856315]">
      <AlertTriangle size={14} className="shrink-0" />
      {language}
    </span>
  );
}

export function NewsPage({
  onCreateResource,
  onCreateNews,
  onOpenNews,
}: NewsPageProps) {
  const [news] = useState<NewsItem[]>(initialNews);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [language, setLanguage] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const navigate = useNavigate();

  // FILTRAGE DES ACTUALITÉS
  const filteredNews = useMemo(() => {
    return news.filter((item: NewsItem) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.author.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "all" || item.category === category;

      const matchesStatus =
        status === "all" || item.status === status;

      const matchesLanguage =
        language === "all" || item.languages === language;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesLanguage
      );
    });
  }, [news, search, category, status, language]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredNews.length / pageSize)
  );

  const currentNews = filteredNews.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetPage = () => setCurrentPage(1);

  // FILTRES
  const filters: FilterConfig[] = [
    {
      id: "category",
      value: category,
      placeholder: "Actualités et ressources",
      options: newsCategoryOptions,
      onChange: (value: string) => {
        setCategory(value);
        resetPage();
      },
      className: "w-full min-w-0 sm:min-w-[240px]",
    },
    {
      id: "status",
      value: status,
      placeholder: "Tous les états",
      options: newsStatusOptions,
      onChange: (value: string) => {
        setStatus(value);
        resetPage();
      },
      className: "w-full min-w-0 sm:min-w-[190px]",
    },
    {
      id: "language",
      value: language,
      placeholder: "Toutes",
      options: newsLanguageOptions,
      onChange: (value: string) => {
        setLanguage(value);
        resetPage();
      },
      className: "w-full min-w-0 sm:min-w-[220px]",
    },
  ];

  // OUVRIR UNE ACTUALITÉ
  const handleOpenNews = (item: NewsItem) => {
    if (onOpenNews) {
      onOpenNews(item);
    } else {
      console.log("Ouvrir le contenu :", item);
    }
  };

  // MODIFIER UNE ACTUALITÉ OU UNE RESSOURCE
const handleEditItem = (item: NewsItem) => {
  const isResource = item.category !== "news";

  navigate(
    isResource
      ? `/bcd/resources/${item.id}/edit`
      : `/bcd/news/${item.id}/edit`,
    {
      state: { item },
    }
  );
};

// OUVRIR LA CONFIRMATION DE SUPPRESSION
const handleDeleteItem = (item: NewsItem) => {
  setSelectedNews(item);
  setIsDeleteDialogOpen(true);
};

// CONFIRMER LA SUPPRESSION
const handleConfirmDelete = () => {
  if (!selectedNews) return;

  console.log("Élément à supprimer :", selectedNews);

  // À connecter au backend.

  setSelectedNews(null);
  setIsDeleteDialogOpen(false);
};

// ANNULER LA SUPPRESSION
const handleCloseDeleteDialog = () => {
  setSelectedNews(null);
  setIsDeleteDialogOpen(false);
};

  // COLONNES DU TABLEAU
  const columns: DataTableColumn<NewsItem>[] = [
    {
      key: "title",
      header: "Titre",
      className: "min-w-[320px] sm:min-w-[480px]",
      render: (item: NewsItem) => (
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8ECF4] text-[#303A75] sm:size-11">
            {item.category === "news" ? (
              <Newspaper size={21} />
            ) : (
              <FileText size={21} />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <span className="break-words text-base font-bold text-[#202A44] sm:text-lg">
              {item.title}
            </span>

            <span className="break-words text-sm text-[#667085]">
              {item.categoryLabel}
              {item.resourceType && ` · ${item.resourceType}`}
              {" · "}
              {item.author}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "languages",
      header: "Langues",
      className: "min-w-[110px] sm:min-w-[130px]",
      render: (item: NewsItem) => (
        <NewsLanguageBadge language={item.languages} />
      ),
    },
    {
      key: "status",
      header: "État",
      className: "min-w-[140px] sm:min-w-[160px]",
      render: (item: NewsItem) => (
        <NewsStatusBadge item={item} />
      ),
    },
    {
      key: "publicationDate",
      header: "Publication",
      align: "center",
      showSortIcon: true,
      className: "min-w-[150px] sm:min-w-[190px]",
      render: (item: NewsItem) => (
        <span className="whitespace-nowrap text-sm text-[#596579] sm:text-base">
          {item.publicationDate ?? "—"}
        </span>
      ),
    },
    ...createTableActionColumns<NewsItem>({
  onDelete: handleDeleteItem,
  onEdit: handleEditItem,
}),
  ];

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="w-full min-w-0">
        <PageHeader
          title="Actualités et ressources"
          description="Publiées par l’administration seule, en français et en anglais."
          actions={
            <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
              <AppButton
                variant="secondary"
                label="Nouvelle ressource"
                icon={<Plus size={20} />}
                onClick={
                  onCreateResource ??
                  (() => console.log("Nouvelle ressource"))
                }
                className="h-10 w-full px-3 text-sm sm:h-12 sm:w-auto sm:px-4 sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
              />

              <AppButton
                variant="primary"
                label="Nouvelle actualité"
                icon={<Plus size={20} />}
                onClick={() => {
                  if (onCreateNews) {
                    onCreateNews();
                  } else {
                    navigate("/bcd/news/new");
                  }
                }}
                className="h-10 w-full px-3 text-sm sm:h-12 sm:w-auto sm:px-4 sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
              />
            </div>
          }
        />
      </div>

      {/* RECHERCHE ET FILTRES */}
      <div className="w-full min-w-0">
        <Filters
          searchValue={search}
          onSearchChange={(value: string) => {
            setSearch(value);
            resetPage();
          }}
          searchPlaceholder="Titre..."
          filters={filters}
          className="w-full min-w-0 rounded-2xl"
        />
      </div>

      {/* RÉSULTATS */}
      {filteredNews.length > 0 ? (
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* NOMBRE DE RÉSULTATS */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-700">
                {filteredNews.length} actualités et ressources
              </span>{" "}
              correspondent à vos critères.
            </p>
          </div>

          {/* TABLEAU */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white shadow-sm">

            <div className="w-full min-w-0 overflow-x-auto">
              <DataTable<NewsItem>
                columns={columns}
                data={currentNews}
                getRowKey={(item: NewsItem) => item.id}
                emptyMessage="Aucune actualité ou ressource trouvée."
              />
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-[#E1E5EB] p-3 sm:p-4">
              <Pagination
                currentPage={currentPage}
                totalItems={filteredNews.length}
                pageSize={pageSize}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </section>
        </div>
      ) : (
        /* AUCUN RÉSULTAT */
        <div className="w-full min-w-0 rounded-2xl border border-[#DCE1EA] bg-white p-6 text-center">
          <p className="font-semibold text-[#202A44]">
            Aucune actualité ou ressource trouvée.
          </p>

          <p className="mt-2 text-sm text-[#667085]">
            Modifiez votre recherche ou retirez un ou plusieurs filtres.
          </p>
        </div>
      )}

      <ConfirmationDialog
  open={isDeleteDialogOpen}
  onClose={handleCloseDeleteDialog}
  onConfirm={handleConfirmDelete}
  title="Confirmer la suppression"
  description={
    <>
      Êtes-vous sûre de vouloir supprimer{" "}
      <strong>{selectedNews?.title}</strong> ?
      Cette action est irréversible.
    </>
  }
  confirmLabel="Confirmer la suppression"
  cancelLabel="Annuler"
  variant="danger"
/>
    </div>
  );
}
