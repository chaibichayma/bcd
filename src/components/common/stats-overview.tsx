
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface OverviewStat {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    label?: string;
    type: "positive" | "negative" | "neutral";
  };
}

interface StatsOverviewProps {
  stats: OverviewStat[];
  className?: string;
}

export function StatsOverview({
  stats,
  className,
}: StatsOverviewProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white",
        "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
        className
      )}
    >
      {stats.map((stat, index) => {
        const TrendIcon =
          stat.trend?.type === "positive"
            ? ArrowUpRight
            : stat.trend?.type === "negative"
            ? ArrowDownRight
            : Minus;

        const trendColor =
          stat.trend?.type === "positive"
            ? "text-emerald-700"
            : stat.trend?.type === "negative"
            ? "text-red-700"
            : "text-gray-500";

        return (
          <div
            key={`${stat.title}-${index}`}
            className={cn(
              "min-w-0 p-5",
              index !== stats.length - 1 &&
                "border-b border-gray-200 sm:border-r xl:border-b-0"
            )}
          >
            <p className="truncate text-lg font-semibold text-gray-600">
              {stat.title}
            </p>

            <p className="mt-3 text-4xl font-bold text-gray-900">
              {stat.value}
            </p>

            {stat.trend && (
              <div
                className={cn(
                  "mt-3 flex items-center gap-1 text-lg font-semibold",
                  trendColor
                )}
              >
                <TrendIcon size={21} />
                <span>{stat.trend.value}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
