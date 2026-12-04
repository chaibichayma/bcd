import { useState } from "react";
import {
  BarChart3,
  Globe,
  AlertTriangle,
  ShieldCheck,
  Handshake,
  Layers,
  Send,
  Mail,
  Shield,
  Hourglass,
  XCircle,
  Info,
  ArrowUpRight,
  ArrowDownRight,
  Download,
} from "lucide-react";

import {
  VigilanceCard,
  type VigilanceItem,
} from "@/components/common/vigilance-card";

import { StatCard } from "@/components/common/stat-card";
import { AppButton } from "@/components/common/app-button";
import { AppError } from "@/components/common/app-error";


import { LineChart } from "../charts/line-chart";

import {
  businessStats,
  pendingActions,
  registrationsData,
  accountDistribution,
  verificationData,
  networkingData,
} from "../../data/business-data";
import { ActionCard } from "@/components/common/action-card";
import { StatsOverview } from "@/components/common/stats-overview";
import { DashboardChartCard } from "@/bcd/features/dashboard/components/shared/dashboard-chart-card";
import { ProgressBar } from "@/components/common/progress-bar";
import { FilterTabs } from "@/components/common/filter-tabs";
import { DashboardCard } from "../shared/dashboard-common";

const iconMap: Record<string, React.ElementType> = {
  layers: Layers,
  send: Send,
  "shield-check": ShieldCheck,
  mail: Mail,
};

export default function BusinessDashboard() {
  const [distributionTab, setDistributionTab] = useState("Pays");
  const [chartError, setChartError] = useState(false);

  const distributionTabs = [
  { label: "Pays", value: "Pays" },
  { label: "Secteur", value: "Secteur" },
  { label: "Type de compte", value: "Type de compte" },
  { label: "Tranche d'âge", value: "Tranche d'âge" },
];

const businessAlerts: VigilanceItem[] = [
  {
    id: "verification",
    type: "warning",
    title: "11 demandes de vérification et 3 d’affiliation en attente",
    description: "La plus ancienne attend depuis 6 jours.",
    action: "Instruire",
    href: "/bcd/verifications",
  },
  {
    id: "administrators",
    type: "danger",
    title: "3 structures sans administrateur",
    description: "Rattachées au compte de service depuis le 24 octobre.",
    action: "Désigner",
    href: "/bcd/structures",
  },
  {
    id: "emails",
    type: "warning",
    title: "41 comptes n’ont pas confirmé leur email depuis plus de 7 jours",
    description:
      "Ils sont conservés. Relancez-les, activez-les ou supprimez-les à la main.",
    action: "Voir les comptes",
    href: "/bcd/accounts",
  },
  {
    id: "deletion",
    type: "danger",
    title: "1 structure en cours de suppression",
    description:
      "Cèdre Numérique, supprimée par un administrateur le 25 octobre : annulation possible jusqu’au 24 novembre.",
    action: "Voir",
    href: "/bcd/structures",
  },
  {
    id: "forum",
    type: "info",
    title: "Forum Agroalimentaire Méditerranée : 12 inscriptions à valider",
    description: "Date limite d’inscription le 7 novembre.",
    action: "Valider",
    href: "/bcd/events",
  },
  {
    id: "duplicates",
    type: "info",
    title: "2 doublons probables",
    description:
      "Deux fiches « Atlas Logistique » à Tanger ; deux comptes au même nom chez Delta Foods.",
    action: "Comparer",
    href: "/bcd/duplicates",
  },
];

  return (
    <div className="space-y-6">

      {/* FILES À TRAITER */}
      
{/* ACTIONS PRIORITAIRES */}
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
  {pendingActions.map((item) => {
    const Icon = iconMap[item.icon];

    return (
      <ActionCard
        key={item.title}
        title={item.title}
        description={item.description}
        count={item.count}
        icon={<Icon size={23} />}
        href={item.href}
      />
    );
  })}
</div>


      {/* STATISTIQUES */}
      {/* STATISTIQUES */}
<StatsOverview stats={businessStats} />

      {/* GRAPHIQUES ET ALERTES */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.6fr_1fr]">

        <div className="space-y-6">

          
{/* INSCRIPTIONS */}
<DashboardChartCard
  title="Inscriptions par mois"
  icon={BarChart3}
  error={chartError}
  errorTitle="Ce graphique n'a pas pu être calculé"
  errorDescription="Les autres indicateurs sont à jour. Réessayez dans un instant ; si le problème persiste, il est signalé à l'équipe technique."
  onRetry={() => setChartError(false)}
  onExport={() => window.print()}
>
  <LineChart
    data={registrationsData}
    firstKey="accounts"
    secondKey="emails"
    firstLabel="Comptes créés"
    secondLabel="Emails confirmés"
  />
</DashboardChartCard>


          {/* RÉPARTITION */}
          
{/* RÉPARTITION */}
<DashboardCard
  title="Répartition des comptes"
  icon={Globe}
  action={
    <AppButton
      variant="tertiary"
      label="Exporter"
      icon={<Download size={18} />}
      onClick={() => window.print()}
    />
  }
>
  <FilterTabs
  tabs={distributionTabs}
  value={distributionTab}
  onChange={setDistributionTab}
  size="compact"
  className="mb-5"
/>

  {distributionTab === "Pays" ? (
    <div className="space-y-5">
      {accountDistribution.map((item) => (
        <div key={item.name} className="flex items-center gap-4">
          <span className="w-36 shrink-0 text-base font-semibold text-gray-700">
            {item.name}
          </span>

          <ProgressBar
            value={item.value}
            max={2412}
          />

          <strong className="w-16 text-right text-base font-bold text-gray-900">
            {item.value.toLocaleString("fr-FR")}
          </strong>
        </div>
      ))}
    </div>
  ) : (
    <div className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
      Les données de répartition « {distributionTab} » seront
      connectées à l'API correspondante.
    </div>
  )}
</DashboardCard>


        </div>

        {/* POINTS DE VIGILANCE */}
        <div className="space-y-6">

          <DashboardCard
  title="Points de vigilance"
  icon={AlertTriangle}
>
  <VigilanceCard items={businessAlerts} />
</DashboardCard>

          
{/* VÉRIFICATION */}
<DashboardCard
  title="Vérification"
  icon={ShieldCheck}
  action={
    <AppButton
      variant="tertiary"
      label="Exporter"
      icon={<Download size={18} />}
      onClick={() => window.print()}
    />
  }
>
  <div className="space-y-5">
    {verificationData.map((item) => (
      <div
        key={item.name}
        className="flex items-center gap-4"
      >
        <span className="w-[195px] shrink-0 text-base text-gray-600">
          {item.name}
        </span>

        <div className="flex-1">
          <ProgressBar
            value={item.value}
            max={100}
            trackClassName="h-3 bg-[#E5EAF1]"
            barClassName="bg-[#303A75]"
          />
        </div>

        <strong className="w-16 shrink-0 text-right text-xl font-bold text-gray-900">
          {item.value} %
        </strong>
      </div>
    ))}
  </div>

  <p className="mt-5 text-base leading-relaxed text-gray-500">
    Délai moyen d'instruction :{" "}
    <strong className="font-bold text-gray-700">2,4 jours</strong>.
    {" "}14 demandes en attente.
  </p>
</DashboardCard>


          
{/* ÉVÉNEMENTS DE RÉSEAUTAGE */}
<DashboardCard
  title="Événements de réseautage"
  icon={Handshake}
  action={
    <AppButton
      variant="tertiary"
      label="Exporter"
      icon={<Download size={18} />}
      onClick={() => window.print()}
    />
  }
>
  <div className="space-y-5">
    {networkingData.map((item) => (
      <div
        key={item.name}
        className="flex items-center gap-4"
      >
        <span className="w-[195px] shrink-0 text-base text-gray-600">
          {item.name}
        </span>

        <div className="flex-1">
          <ProgressBar
            value={item.value}
            max={1036}
            trackClassName="h-3 bg-[#E5EAF1]"
            barClassName="bg-[#761C1C]"
          />
        </div>

        <strong className="w-16 shrink-0 text-right text-xl font-bold text-gray-900">
          {item.value.toLocaleString("fr-FR")}
        </strong>
      </div>
    ))}
  </div>

  <p className="mt-5 text-base leading-relaxed text-gray-500">
    Sur les 12 derniers mois : 4 événements.
    Taux de présence : <strong className="font-bold text-gray-700">87 %</strong>.
  </p>
</DashboardCard>


        </div>
      </div>
    </div>
  );
}