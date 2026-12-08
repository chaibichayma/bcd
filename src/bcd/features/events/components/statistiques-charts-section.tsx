
import {
  BarChart3,
  Globe,
  Download,
} from "lucide-react";

import { WhiteCard } from "@/components/common/white-card";
import { SummaryHeader } from "@/components/common/summary-header";
import { AppButton } from "@/components/common/app-button";
import { ProgressBar } from "@/components/common/progress-bar";
import { LineChart } from "../../dashboard/components/charts/line-chart";

// Adapter cet import au chemin réel de ton LineChart

interface CountryData {
  id: number;
  name: string;
  value: number;
}

const registrationData = [
  { month: "1er oct.", accepted: 0, requests: 0 },
  { month: "5", accepted: 24, requests: 36 },
  { month: "9", accepted: 43, requests: 59 },
  { month: "12", accepted: 63, requests: 83 },
  { month: "16", accepted: 85, requests: 113 },
  { month: "19", accepted: 101, requests: 132 },
  { month: "23", accepted: 130, requests: 161 },
  { month: "26", accepted: 149, requests: 178 },
  { month: "29", accepted: 167, requests: 190 },
  { month: "1er nov.", accepted: 184, requests: 196 },
] as Parameters<typeof LineChart>[0]["data"];

const countries: CountryData[] = [
  { id: 1, name: "Tunisie", value: 71 },
  { id: 2, name: "Italie", value: 38 },
  { id: 3, name: "Maroc", value: 24 },
  { id: 4, name: "France", value: 19 },
  { id: 5, name: "Espagne", value: 14 },
  { id: 6, name: "Autres", value: 18 },
];

export function StatistiquesChartsSection() {
  const maxCountryValue = Math.max(
    ...countries.map((country) => country.value)
  );

  const handleExport = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.55fr_1fr]">

      {/* Inscriptions dans le temps */}
      <WhiteCard className="min-w-0 px-6 py-5">

        <SummaryHeader
          title="Inscriptions dans le temps"
          icon={<BarChart3 size={23} />}
          action={
            <AppButton
              type="button"
              variant="outline-blue"
              label="Exporter"
              icon={<Download size={19} />}
              onClick={handleExport}
              className="border-0 bg-transparent px-2 text-base text-[#39759B] hover:bg-blue-50"
            />
          }
        />

        <div className="mt-5">
          <LineChart
            data={registrationData}
            firstKey={"accepted" as Parameters<typeof LineChart>[0]["firstKey"]}
            secondKey={"requests" as Parameters<typeof LineChart>[0]["secondKey"]}
            firstLabel="Acceptés"
            secondLabel="Demandes reçues"
            firstColor="#303A75"
            secondColor="#27877E"
          />
        </div>

      </WhiteCard>

      {/* Pays représentés */}
      <WhiteCard className="min-w-0 px-6 py-5">

        <SummaryHeader
          title="Pays représentés"
          icon={<Globe size={23} />}
        />

        <div className="mt-6 space-y-5">

          {countries.map((country) => (
            <div
              key={country.id}
              className="grid grid-cols-[minmax(85px,1fr)_minmax(80px,1.2fr)_42px] items-center gap-4"
            >

              {/* Nom du pays */}
              <span className="truncate text-lg font-medium text-[#596579]">
                {country.name}
              </span>

              {/* Barre de progression */}
              <ProgressBar
                value={country.value}
                max={maxCountryValue}
                trackClassName="h-3 bg-[#E5EAF1]"
                barClassName="bg-[#761C20]"
              />

              {/* Nombre */}
              <span className="text-right text-lg font-bold text-[#202A44]">
                {country.value}
              </span>

            </div>
          ))}

        </div>

      </WhiteCard>

    </div>
  );
}
