
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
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

  const filteredItems = useMemo(() => {
    if (activeTab === "structure-types") {
      return items;
    }

    return [];
  }, [activeTab, items]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredItems.slice(startIndex, startIndex + pageSize);
  }, [filteredItems, currentPage]);

  const handleTabChange = (value: string) => {
    setActiveTab(value as ReferentialTabValue);
    setCurrentPage(1);
  };

  const handleToggle = (id: number, active: boolean) => {
    setItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id ? { ...item, active } : item
      )
    );
  };

  const handleAddSection = () => {
    console.log("Ajouter une nouvelle valeur au référentiel :", activeTab);
  };

  return (
    <div className="space-y-6">
      <SummaryHeader
        title="Référentiels"
        description="Les 13 listes fermées qui alimentent les formulaires, les filtres et les décisions de l’administration. Chaque libellé existe en français et en anglais ; une valeur utilisée se désactive, elle ne se supprime pas."
        titleClassName="text-3xl font-bold text-[#202A44]"
        descriptionClassName="max-w-[850px] text-lg leading-relaxed text-[#667085]"
        actions={
          <AppButton
            variant="primary"
            label="Ajouter un secteur"
            icon={<Plus size={20} />}
            onClick={handleAddSection}
            className="h-[60px] px-6 text-lg"
          />
        }
      />

      <div className="rounded-xl bg-[#E8ECF5] p-3">
        <FilterTabs
          tabs={referentialTabs}
          value={activeTab}
          onChange={handleTabChange}
          size="large"
        />
      </div>

      <WhiteCard className="!p-0 !overflow-hidden">
  <ReferentialsTable
    data={paginatedItems}
    onToggle={handleToggle}
  />

  <div className="border-t border-[#DDE3ED] px-6 py-4">
    <Pagination
      currentPage={currentPage}
      totalItems={totalItems}
      pageSize={pageSize}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
    />
  </div>
</WhiteCard>
    </div>
  );
}
