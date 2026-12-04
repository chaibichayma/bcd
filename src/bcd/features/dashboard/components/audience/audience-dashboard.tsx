import {
  BarChart3,
  Compass,
  FileText,
  LayoutGrid,
  Download,
} from "lucide-react";

import { StatCard } from "@/components/common/stat-card";
import { AppButton } from "@/components/common/app-button";

import {
  topPages,

} from "../../data/audience-data";



import { LineChart } from "../charts/line-chart";

import {
  audienceStats,
  visitsData,
  trafficSources,
  devices,
} from "../../data/audience-data";
import { StatsOverview } from "@/components/common/stats-overview";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { ProgressBar } from "@/components/common/progress-bar";
import { TopPage } from "../../types/dashboard.types";
import { DashboardCard, DashboardInfoAlert } from "../shared/dashboard-common";

export default function AudienceDashboard() {

  const topPagesColumns: DataTableColumn<TopPage>[] = [
  {
    key: "page",
    header: "Page",
    align: "left",
  },
  {
    key: "views",
    header: "Vues",
    align: "right",
    render: (row) => row.views.toLocaleString("fr-FR"),
  },
  {
    key: "exits",
    header: "Sorties",
    align: "right",
    render: (row) => `${row.exits} %`,
  },
];
  return (
    <div className="space-y-6">

      {/* INFORMATIONS */}
      <DashboardInfoAlert>
        Ces chiffres ne comptent que les visiteurs ayant accepté
        la mesure d'audience (64 % en octobre). Les données métier,
        elles, sont complètes.
      </DashboardInfoAlert>

      {/* STATISTIQUES */}
<StatsOverview stats={audienceStats} />

      {/* ANALYSES */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.6fr_1fr]">

        {/* COLONNE GAUCHE */}
        <div className="space-y-6">

          {/* VISITES */}
          {/* VISITES PAR MOIS */}
<DashboardCard
  title="Visites par mois"
  icon={BarChart3}
  action={
    <AppButton
      variant="tertiary"
      label="Exporter"
      icon={<Download size={18} />}
      onClick={() => window.print()}
    />
  }
>
  <LineChart
    data={visitsData}
    firstKey="accounts"
    secondKey="emails"
    firstLabel="Visites (milliers)"
    secondLabel="Visiteurs (milliers)"
  />
</DashboardCard>

          
{/* PAGES LES PLUS VUES */}
<DashboardCard
  title="Pages les plus vues"
  icon={FileText}
  action={
    <AppButton
      variant="tertiary"
      label="Exporter"
      icon={<Download size={18} />}
      onClick={() => window.print()}
    />
  }
>
  <DataTable
    columns={topPagesColumns}
    data={topPages}
    getRowKey={(row) => row.page}
  />
</DashboardCard>


        </div>

        {/* COLONNE DROITE */}
        <div className="space-y-6">

          {/* PROVENANCE */}
          {/* PROVENANCE DES VISITES */}
<DashboardCard
  title="Provenance des visites"
  icon={Compass}
>
  <div className="space-y-5">
    {trafficSources.map((source) => (
      <div
        key={source.name}
        className="flex items-center gap-4"
      >
        <span className="w-[195px] shrink-0 text-base text-gray-600">
          {source.name}
        </span>

        <div className="flex-1">
          <ProgressBar
            value={source.value}
            max={18420}
            trackClassName="h-3 bg-[#E5EAF1]"
            barClassName="bg-[#303A75]"
          />
        </div>

        <strong className="w-16 shrink-0 text-right text-xl font-bold text-gray-900">
          {source.value.toLocaleString("fr-FR")}
        </strong>
      </div>
    ))}
  </div>
</DashboardCard>

          {/* APPAREILS */}
         
{/* APPAREILS */}
<DashboardCard
  title="Appareils"
  icon={LayoutGrid}
>
  <div className="space-y-5">
    {devices.map((device) => (
      <div
        key={device.name}
        className="flex items-center gap-4"
      >
        <span className="w-[195px] shrink-0 text-base text-gray-600">
          {device.name}
        </span>

        <div className="flex-1">
          <ProgressBar
            value={device.percentage}
            max={100}
            trackClassName="h-3 bg-[#E5EAF1]"
            barClassName="bg-[#303A75]"
          />
        </div>

        <strong className="w-16 shrink-0 text-right text-xl font-bold text-gray-900">
          {device.percentage} %
        </strong>
      </div>
    ))}
  </div>
</DashboardCard>


        </div>
      </div>
    </div>
  );
}