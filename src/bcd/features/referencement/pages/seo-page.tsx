
import { useMemo, useState } from "react";

import { PageHeader } from "@/components/common/page-header";
import { FilterTabs } from "@/components/common/filter-tabs";
import { Pagination } from "@/components/common/pagination";

import { SeoModelsTable } from "../components/seo-models-table";
import { RecentRedirects } from "../components/recent-redirects";
import { SeoSiteRobotsCard } from "../components/seo-site-robots-card";

import { seoModels, seoTabs } from "../data/seo.data";
import { seoRedirects } from "../data/seo-redirects.data";

import type { SeoTab } from "../types/seo.types";

const PAGE_SIZE = 7;

export function SeoPage() {
  const [activeTab, setActiveTab] = useState<SeoTab>("models");
  const [currentPage, setCurrentPage] = useState(1);

  // PAGINATION
  const totalItems = seoModels.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / PAGE_SIZE)
  );

  const paginatedModels = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return seoModels.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );
  }, [currentPage]);

  // CHANGEMENT D'ONGLET
  const handleTabChange = (value: string) => {
    setActiveTab(value as SeoTab);
    setCurrentPage(1);
  };

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="w-full min-w-0 flex-1">
          <PageHeader
            title="Référencement"
            description="Les règles par défaut pour tout le site. Chaque contenu peut les remplacer dans son volet « Référencement »."
          />
        </div>
      </div>

      {/* ONGLETS */}
      <div className="w-full min-w-0 overflow-x-auto rounded-xl bg-[#E8ECF5] p-2 sm:p-3">
        <FilterTabs
          tabs={seoTabs}
          value={activeTab}
          onChange={handleTabChange}
          size="large"
          className="max-w-full"
        />
      </div>

      {/* RÉSULTATS */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-4">

        {/* MODÈLES SEO */}
        {activeTab === "models" && (
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE3ED] bg-white shadow-sm">

            <div className="w-full min-w-0 overflow-x-auto">
              <SeoModelsTable models={paginatedModels} />
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-[#DDE3ED] p-3 sm:px-4 sm:py-4 md:px-6">
              <Pagination
                currentPage={currentPage}
                totalItems={totalItems}
                pageSize={PAGE_SIZE}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>

          </section>
        )}

        {/* REDIRECTIONS */}
        {activeTab === "redirects" && (
          <section className="w-full min-w-0 rounded-2xl border border-[#DDE3ED] bg-white p-3 shadow-sm sm:p-4 md:p-6">
            <p className="text-base text-[#667085] sm:text-lg">
              Gestion des redirections à ajouter.
            </p>
          </section>
        )}

        {/* SITEMAP */}
        {activeTab === "sitemap" && (
          <section className="w-full min-w-0 rounded-2xl border border-[#DDE3ED] bg-white p-3 shadow-sm sm:p-4 md:p-6">
            <p className="text-base text-[#667085] sm:text-lg">
              Configuration du plan du site et du fichier robots à ajouter.
            </p>
          </section>
        )}

      </div>

      {/* REDIRECTIONS RÉCENTES ET ROBOTS */}
      <div className="grid w-full min-w-0 grid-cols-1 items-start gap-4 sm:gap-6 xl:grid-cols-[1.6fr_1fr]">

        <div className="w-full min-w-0">
          <RecentRedirects
            redirects={seoRedirects}
            onAdd={() => console.log("Ajouter une redirection")}
          />
        </div>

        <div className="w-full min-w-0">
          <SeoSiteRobotsCard />
        </div>

      </div>

    </div>
  );
}
