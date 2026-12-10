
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
    <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-start gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] xl:gap-6">

      {/* Inscriptions dans le temps */}
      <WhiteCard className="w-full min-w-0 max-w-full space-y-4 p-4 sm:space-y-5 sm:p-5 md:p-6">

        <div className="w-full min-w-0">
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
                className="h-10 max-w-full border-0 bg-transparent px-2 text-sm text-[#39759B] hover:bg-blue-50 sm:text-base"
              />
            }
          />
        </div>

        <div className="w-full min-w-0 overflow-hidden">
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
      <WhiteCard className="w-full min-w-0 max-w-full space-y-4 p-4 sm:space-y-5 sm:p-5 md:p-6">

        <div className="w-full min-w-0">
          <SummaryHeader
            title="Pays représentés"
            icon={<Globe size={23} />}
          />
        </div>

        <div className="mt-2 w-full min-w-0 space-y-4 sm:mt-3 sm:space-y-5">

          {countries.map((country) => (
            <div
              key={country.id}
              className="grid w-full min-w-0 grid-cols-[minmax(0,85px)_minmax(0,1fr)_36px] items-center gap-2 sm:grid-cols-[minmax(85px,1fr)_minmax(80px,1.2fr)_42px] sm:gap-4"
            >

              {/* Nom du pays */}
              <span className="truncate text-sm font-medium text-[#596579] sm:text-base md:text-lg">
                {country.name}
              </span>

              {/* Barre de progression */}
              <div className="min-w-0">
                <ProgressBar
                  value={country.value}
                  max={maxCountryValue}
                  trackClassName="h-2.5 bg-[#E5EAF1] sm:h-3"
                  barClassName="bg-[#761C20]"
                />
              </div>

              {/* Nombre */}
              <span className="text-right text-base font-bold text-[#202A44] sm:text-lg">
                {country.value}
              </span>

            </div>
          ))}

        </div>

      </WhiteCard>

    </div>
  );
}
