
import { useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Pagination } from "@/components/common/pagination";

import { SeoModelsTable } from "../components/seo-models-table";
import { seoModels, seoTabs } from "../data/seo.data";

import type { SeoTab } from "../types/seo.types";
import { RecentRedirects } from "../components/recent-redirects";
import { seoRedirects } from "../data/seo-redirects.data";
import { SeoSiteRobotsCard } from "../components/seo-site-robots-card";

const PAGE_SIZE = 7;

export function SeoPage() {
  const [activeTab, setActiveTab] = useState<SeoTab>("models");
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(seoModels.length / PAGE_SIZE);

  const paginatedModels = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return seoModels.slice(startIndex, startIndex + PAGE_SIZE);
  }, [currentPage]);

  const handleTabChange = (value: string) => {
    setActiveTab(value as SeoTab);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <SummaryHeader
        title="Référencement"
        description="Les règles par défaut pour tout le site. Chaque contenu peut les remplacer dans son volet « Référencement »."
        icon={<Globe size={25} className="text-[#303A75]" />}
        titleClassName="text-3xl font-bold text-[#202A44]"
        descriptionClassName="max-w-[900px] text-lg leading-relaxed text-[#667085]"
      />

      <FilterTabs
        tabs={seoTabs}
        value={activeTab}
        onChange={handleTabChange}
        size="large"
      />

      {activeTab === "models" && (
        <div className="w-full space-y-5 rounded-2xl border border-[#DDE3ED] bg-white p-6">
  <SeoModelsTable models={paginatedModels} />

  <Pagination
    currentPage={currentPage}
    totalItems={seoModels.length}
    pageSize={PAGE_SIZE}
    totalPages={totalPages}
    onPageChange={setCurrentPage}
  />
</div>
      )}

      {activeTab === "redirects" && (
        <div className="rounded-xl border border-[#DDE3ED] bg-white p-8">
          <p className="text-lg text-[#667085]">
            Gestion des redirections à ajouter.
          </p>
        </div>
      )}

      {activeTab === "sitemap" && (
        <div className="rounded-xl border border-[#DDE3ED] bg-white p-8">
          <p className="text-lg text-[#667085]">
            Configuration du plan du site et du fichier robots à ajouter.
          </p>
        </div>
      )}

     <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
  <RecentRedirects
    redirects={seoRedirects}
    onAdd={() => console.log("Ajouter une redirection")}
  />

  <SeoSiteRobotsCard />
</div>
    </div>
  );
}
