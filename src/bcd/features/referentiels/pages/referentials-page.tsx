
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { WhiteCard } from "@/components/common/white-card";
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

export function ReferentialsPage() {
  const [activeTab, setActiveTab] =
    useState<ReferentialTabValue>("structure-types");

  const [items, setItems] =
    useState<ReferentialItem[]>(structureTypesData);

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  // FILTRAGE DES RÉFÉRENTIELS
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

  // ACTIVER OU DÉSACTIVER UN RÉFÉRENTIEL
  const handleToggle = (id: number, active: boolean) => {
    setItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id ? { ...item, active } : item
      )
    );
  };

  // AJOUTER UNE SECTION
  const handleAddSection = () => {
    console.log(
      "Ajouter une nouvelle valeur au référentiel :",
      activeTab
    );
  };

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
            label="Ajouter un secteur"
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

      {/* RÉSULTATS */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-4">

        {/* TABLEAU */}
        <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white shadow-sm">
          <div className="w-full min-w-0 overflow-x-auto">
            <ReferentialsTable
              data={paginatedItems}
              onToggle={handleToggle}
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
