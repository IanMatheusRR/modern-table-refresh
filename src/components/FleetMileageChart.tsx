import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";

export interface MileagePoint {
  label: string;
  loaded: number;
  empty: number;
  unclassified: number;
  total: number;
}
export const mileageSeries = [
  {
    key: "loaded",
    label: "Carregado",
    color: "var(--status-success-dot)",
    className: "bg-status-success-dot",
  },
  { key: "empty", label: "Vazio", color: "var(--status-info-fg)", className: "bg-status-info-fg" },
  {
    key: "unclassified",
    label: "Sem classificação",
    color: "var(--status-neutral-fg)",
    className: "bg-status-neutral-fg",
  },
] as const;

export function FleetMileageChart({
  data,
  selected,
  onSelect,
  compact = false,
}: {
  data: MileagePoint[];
  selected?: string;
  onSelect?: (label: string) => void;
  compact?: boolean;
}) {
  const [animate, setAnimate] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const query = window.matchMedia("(max-width: 640px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const visibleData = mobile && !compact ? data.filter((row) => row.total > 0) : data;
  return (
    <div className={compact ? "h-56 min-w-[760px]" : "h-64 min-w-[340px] sm:min-w-[680px]"}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          accessibilityLayer
          data={visibleData}
          barSize={compact ? 17 : 34}
          margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
          onClick={(state) => {
            if (typeof state?.activeLabel === "string") onSelect?.(state.activeLabel);
          }}
        >
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            interval={0}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickMargin={12}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
            width={58}
            tickFormatter={(value: number) =>
              value >= 1000000 ? `${value / 1000000} mi` : `${Math.round(value / 1000)} mil`
            }
          />
          <Tooltip
            cursor={{ fill: "var(--accent)", opacity: 0.5 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const point = data.find((item) => item.label === label);
              if (!point) return null;
              return (
                <div className="min-w-48 rounded-lg border border-border bg-popover p-3 text-xs text-popover-foreground shadow-lg">
                  <div className="flex justify-between gap-5 border-b border-border pb-2">
                    <span className="font-semibold">{label}</span>
                    <strong>{point.total.toLocaleString("pt-BR")} km</strong>
                  </div>
                  {mileageSeries.map((series) => (
                    <div key={series.key} className="mt-2 flex items-center justify-between gap-5">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <span className={`size-2 rounded-sm ${series.className}`} />
                        {series.label}
                      </span>
                      <span className="font-medium tabular-nums">
                        {point[series.key].toLocaleString("pt-BR")}
                      </span>
                    </div>
                  ))}
                </div>
              );
            }}
          />
          {mileageSeries.map((series, i) => (
            <Bar
              key={series.key}
              dataKey={series.key}
              stackId="km"
              fill={series.color}
              radius={i === 2 ? [4, 4, 0, 0] : 0}
              isAnimationActive={animate}
              animationDuration={650}
            >
              {visibleData.map((point) => (
                <Cell
                  key={point.label}
                  fillOpacity={selected && point.label !== selected ? 0.45 : 1}
                  cursor={onSelect ? "pointer" : "default"}
                />
              ))}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
