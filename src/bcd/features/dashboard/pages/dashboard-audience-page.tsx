import { useEffect, useState } from "react";

import { PageHeader } from "@/components/common/page-header";
import { DashboardTabs, DashboardToolbar } from "../components/shared/dashboard-common";
import AudienceDashboard from "../components/audience/audience-dashboard";
import { DashboardPeriod } from "../types/dashboard.types";
import { PageSkeleton } from "@/components/common/page-skeleton";




export default function DashboardAudiencePage() {
  const [period, setPeriod] = useState<DashboardPeriod>("month");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2000);
  
      return () => clearTimeout(timer);
    }, []);

  return (
    <div className="w-full space-y-6 p-6">
      <PageHeader
        title="Tableau de bord"
        description="Audience du site public, mesurée seulement pour les visiteurs qui l’ont accepté."
      />

      <DashboardToolbar
        period={period}
        onPeriodChange={setPeriod}
      />

      <DashboardTabs />

      {isLoading ? (
        <PageSkeleton variant="dashboard" />
      ) : (
        <AudienceDashboard />
      )}
    </div>
  );
}