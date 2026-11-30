import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { X } from "lucide-react";
import {
  DAILY_AVAILABILITY,
  DAILY_CLOSED_ORDERS,
  SECTOR_CLOSINGS,
} from "@/data/performance-index";

interface PerformanceChartsProps {
  selectedSector: string | null;
  onSelectSector: (sector: string | null) => void;
}

export function PerformanceCharts({
  selectedSector,
  onSelectSector,
}: PerformanceChartsProps) {
  const [mode, setMode] = useState<"count" | "percent">("count");
  const maxSector = SECTOR_CLOSINGS[0]?.count ?? 1;

  return (
    <div className="mt-5 space-y-5">
      <div className="grid gap-5 lg:grid-cols-12">
        <section
          aria-labelledby="availability-chart-title"
          className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-2xs lg:col-span-7"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
                Disponibilidade
              </p>
              <h2 id="availability-chart-title" className="mt-1 truncate text-base font-bold tracking-tight text-foreground">
                Veículos disponíveis por dia
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Cavalos e carretas ao longo do período.
              </p>
            </div>

            <div
              role="group"
              aria-label="Modo de exibição da disponibilidade"
              className="inline-flex shrink-0 rounded-lg border border-border bg-muted/50 p-0.5"
            >
              <button
                type="button"
                onClick={() => setMode("count")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  mode === "count"
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Quantidade
              </button>
              <button
                type="button"
                onClick={() => setMode("percent")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  mode === "percent"
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Percentual
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-4 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3.5 rounded-full bg-primary" />
              Cavalos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3.5 rounded-full bg-status-info-fg" />
              Carretas
            </span>
          </div>

          <div className="mt-2 h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DAILY_AVAILABILITY} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                  interval={4}
                />
                <YAxis
                  domain={mode === "percent" ? [80, 100] : [0, 280]}
                  tickFormatter={(v: number) => (mode === "percent" ? `${v}%` : `${v}`)}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number, name: string) => [
                    mode === "percent" ? `${value.toLocaleString("pt-BR")}%` : value,
                    name === "cavalos" || name === "cavalosPct" ? "Cavalos" : "Carretas",
                  ]}
                />
                <Line
                  type="linear"
                  dataKey={mode === "count" ? "carretas" : "carretasPct"}
                  stroke="var(--status-info-fg)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
                <Line
                  type="linear"
                  dataKey={mode === "count" ? "cavalos" : "cavalosPct"}
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section
          aria-labelledby="sector-chart-title"
          className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-2xs lg:col-span-5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
                Distribuição
              </p>
              <h2 id="sector-chart-title" className="mt-1 truncate text-base font-bold tracking-tight text-foreground">
                Encerramento por setor revisional
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Clique em um setor para filtrar o detalhamento abaixo.
              </p>
            </div>
            {selectedSector ? (
              <button
                type="button"
                onClick={() => onSelectSector(null)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground hover:bg-accent/80"
              >
                {selectedSector}
                <X className="size-3" />
              </button>
            ) : null}
          </div>

          <ul className="mt-4 space-y-2.5">
            {SECTOR_CLOSINGS.map((item) => {
              const active = selectedSector === item.sector;
              const widthPct = Math.max((item.count / maxSector) * 100, 2);
              return (
                <li key={item.sector}>
                  <button
                    type="button"
                    onClick={() => onSelectSector(active ? null : item.sector)}
                    aria-pressed={active}
                    className={`group flex w-full items-center gap-3 rounded-lg px-2 py-1 text-left transition-colors ${
                      active ? "bg-accent" : "hover:bg-muted/60"
                    }`}
                  >
                    <span className="w-28 shrink-0 truncate text-[11px] font-semibold text-foreground">
                      {item.sector}
                    </span>
                    <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <span
                        className={`block h-full rounded-full transition-all duration-300 ${
                          active ? "bg-primary" : "bg-primary/80 group-hover:bg-primary"
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </span>
                    <span className="w-9 shrink-0 text-right text-xs font-bold tabular-nums text-foreground">
                      {item.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section
        aria-labelledby="productivity-chart-title"
        className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-2xs"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-status-danger-fg uppercase">
              Produtividade
            </p>
            <h2 id="productivity-chart-title" className="mt-1 text-base font-bold tracking-tight text-foreground">
              OS fechadas por dia
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Média ponderada: 25,0 OS por 10h · Base: 565 OS em 22,6 dias equivalentes · Jornada: seg. a sex. 10h e sábado 4h.
            </p>
          </div>
          <span className="shrink-0 text-[11px] font-semibold text-status-danger-fg">
            Referência de jornada completa: 30 OS
          </span>
        </div>

        <div className="mt-4 h-60 w-full min-w-0 overflow-x-auto">
          <div className="h-full min-w-[680px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_CLOSED_ORDERS} margin={{ top: 12, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[0, 45]}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`${value} OS`, "Fechadas"]}
                />
                <ReferenceLine
                  y={30}
                  stroke="var(--status-danger-fg)"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={24}>
                  {DAILY_CLOSED_ORDERS.map((entry) => (
                    <Cell
                      key={entry.date}
                      fill={entry.count >= 30 ? "var(--primary)" : "var(--status-danger-dot)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}