
import { MonitorSmartphone, Layers3 } from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { ProgressBar } from "@/components/common/progress-bar";

interface DistributionItem {
  id: number;
  label: string;
  value: number;
}

const appointmentModes: DistributionItem[] = [
  { id: 1, label: "En salle", value: 301 },
  { id: 2, label: "En ligne", value: 185 },
];

const sectors: DistributionItem[] = [
  { id: 1, label: "Agroalimentaire", value: 92 },
  { id: 2, label: "Commerce et distribution", value: 41 },
  { id: 3, label: "Logistique", value: 22 },
  { id: 4, label: "Finance", value: 15 },
  { id: 5, label: "Autres", value: 14 },
];

interface DistributionCardProps {
  title: string;
  icon: React.ReactNode;
  data: DistributionItem[];
}

function DistributionCard({
  title,
  icon,
  data,
}: DistributionCardProps) {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <WhiteCard className="w-full min-w-0 max-w-full space-y-5 p-4 sm:space-y-6 sm:p-5 md:p-6">
      <div className="w-full min-w-0">
        <SummaryHeader
          title={title}
          icon={icon}
        />
      </div>

      <div className="w-full min-w-0 space-y-4 sm:space-y-5">
        {data.map((item) => (
          <div
            key={item.id}
            className="grid w-full min-w-0 grid-cols-[minmax(0,85px)_minmax(0,1fr)_36px] items-center gap-2 sm:grid-cols-[minmax(100px,1fr)_minmax(100px,2.5fr)_52px] sm:gap-4"
          >
            {/* Libellé */}
            <span
              className="truncate text-sm font-medium text-[#596579] sm:text-base md:text-lg"
              title={item.label}
            >
              {item.label}
            </span>

            {/* Barre de progression */}
            <div className="min-w-0">
              <ProgressBar
                value={item.value}
                max={maxValue}
                trackClassName="h-2.5 bg-[#E5EAF1] sm:h-3"
                barClassName="bg-[#761C20]"
              />
            </div>

            {/* Valeur */}
            <span className="text-right text-base font-bold text-[#202A44] sm:text-lg">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </WhiteCard>
  );
}

export function StatistiquesDistributionSection() {
  return (
    <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-start gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] xl:gap-6">

      {/* Rendez-vous par mode */}
      <DistributionCard
        title="Rendez-vous par mode"
        icon={<MonitorSmartphone size={23} />}
        data={appointmentModes}
      />

      {/* Secteurs */}
      <DistributionCard
        title="Secteurs"
        icon={<Layers3 size={23} />}
        data={sectors}
      />

    </div>
  );
}
