
import type { ReactNode } from "react";
import { Download, RefreshCw } from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { AppError } from "@/components/common/app-error";
import { DashboardCard } from "./dashboard-common";

interface DashboardChartCardProps {
  title: string;
  icon: React.ElementType;
  children: ReactNode;
  error?: boolean;
  errorTitle?: string;
  errorDescription?: string;
  onRetry?: () => void;
  onExport?: () => void;
}

export function DashboardChartCard({
  title,
  icon,
  children,
  error = false,
  errorTitle = "Ce graphique n'a pas pu être calculé",
  errorDescription =
    "Les autres indicateurs sont à jour. Réessayez dans un instant.",
  onRetry,
  onExport,
}: DashboardChartCardProps) {
  return (
    <DashboardCard
      title={title}
      icon={icon}
      action={
        onExport ? (
          <AppButton
            variant="tertiary"
            label="Exporter"
            icon={<Download size={18} />}
            onClick={onExport}
          />
        ) : undefined
      }
    >
      {error ? (
        <div className="space-y-3">
          <AppError
            title={errorTitle}
            description={errorDescription}
          />

          {onRetry && (
            <AppButton
              variant="secondary"
              label="Réessayer"
              icon={<RefreshCw size={18} />}
              onClick={onRetry}
            />
          )}
        </div>
      ) : (
        children
      )}
    </DashboardCard>
  );
}
