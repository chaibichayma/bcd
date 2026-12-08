
import { useMemo, useState } from "react";
import {
  Plus,
  List,
  FileText,
  Newspaper,
  CalendarClock,
  Pencil,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { Filters, type FilterConfig } from "@/components/common/filters";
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
  newsTotalCount,
  newsStatusStyles,
} from "../data/news.data";

import type { NewsItem, NewsStatus } from "../types/news.types";
import { Navigate } from "react-router";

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

  const iconMap: Record<NewsStatus, React.ReactNode> = {
    published: <Newspaper size={15} />,
    scheduled: <CalendarClock size={15} />,
    draft: <Pencil size={15} />,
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
      <span className="text-base font-medium text-[#596579]">
        FR + EN
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFF5DF] px-2.5 py-1.5 text-sm font-semibold text-[#856315]">
      <AlertTriangle size={14} />
      {language}
    </span>
  );
}

export function NewsPage({
  onCreateResource,
  onCreateNews,
  onOpenNews,
}: NewsPageProps) {
  const [news, setNews] = useState<NewsItem[]>(initialNews);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [language, setLanguage] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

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

  const totalPages = Math.max(
    1,
    Math.ceil(filteredNews.length / pageSize)
  );

  const currentNews = filteredNews.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetPage = () => setCurrentPage(1);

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
      className: "min-w-[240px]",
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
      className: "min-w-[190px]",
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
      className: "min-w-[220px]",
    },
  ];

  const handleOpenNews = (item: NewsItem) => {
    if (onOpenNews) {
      onOpenNews(item);
    } else {
      console.log("Ouvrir le contenu :", item);
    }
  };

  const columns: DataTableColumn<NewsItem>[] = [
    {
      key: "title",
      header: "Titre",
      className: "min-w-[480px]",
      render: (item: NewsItem) => (
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E8ECF4] text-[#303A75]">
            {item.category === "news" ? (
              <Newspaper size={21} />
            ) : (
              <FileText size={21} />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-lg font-bold text-[#202A44]">
              {item.title}
            </span>

            <span className="text-sm text-[#667085]">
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
      className: "min-w-[130px]",
      render: (item: NewsItem) => (
        <NewsLanguageBadge language={item.languages} />
      ),
    },
    {
      key: "status",
      header: "État",
      className: "min-w-[160px]",
      render: (item: NewsItem) => (
        <NewsStatusBadge item={item} />
      ),
    },
    {
      key: "publicationDate",
      header: "Publication",
      align: "center",
      showSortIcon: true,
      className: "min-w-[190px]",
      render: (item: NewsItem) => (
        <span className="whitespace-nowrap text-base text-[#596579]">
          {item.publicationDate ?? "—"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "center",
      className: "w-[70px]",
      render: (item: NewsItem) => (
        <button
          type="button"
          onClick={() => handleOpenNews(item)}
          aria-label={`Ouvrir les actions pour ${item.title}`}
          className="rounded-lg p-2 text-[#667085] transition-colors hover:bg-[#EEF1F6] hover:text-[#303A75]"
        >
          <List size={21} />
        </button>
      ),
    },
  ];

  return (
    <div className="w-full space-y-5">
      <SummaryHeader
        title="Actualités et ressources"
        description="Publiées par l’administration seule, en français et en anglais."
        titleClassName="text-[34px]"
        descriptionClassName="text-lg"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <AppButton
              variant="secondary"
              label="Nouvelle ressource"
              icon={<Plus size={20} />}
              onClick={onCreateResource ?? (() => console.log("Nouvelle ressource"))}
              className="h-[60px] px-6 text-lg"
            />

            <AppButton
  variant="primary"
  label="Nouvelle actualité"
  icon={<Plus size={20} />}
  onClick={() => navigate("/bcd/news/new")}
  className="h-[60px] px-6 text-lg"
/>
          </div>
        }
      />

      <Filters
        searchValue={search}
        onSearchChange={(value: string) => {
          setSearch(value);
          resetPage();
        }}
        searchPlaceholder="Titre..."
        filters={filters}
        className="rounded-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
        <DataTable<NewsItem>
          columns={columns}
          data={currentNews}
          getRowKey={(item: NewsItem) => item.id}
          emptyMessage="Aucune actualité ou ressource trouvée."
        />

        <div className="border-t border-[#E1E5EB] px-4 py-3">
          <Pagination
            currentPage={currentPage}
            totalItems={filteredNews.length}
            pageSize={pageSize}
            totalPages={totalPages}
            onPageChange={(page: number) => setCurrentPage(page)}
          />
        </div>
      </div>
    </div>
  );
}
