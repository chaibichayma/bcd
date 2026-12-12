
import { useMemo, useState } from "react";
import { Download, ShieldCheck } from "lucide-react";

import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { InfoNote } from "@/components/common/info-note";
import { Pagination } from "@/components/common/pagination";
import { EmptyState } from "@/components/common/empty-state";

import { ActivityFilters } from "../components/activity-filters";
import { ActivityTable } from "../components/activity-table";

import { initialActivities } from "../data/activity.data";

import type { ActivityEntry } from "../types/activity.types";

const PAGE_SIZE = 10;

export default function ActivityPage() {
  const [activities] = useState<ActivityEntry[]>(initialActivities);

  const [search, setSearch] = useState("");
  const [author, setAuthor] = useState("all");
  const [domain, setDomain] = useState("all");
  const [type, setType] = useState("all");
  const [period, setPeriod] = useState("7");

  const [currentPage, setCurrentPage] = useState(1);

  // FILTRAGE
  const filteredActivities = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return activities.filter((activity) => {
      const matchesSearch =
        !searchValue ||
        activity.author.toLowerCase().includes(searchValue) ||
        activity.type.toLowerCase().includes(searchValue) ||
        activity.action.toLowerCase().includes(searchValue) ||
        activity.target.toLowerCase().includes(searchValue);

      const matchesAuthor =
        author === "all" || activity.author === author;

      const matchesDomain =
        domain === "all" || activity.domain === domain;

      const matchesType =
        type === "all" || activity.type === type;

      return (
        matchesSearch &&
        matchesAuthor &&
        matchesDomain &&
        matchesType
      );
    });
  }, [activities, search, author, domain, type]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredActivities.length / PAGE_SIZE)
  );

  const currentActivities = filteredActivities.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  // RÉINITIALISER LA PAGE
  const resetPage = () => {
    setCurrentPage(1);
  };

  // EXPORT CSV
  const handleExport = () => {
    const headers = [
      "Date",
      "Auteur",
      "Type",
      "Action",
      "Cible",
      "Domaine",
    ];

    const rows = filteredActivities.map((activity) => [
      activity.date,
      activity.author,
      activity.type,
      activity.action,
      activity.target,
      activity.domain,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(";")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "journal-activite.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const hasActivities = filteredActivities.length > 0;
  const hasAnyActivities = activities.length > 0;

  return (
    <div className="w-full min-w-0 space-y-5 p-3 sm:space-y-6 sm:p-4 md:p-6">

      {/* EN-TÊTE */}
      <div className="w-full min-w-0">
        <SummaryHeader
          title="Journal d'activité"
          description="Qui a fait quoi, et quand. En lecture seule : aucune entrée ne peut être modifiée ni supprimée, y compris par le Super Admin."
          className="w-full min-w-0"
          titleClassName="text-xl sm:text-2xl md:text-3xl"
          descriptionClassName="text-sm leading-6 sm:text-base md:text-lg"
          actions={
            <AppButton
              variant="outline-blue"
              label="Exporter le journal filtré"
              icon={<Download size={19} />}
              onClick={handleExport}
              className="w-full whitespace-nowrap sm:w-auto"
            />
          }
        />
      </div>

      {/* RECHERCHE ET FILTRES */}
      <div className="w-full min-w-0">
        <ActivityFilters
          search={search}
          onSearchChange={(value) => {
            setSearch(value);
            resetPage();
          }}
          author={author}
          onAuthorChange={(value) => {
            setAuthor(value);
            resetPage();
          }}
          domain={domain}
          onDomainChange={(value) => {
            setDomain(value);
            resetPage();
          }}
          type={type}
          onTypeChange={(value) => {
            setType(value);
            resetPage();
          }}
          period={period}
          onPeriodChange={(value) => {
            setPeriod(value);
            resetPage();
          }}
        />
      </div>

      {/* INFORMATIONS */}
      <div className="w-full min-w-0">
        <InfoNote
          message={
            <>
              <strong className="text-[#667085]">
                {filteredActivities.length} entrées
              </strong>{" "}
              sur la période sélectionnée · les actions faites à la place
              d'un membre sont repérées par{" "}
              <ShieldCheck
                size={15}
                className="inline-block align-middle"
              />
            </>
          }
          className="text-sm leading-6 sm:text-base"
        />
      </div>

      {/* RÉSULTATS */}
      {hasActivities ? (
        <div className="grid w-full min-w-0 grid-cols-1 gap-4">

          {/* TABLEAU */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#DDE2EA] bg-white shadow-sm">

            {/* SCROLL HORIZONTAL DU TABLEAU UNIQUEMENT */}
            <div className="w-full min-w-0 overflow-x-auto overscroll-x-contain">
              <ActivityTable activities={currentActivities} />
            </div>

            {/* PAGINATION */}
            <div className="w-full min-w-0 border-t border-[#DDE2EA] p-3 sm:p-4">
              <Pagination
                currentPage={currentPage}
                totalItems={filteredActivities.length}
                pageSize={PAGE_SIZE}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                className="w-full min-w-0 flex-col items-start sm:flex-row sm:items-center"
              />
            </div>

          </section>
        </div>
      ) : (
        /* AUCUN RÉSULTAT */
        <div className="w-full min-w-0">
          <EmptyState
            icon={ShieldCheck}
            title={
              hasAnyActivities
                ? "Aucune activité ne correspond à votre recherche"
                : "Aucune activité pour le moment"
            }
            description={
              hasAnyActivities
                ? "Essayez de modifier vos critères de recherche ou vos filtres."
                : "Les actions effectuées dans l'administration apparaîtront ici."
            }
          />
        </div>
      )}

    </div>
  );
}
