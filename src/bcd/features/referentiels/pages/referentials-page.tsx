
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { AppButton } from "@/components/common/app-button";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Pagination } from "@/components/common/pagination";

import { ReferentialsTable } from "../components/referentials-table";

import {
  referentialTabs,
  structureTypesData,
} from "../data/referentials.data";

import type {
  ReferentialItem,
  ReferentialTabValue,
} from "../types/referentials.types";
import { ReferentialForm } from "./ReferentialForm";

export function ReferentialsPage() {
  const [activeTab, setActiveTab] =
    useState<ReferentialTabValue>("structure-types");

  const [items, setItems] =
    useState<ReferentialItem[]>(structureTypesData);

  const [currentPage, setCurrentPage] = useState(1);

  // MODE DU FORMULAIRE
  const [formMode, setFormMode] =
    useState<"create" | "edit" | null>(null);

  const [editingItem, setEditingItem] =
    useState<ReferentialItem | null>(null);

  const pageSize = 6;

  // NOM DU RÉFÉRENTIEL ACTUEL
  const currentTabLabel =
    referentialTabs.find((tab) => tab.value === activeTab)?.label ??
    "Référentiels";

  // AJOUTER
  const handleAddSection = () => {
    setEditingItem(null);
    setFormMode("create");
  };

  // MODIFIER
  const handleEdit = (item: ReferentialItem) => {
    setEditingItem(item);
    setFormMode("edit");
  };

  // SUPPRIMER
  const handleDelete = (item: ReferentialItem) => {
    setItems((previous) =>
      previous.filter((current) => current.id !== item.id)
    );
  };

  // ACTIVER OU DÉSACTIVER
  const handleToggle = (id: number, active: boolean) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, active } : item
      )
    );
  };

  // ENREGISTRER
  const handleSave = (savedItem: ReferentialItem) => {
    if (formMode === "edit") {
      setItems((previous) =>
        previous.map((item) =>
          item.id === savedItem.id ? savedItem : item
        )
      );
    } else {
      setItems((previous) => [savedItem, ...previous]);
    }

    setFormMode(null);
    setEditingItem(null);
    setCurrentPage(1);
  };

  // ANNULER
  const handleCancel = () => {
    setFormMode(null);
    setEditingItem(null);
  };

  // FILTRAGE
  const filteredItems = useMemo(() => {
    if (activeTab === "structure-types") {
      return items;
    }

    return [];
  }, [activeTab, items]);

  // PAGINATION
  const totalItems = filteredItems.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  );

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return filteredItems.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [filteredItems, currentPage]);

  // CHANGEMENT D'ONGLET
  const handleTabChange = (value: string) => {
    setActiveTab(value as ReferentialTabValue);
    setCurrentPage(1);
  };

  // AFFICHER LE FORMULAIRE
  if (formMode !== null) {
    return (
      <ReferentialForm
        item={formMode === "edit" ? editingItem : null}
        tabLabel={currentTabLabel}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">
      {/* EN-TÊTE */}
      <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="w-full min-w-0 flex-1">
          <PageHeader
            title="Référentiels"
            description="Les 13 listes fermées qui alimentent les formulaires, les filtres et les décisions de l’administration. Chaque libellé existe en français et en anglais ; une valeur utilisée se désactive, elle ne se supprime pas."
          />
        </div>

        {/* ACTION PRINCIPALE */}
        <div className="w-full min-w-0 sm:w-auto">
          <AppButton
            variant="primary"
            label={`Ajouter ${activeTab === "structure-types" ? "un secteur" : "une valeur"}`}
            icon={<Plus size={20} />}
            onClick={handleAddSection}
            className="h-10 w-full px-4 text-sm sm:h-12 sm:w-auto sm:px-5 sm:text-base lg:h-[60px] lg:px-6 lg:text-lg"
          />
        </div>
      </div>

      {/* ONGLETS */}
      <div className="w-full min-w-0 overflow-x-auto rounded-xl bg-[#E8ECF5] p-2 sm:p-3">
        <FilterTabs
          tabs={referentialTabs}
          value={activeTab}
          onChange={handleTabChange}
          size="large"
          className="max-w-full"
        />
      </div>

      {/* TABLEAU */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-4">
        <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white shadow-sm">
          <div className="w-full min-w-0 overflow-x-auto">
            <ReferentialsTable
              data={paginatedItems}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>

          {/* PAGINATION */}
          <div className="w-full min-w-0 border-t border-[#DDE3ED] p-3 sm:px-4 sm:py-4 md:px-6">
            <Pagination
              currentPage={currentPage}
              totalItems={totalItems}
              pageSize={pageSize}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
