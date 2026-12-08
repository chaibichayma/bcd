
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
    <WhiteCard className="min-w-0 px-7 py-6">
      <SummaryHeader
        title={title}
        icon={icon}
      />

      <div className="mt-6 space-y-5">
        {data.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[minmax(100px,1fr)_minmax(100px,2.5fr)_52px] items-center gap-4"
          >
            <span
              className="truncate text-lg font-medium text-[#596579]"
              title={item.label}
            >
              {item.label}
            </span>

            <ProgressBar
              value={item.value}
              max={maxValue}
              trackClassName="h-3 bg-[#E5EAF1]"
              barClassName="bg-[#761C20]"
            />

            <span className="text-right text-lg font-bold text-[#202A44]">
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
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.55fr_1fr]">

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
