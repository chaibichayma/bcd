
import { useMemo, useState } from "react";
import type { ReactNode } from "react";

import {
  Hourglass,
  Building2,
  Award,
  Box,
  Target,
  CalendarDays,
  Info,
  Pencil,
  Check,
  X,
} from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import {
  Filters,
  type FilterConfig,
} from "@/components/common/filters";
import { SelectionToolbar } from "@/components/common/selection-toolbar";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { Pagination } from "@/components/common/pagination";
import { AppButton } from "@/components/common/app-button";

import {
  initialMemberContents,
  memberContentCounts,
  memberContentCategoryOptions,
  memberContentRequestOptions,
  requestTypeStyles,
} from "../data/member-content.data";

import type {
  MemberContent,
  MemberContentTab,
  RequestType,
} from "../types/member-content.types";

const pageSize = 6;

const memberContentTabs: {
  label: string;
  value: MemberContentTab;
  icon: ReactNode;
}[] = [
  {
    label: `À valider  ${memberContentCounts.all}`,
    value: "all",
    icon: <Hourglass size={18} />,
  },
  {
    label: `Structures  ${memberContentCounts.structure}`,
    value: "structure",
    icon: <Building2 size={18} />,
  },
  {
    label: `Experts  ${memberContentCounts.expert}`,
    value: "expert",
    icon: <Award size={18} />,
  },
  {
    label: `Produits et services  ${memberContentCounts.productsServices}`,
    value: "products-services",
    icon: <Box size={18} />,
  },
  {
    label: `Opportunités  ${memberContentCounts.opportunity}`,
    value: "opportunity",
    icon: <Target size={18} />,
  },
  {
    label: `Événements Agenda  ${memberContentCounts.event}`,
    value: "event",
    icon: <CalendarDays size={18} />,
  },
];

function RequestBadge({
  content,
}: {
  content: MemberContent;
}) {
  const iconByType: Record<RequestType, ReactNode> = {
    new: <Hourglass size={15} />,
    modification: <Info size={15} />,
    republication: <Pencil size={15} />,
  };

  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${requestTypeStyles[content.requestType]}`}
    >
      {iconByType[content.requestType]}

      <span>
        {content.requestLabel}
        {content.requestDescription &&
          ` · ${content.requestDescription}`}
      </span>
    </span>
  );
}

export function MemberContentPage() {
  const [contents, setContents] = useState<MemberContent[]>(
    initialMemberContents
  );

  const [activeTab, setActiveTab] =
    useState<MemberContentTab>("all");

  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("all");
  const [requestType, setRequestType] = useState<string>("all");

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredContents = useMemo(() => {
    return contents.filter((content: MemberContent) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        content.title.toLowerCase().includes(searchText) ||
        content.author.toLowerCase().includes(searchText);

      const matchesTab =
        activeTab === "all" ||
        (activeTab === "products-services" &&
          ["product", "service"].includes(content.category)) ||
        content.category === activeTab;

      const matchesCategory =
        category === "all" || content.category === category;

      const matchesRequest =
        requestType === "all" ||
        content.requestType === requestType;

      return (
        matchesSearch &&
        matchesTab &&
        matchesCategory &&
        matchesRequest
      );
    });
  }, [contents, search, activeTab, category, requestType]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredContents.length / pageSize)
  );

  const currentContents = filteredContents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const allCurrentSelected =
    currentContents.length > 0 &&
    currentContents.every((content: MemberContent) =>
      selectedIds.includes(content.id)
    );

  const toggleSelection = (id: number) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((selectedId) => selectedId !== id)
        : [...previous, id]
    );
  };

  const toggleSelectAll = () => {
    const visibleIds = currentContents.map(
      (content: MemberContent) => content.id
    );

    setSelectedIds((previous) =>
      allCurrentSelected
        ? previous.filter((id) => !visibleIds.includes(id))
        : [...new Set([...previous, ...visibleIds])]
    );
  };

  const handleValidate = (ids: number[]) => {
    setContents((previous) =>
      previous.filter((content) => !ids.includes(content.id))
    );

    setSelectedIds((previous) =>
      previous.filter((id) => !ids.includes(id))
    );
  };

  const handleReject = (id: number) => {
    console.log("Refuser le contenu :", id);
  };

  const resetPage = () => {
    setCurrentPage(1);
  };

  const filters: FilterConfig[] = [
    {
      id: "category",
      value: category,
      placeholder: "Tous les types",
      options: memberContentCategoryOptions,
      onChange: (value: string) => {
        setCategory(value);
        resetPage();
      },
      className: "min-w-[220px]",
    },
    {
      id: "request",
      value: requestType,
      placeholder: "Toutes",
      options: memberContentRequestOptions,
      onChange: (value: string) => {
        setRequestType(value);
        resetPage();
      },
      className: "min-w-[220px]",
    },
  ];

  const columns: DataTableColumn<MemberContent>[] = [
    {
      key: "selection",
      header: (
        <input
          type="checkbox"
          checked={allCurrentSelected}
          onChange={toggleSelectAll}
          aria-label="Tout sélectionner"
          className="size-5 cursor-pointer accent-[#303A75]"
        />
      ),
      className: "w-14",
      render: (content: MemberContent) => (
        <input
          type="checkbox"
          checked={selectedIds.includes(content.id)}
          onChange={() => toggleSelection(content.id)}
          aria-label={`Sélectionner ${content.title}`}
          className="size-5 cursor-pointer accent-[#303A75]"
        />
      ),
    },
    {
      key: "content",
      header: "Contenu",
      className: "min-w-[360px]",
      render: (content: MemberContent) => (
        <div className="flex flex-col gap-1">
          <span className="text-lg font-bold text-[#202A44]">
            {content.title}
          </span>

          <span className="text-base text-[#667085]">
            {content.categoryLabel} · {content.author}
          </span>
        </div>
      ),
    },
    {
      key: "request",
      header: "Demande",
      className: "min-w-[330px]",
      render: (content: MemberContent) => (
        <RequestBadge content={content} />
      ),
    },
    {
      key: "received",
      header: "Reçue",
      showSortIcon: true,
      className: "min-w-[120px]",
      render: (content: MemberContent) => (
        <span className="whitespace-nowrap text-lg text-[#596579]">
          {content.received}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      className: "min-w-[270px]",
      render: (content: MemberContent) => (
        <div className="flex items-center justify-end gap-2">
          <AppButton
            variant="outline-blue"
            label="Refuser"
            icon={<X size={19} />}
            onClick={() => handleReject(content.id)}
            className="h-12 min-w-[125px] px-4"
          />

          <AppButton
            variant="primary"
            label="Valider"
            icon={<Check size={19} />}
            onClick={() => handleValidate([content.id])}
            className="h-12 min-w-[125px] px-4"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-5">
      <SummaryHeader
        title="Contenus des membres"
        description="Produits et services, opportunités et événements Agenda sont validés avant leur mise en ligne, et chaque modification repasse par vous. Les fiches de structures et d’experts sont en ligne dès l’inscription, contrôlées après coup. Vous pouvez modifier, masquer ou supprimer tout contenu, avec un motif communiqué à son auteur."
        titleClassName="text-[34px]"
        descriptionClassName="max-w-[900px] text-lg leading-8"
      />

      <FilterTabs
        tabs={memberContentTabs}
        value={activeTab}
        onChange={(value: string) => {
          setActiveTab(value as MemberContentTab);
          resetPage();
          setSelectedIds([]);
        }}
        size="large"
        className="w-full justify-between rounded-none border-b border-[#DCE1EA] bg-transparent p-0"
      />

      <Filters
        searchValue={search}
        onSearchChange={(value: string) => {
          setSearch(value);
          resetPage();
        }}
        searchPlaceholder="Titre, auteur..."
        filters={filters}
      />

      <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white">
        <SelectionToolbar
          selectedCount={selectedIds.length}
          itemLabel="contenu"
          actions={[
            {
              label: "Valider la sélection",
              icon: <Check size={19} />,
              onClick: () => handleValidate(selectedIds),
            },
          ]}
          onDeselect={() => setSelectedIds([])}
        />

        <DataTable<MemberContent>
          columns={columns}
          data={currentContents}
          getRowKey={(content: MemberContent) => content.id}
          emptyMessage="Aucun contenu ne correspond à votre recherche."
        />

        <div className="border-t border-[#E1E5EB] px-4 py-3">
          <Pagination
            currentPage={currentPage}
            totalItems={filteredContents.length}
            pageSize={pageSize}
            totalPages={totalPages}
            onPageChange={(page: number) => setCurrentPage(page)}
          />
        </div>
      </div>
    </div>
  );
}
