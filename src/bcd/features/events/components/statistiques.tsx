
import { useState } from "react";
import { Info } from "lucide-react";

import { StatsOverview } from "@/components/common/stats-overview";
import { Filters } from "@/components/common/filters";
import type { FilterConfig } from "@/components/common/filters";
import type { SelectOption } from "@/components/common/select-field";
import { InfoNote } from "@/components/common/info-note";
import { StatistiquesChartsSection } from "./statistiques-charts-section";
import { StatistiquesDistributionSection } from "./statistiques-distribution-section";

export function Statistiques() {
  // Recherche
  const [searchValue, setSearchValue] = useState("");

  // Filtres
  const [selectedDays, setSelectedDays] = useState("all");
  const [selectedPresence, setSelectedPresence] = useState("all");
  const [selectedCountry, setSelectedCountry] = useState("all");

  // Options des filtres
  const daysOptions: SelectOption[] = [
    { label: "Les deux jours", value: "all" },
    { label: "Samedi 14", value: "day-1" },
    { label: "Dimanche 15", value: "day-2" },
  ];

  const presenceOptions: SelectOption[] = [
    { label: "En salle et en ligne", value: "all" },
    { label: "En salle", value: "onsite" },
    { label: "En ligne", value: "online" },
  ];

  const countryOptions: SelectOption[] = [
    { label: "Tous les pays", value: "all" },
    { label: "Tunisie", value: "tunisia" },
    { label: "France", value: "france" },
    { label: "Italie", value: "italy" },
    { label: "Maroc", value: "morocco" },
  ];

  // Configuration des filtres
  const filters: FilterConfig[] = [
    {
      id: "days",
      value: selectedDays,
      placeholder: "Les deux jours",
      options: daysOptions,
      onChange: (value: string) => setSelectedDays(value),
      className: "min-w-[200px]",
    },
    {
      id: "presence",
      value: selectedPresence,
      placeholder: "En salle et en ligne",
      options: presenceOptions,
      onChange: (value: string) => setSelectedPresence(value),
      className: "min-w-[230px]",
    },
    {
      id: "country",
      value: selectedCountry,
      placeholder: "Tous les pays",
      options: countryOptions,
      onChange: (value: string) => setSelectedCountry(value),
      className: "min-w-[190px]",
    },
  ];

  // Statistiques
  const stats = [
    {
      title: "Inscrits acceptés",
      value: 184,
      trend: {
        value: "92 % de la jauge",
        type: "neutral" as const,
      },
    },
    {
      title: "Rendez-vous confirmés",
      value: 486,
      trend: {
        value: "+38 depuis hier",
        type: "positive" as const,
      },
    },
    {
      title: "En attente",
      value: 97,
      trend: {
        value: "31 relancés",
        type: "neutral" as const,
      },
    },
    {
      title: "Annulés",
      value: 29,
      trend: {
        value: "6 % des demandes",
        type: "neutral" as const,
      },
    },
    {
      title: "Structures",
      value: 61,
      trend: {
        value: "9 pays",
        type: "neutral" as const,
      },
    },
    {
      title: "Messages échangés",
      value: "1 204",
      trend: {
        value: "+212 depuis hier",
        type: "positive" as const,
      },
    },
  ];

  return (
    <div className="w-full min-w-0 max-w-full space-y-4 sm:space-y-5 lg:space-y-6">

      {/* Note informative */}
      <div className="flex w-full min-w-0 items-start gap-2 px-2 sm:gap-3 sm:px-4 md:px-5">
        <Info
          size={21}
          className="mt-0.5 shrink-0 text-[#39759B]"
        />

        <div className="min-w-0 flex-1">
          <InfoNote
            message="Chiffres provisoires, mis à jour en continu. Présence, absences et incidents s'afficheront à partir du 14 novembre ; tout sera figé à la clôture de l'événement."
            className="text-sm leading-6 sm:text-base lg:text-lg lg:leading-7"
          />
        </div>
      </div>

      {/* Vue d'ensemble des statistiques */}
      <div className="w-full min-w-0">
        <StatsOverview
          stats={stats}
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
        />
      </div>

      {/* Filtres */}
      <div className="w-full min-w-0">
        <Filters
          searchValue={searchValue}
          onSearchChange={(value: string) => {
            setSearchValue(value);
          }}
          searchPlaceholder="Structure, pays..."
          filters={filters}
          className="w-full min-w-0"
        />
      </div>

      {/* Graphiques et répartition géographique */}
      <div className="w-full min-w-0">
        <StatistiquesChartsSection />
      </div>

      {/* Répartition des rendez-vous et des secteurs */}
      <div className="w-full min-w-0">
        <StatistiquesDistributionSection />
      </div>

    </div>
  );
}
