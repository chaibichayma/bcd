import { useEffect, useState } from "react";

import { PageHeader } from "@/components/common/page-header";
import { DashboardTabs, DashboardToolbar } from "../components/shared/dashboard-common";
import BusinessDashboard from "../components/business/business-dashboard";
import { DashboardPeriod } from "../types/dashboard.types";
import { PageSkeleton } from "@/components/common/page-skeleton";



export default function DashboardPage() {
  const [period, setPeriod] = useState<DashboardPeriod>("month");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Tableau de bord"
        description="Bonjour Patti. Voici l’état de la plateforme au 1er novembre 2026, 9 h 40 (heure de Tunis)."
      />

      <DashboardToolbar
        period={period}
        onPeriodChange={setPeriod}
      />

      <DashboardTabs />

      {isLoading ? (
  <PageSkeleton variant="dashboard" />
) : (
  <BusinessDashboard />
)}
    </div>
  );
}