
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import type {
  ChartData,
  ChartSeriesKey,
} from "../../types/dashboard.types";

interface LineChartProps {
  data: ChartData[];
  firstKey: ChartSeriesKey;
  secondKey: ChartSeriesKey;
  firstLabel: string;
  secondLabel: string;
  firstColor?: string;
  secondColor?: string;
}

export function LineChart({
  data,
  firstKey,
  secondKey,
  firstLabel,
  secondLabel,
  firstColor = "#303A75",
  secondColor = "#27877E",
}: LineChartProps) {
  const maxValue = Math.max(
    ...data.flatMap((item) => [
      Number(item[firstKey]) || 0,
      Number(item[secondKey]) || 0,
    ])
  );

  // Arrondir le maximum à une graduation adaptée
  const step = maxValue <= 60 ? 10 : 90;
  const yAxisMax = Math.ceil(maxValue / step) * step;

  const ticks = Array.from(
    { length: yAxisMax / step + 1 },
    (_, index) => index * step
  );

  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id="chartFill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
  offset="0%"
  stopColor={firstColor}
  stopOpacity={0.18}
/>
<stop
  offset="100%"
  stopColor={firstColor}
  stopOpacity={0.08}
/>
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke="#E7EBF0"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 16, fontWeight: 600, fill: "#687386" }}
            axisLine={false}
            tickLine={false}
            tickMargin={10}
          />

          <YAxis
            domain={[0, yAxisMax]}
            ticks={ticks}
            tick={{ fontSize: 16, fontWeight: 600, fill: "#687386" }}
            axisLine={false}
            tickLine={false}
            width={42}
          />

          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              fontSize: "15px",
              fontWeight: 600,
            }}
          />

          <Legend
            align="left"
            verticalAlign="bottom"
            layout="horizontal"
            iconType="plainline"
            iconSize={20}
            wrapperStyle={{
  paddingTop: "12px",
  left: 0,
  fontSize: "19px",
  fontWeight: 600,
}}
          />

          <Area
            type="monotone"
            dataKey={firstKey}
            name={firstLabel}
            stroke={firstColor}
            strokeWidth={2.8}
            fill="url(#chartFill)"
            dot={(props: any) =>
              props.index === data.length - 1 ? (
                <circle
                  cx={props.cx}
                  cy={props.cy}
                  r={5}
                  fill={firstColor}
                  stroke={firstColor}
                />
              ) : null
            }
            activeDot={{ r: 5 }}
          />

          <Line
            type="monotone"
            dataKey={secondKey}
            name={secondLabel}
            stroke={secondColor}
            strokeWidth={2.8}
            strokeDasharray="7 6"
            dot={false}
            activeDot={{ r: 4 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
