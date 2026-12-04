
import type { ReactNode, ElementType } from "react";
import { NavLink } from "react-router-dom";
import {
  Download,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

import { AppButton } from "@/components/common/app-button";
import { FilterTabs } from "@/components/common/filter-tabs";
import { ProgressBar } from "@/components/common/progress-bar";
import { cn } from "@/lib/utils";

import type { DashboardPeriod } from "../../types/dashboard.types";

// ==========================================
// DASHBOARD CARD
// ==========================================

interface DashboardCardProps {
  title: string;
  icon: ElementType;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DashboardCard({
  title,
  icon: Icon,
  action,
  children,
  className,
}: DashboardCardProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 px-6 py-5">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-gray-900">
          <Icon size={25} className="text-[#303A75]" />
          {title}
        </h2>

        {action}
      </div>

      <div className="px-6 pb-6">{children}</div>
    </section>
  );
}

// ==========================================
// PERIOD FILTER
// ==========================================

const periods: { label: string; value: DashboardPeriod }[] = [
  { label: "Jour", value: "day" },
  { label: "Semaine", value: "week" },
  { label: "Mois", value: "month" },
  { label: "12 mois", value: "year" },
  { label: "Personnalisée", value: "custom" },
];

interface PeriodFilterProps {
  value: DashboardPeriod;
  onChange: (value: DashboardPeriod) => void;
}

export function PeriodFilter({
  value,
  onChange,
}: PeriodFilterProps) {
  return (
    <FilterTabs
      tabs={periods}
      value={value}
      onChange={onChange}
      size="large"
    />
  );
}

// ==========================================
// DASHBOARD TOOLBAR
// ==========================================

interface DashboardToolbarProps {
  period: DashboardPeriod;
  onPeriodChange: (value: DashboardPeriod) => void;
}

export function DashboardToolbar({
  period,
  onPeriodChange,
}: DashboardToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <PeriodFilter
        value={period}
        onChange={onPeriodChange}
      />

      <AppButton
  variant="secondary"
  label="Exporter le tableau"
  icon={<Download size={18} />}
  onClick={() => window.print()}
/>
    </div>
  );
}

// ==========================================
// DASHBOARD TABS
// ==========================================

const dashboardTabs = [
  {
    label: "Données métier",
    path: "/bcd/dashboard",
    end: true,
  },
  {
    label: "Audience du site",
    path: "/bcd/dashboard/audience",
    end: false,
  },
];

export function DashboardTabs() {
  return (
    <div className="inline-flex flex-wrap rounded-xl bg-[#E8ECF4] p-1">
      {dashboardTabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          end={tab.end}
          className={({ isActive }) =>
            cn(
              "rounded-lg px-6 py-3.5 text-lg font-semibold transition",
              isActive
                ? "bg-white font-bold text-[#303A75] shadow-sm"
                : "text-gray-700 hover:text-gray-900"
            )
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}

// ==========================================
// DASHBOARD INFO ALERT
// ==========================================

export function DashboardInfoAlert({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-3 text-lg font-semibold text-gray-700">
      <CalendarDays
        size={23}
        className="mt-0.5 shrink-0 text-[#42769B]"
      />

      <p className="leading-relaxed">{children}</p>
    </div>
  );
}

// ==========================================
// PROGRESS ROW (LEGACY / OPTIONAL)
// ==========================================

export function ProgressRow({
  name,
  value,
  max = 100,
  suffix = "",
}: {
  name: string;
  value: number;
  max?: number;
  suffix?: string;
}) {
  return (
    <div className="flex items-center gap-4 py-2">
      <span className="w-36 shrink-0 text-lg font-semibold text-gray-700">
        {name}
      </span>

      <ProgressBar value={value} max={max} />

      <strong className="w-16 text-right text-lg font-bold text-gray-900">
        {value.toLocaleString("fr-FR")}
        {suffix}
      </strong>
    </div>
  );
}

// ==========================================
// VIEW ALL LINK
// ==========================================

export function ViewAllLink({ href }: { href: string }) {
  return (
    <NavLink
      to={href}
      className="text-gray-600 transition-colors hover:text-[#303A75]"
      aria-label="Voir les détails"
    >
      <ChevronRight size={27} />
    </NavLink>
  );
}
