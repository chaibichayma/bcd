
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { createTableActionColumns } from "@/components/common/table-action-columns";
import { ConfirmationDialog } from "@/components/common/confirmation-dialog";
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
  Plus,
} from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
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
import { MemberContentForm } from "../components/member-content-form";

const pageSize = 6;

const memberContentTabs: {
  label: string;
  value: MemberContentTab;
  icon: ReactNode;
}[] = [
  {
    label: `À valider ${memberContentCounts.all}`,
    value: "all",
    icon: <Hourglass size={18} />,
  },
  {
    label: `Structures ${memberContentCounts.structure}`,
    value: "structure",
    icon: <Building2 size={18} />,
  },
  {
    label: `Experts ${memberContentCounts.expert}`,
    value: "expert",
    icon: <Award size={18} />,
  },
  {
    label: `Produits et services ${memberContentCounts.productsServices}`,
    value: "products-services",
    icon: <Box size={18} />,
  },
  {
    label: `Opportunités ${memberContentCounts.opportunity}`,
    value: "opportunity",
    icon: <Target size={18} />,
  },
  {
    label: `Événements Agenda ${memberContentCounts.event}`,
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

      <span className="min-w-0 whitespace-normal break-words">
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

  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);

const [editingContent, setEditingContent] =
  useState<MemberContent | null>(null);


  const [selectedContent, setSelectedContent] =
  useState<MemberContent | null>(null);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
  useState(false);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // FILTRAGE DES CONTENUS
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

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredContents.length / pageSize)
  );

  const currentContents = filteredContents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // SÉLECTION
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

  // ACTIONS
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

  // CLIC SUR AJOUTER
const handleCreate = () => {
  setEditingContent(null);
  setFormMode("create");
};

// CLIC SUR MODIFIER
const handleEdit = (content: MemberContent) => {
  setEditingContent(content);
  setFormMode("edit");
};

  const handleDelete = (content: MemberContent) => {
  setSelectedContent(content);
  setIsDeleteDialogOpen(true);
};

const handleConfirmDelete = () => {
  if (!selectedContent) return;

  setContents((previous) =>
    previous.filter((content) => content.id !== selectedContent.id)
  );

  setSelectedIds((previous) =>
    previous.filter((id) => id !== selectedContent.id)
  );

  setSelectedContent(null);
  setIsDeleteDialogOpen(false);
};

const handleSaveContent = (savedContent: MemberContent) => {
  if (formMode === "edit") {
    setContents((previous) =>
      previous.map((content) =>
        content.id === savedContent.id ? savedContent : content
      )
    );
  } else {
    setContents((previous) => [savedContent, ...previous]);
  }

  setFormMode(null);
  setEditingContent(null);
  setCurrentPage(1);
};




  const resetPage = () => {
    setCurrentPage(1);
  };

  // FILTRES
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
      className: "w-full min-w-0 sm:min-w-[220px]",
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
      className: "w-full min-w-0 sm:min-w-[220px]",
    },
  ];

  // COLONNES DU TABLEAU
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
      className: "min-w-[280px] sm:min-w-[360px]",
      render: (content: MemberContent) => (
        <div className="flex min-w-0 flex-col gap-1">
          <span className="break-words text-base font-bold text-[#202A44] sm:text-lg">
            {content.title}
          </span>

          <span className="break-words text-sm text-[#667085] sm:text-base">
            {content.categoryLabel} · {content.author}
          </span>
        </div>
      ),
    },
    {
      key: "request",
      header: "Demande",
      className: "min-w-[260px] sm:min-w-[330px]",
      render: (content: MemberContent) => (
        <RequestBadge content={content} />
      ),
    },
    {
      key: "received",
      header: "Reçue",
      showSortIcon: true,
      className: "min-w-[110px] sm:min-w-[120px]",
      render: (content: MemberContent) => (
        <span className="whitespace-nowrap text-base text-[#596579] sm:text-lg">
          {content.received}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      className: "min-w-[230px] sm:min-w-[270px]",
      render: (content: MemberContent) => (
        <div className="flex items-center justify-end gap-2">
          <AppButton
            variant="outline-blue"
            label="Refuser"
            icon={<X size={19} />}
            onClick={() => handleReject(content.id)}
            className="h-10 min-w-[100px] px-2 sm:h-12 sm:min-w-[125px] sm:px-4"
          />

          <AppButton
            variant="primary"
            label="Valider"
            icon={<Check size={19} />}
            onClick={() => handleValidate([content.id])}
            className="h-10 min-w-[100px] px-2 sm:h-12 sm:min-w-[125px] sm:px-4"
          />
        </div>
      ),
    },

     ...createTableActionColumns<MemberContent>({
    onDelete: handleDelete,
    onEdit: handleEdit,
  }),
  ];
if (formMode !== null) {
  return (
    <MemberContentForm
      content={formMode === "edit" ? editingContent : null}
      onSave={handleSaveContent}
      onCancel={() => {
        setFormMode(null);
        setEditingContent(null);
      }}
    />
  );
}
  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="w-full min-w-0">
        <PageHeader
          title="Contenus des membres"
          description="Produits et services, opportunités et événements Agenda sont validés avant leur mise en ligne, et chaque modification repasse par vous. Les fiches de structures et d’experts sont en ligne dès l’inscription, contrôlées après coup. Vous pouvez modifier, masquer ou supprimer tout contenu, avec un motif communiqué à son auteur."
          actions={
          <AppButton
  variant="primary"
  label="Créer un contenu"
  icon={<Plus size={21} />}
  onClick={handleCreate}
  className="h-[50px] whitespace-nowrap px-7 text-xl"
/>
        }
        />
      </div>

      {/* ONGLETS */}
      <div className="w-full min-w-0 overflow-x-auto">
        <FilterTabs
          tabs={memberContentTabs}
          value={activeTab}
          onChange={(value: string) => {
            setActiveTab(value as MemberContentTab);
            resetPage();
            setSelectedIds([]);
          }}
          size="large"
          className="max-w-full"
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
          searchPlaceholder="Titre, auteur..."
          filters={filters}
        />
      </div>

      {/* RÉSULTATS */}
      {filteredContents.length > 0 ? (
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* NOMBRE DE RÉSULTATS */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <p className="break-words text-sm text-gray-500">
              <span className="font-bold text-gray-700">
                {filteredContents.length} contenus
              </span>{" "}
              correspondent à vos critères.
            </p>
          </div>

          {/* TABLEAU ET BARRE DE SÉLECTION */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">

            {/* BARRE DE SÉLECTION */}
            <div className="w-full min-w-0">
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
            </div>

            {/* TABLEAU */}
            <div className="w-full min-w-0 overflow-x-auto">
              <DataTable<MemberContent>
                columns={columns}
                data={currentContents}
                getRowKey={(content: MemberContent) => content.id}
                emptyMessage="Aucun contenu ne correspond à votre recherche."
              />
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-gray-200 p-3 sm:p-4">
              <Pagination
                currentPage={currentPage}
                totalItems={filteredContents.length}
                pageSize={pageSize}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </section>
        </div>
      ) : (
        /* AUCUN RÉSULTAT */
        <div className="w-full min-w-0 rounded-2xl border border-[#DDE2EA] bg-white p-6 text-center">
          <p className="font-semibold text-[#202A44]">
            Aucun contenu ne correspond à votre recherche.
          </p>
          <p className="mt-2 text-sm text-[#667085]">
            Modifiez vos critères ou sélectionnez un autre onglet.
          </p>
        </div>
      )}

      <ConfirmationDialog
  open={isDeleteDialogOpen}
  onClose={() => {
    setIsDeleteDialogOpen(false);
    setSelectedContent(null);
  }}
  onConfirm={handleConfirmDelete}
  title="Confirmer la suppression"
  description={
    <>
      Êtes-vous sûre de vouloir supprimer le contenu{" "}
      <strong>{selectedContent?.title}</strong> ?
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
