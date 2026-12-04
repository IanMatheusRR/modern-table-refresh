import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock3,
  FileCheck2,
} from "lucide-react";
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
import {
  WALL_DAILY_CLOSED,
  WALL_DAILY_TARGET,
  WALL_FLEET_AVAILABILITY,
  WALL_SECTOR_CLOSINGS,
} from "@/data/workshop-dashboard";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type KpiTone = "info" | "warm" | "success" | "danger" | "direct";

const KPIS: Array<{
  label: string;
  value: string;
  note: string;
  icon: Icon;
  tone: KpiTone;
}> = [
  { label: "OS fechadas", value: "82", note: "No período atual", icon: FileCheck2, tone: "info" },
  { label: "Tempo médio", value: "6,6 dias", note: "Abertura até encerramento", icon: Clock3, tone: "warm" },
  { label: "Frota disponível", value: "82,83%", note: "Corte mais recente", icon: Check, tone: "success" },
  { label: "Frota indisponível", value: "17,17%", note: "Com manutenção aberta", icon: ArrowDownRight, tone: "danger" },
  { label: "Evolução", value: "-9,89%", note: "Contra o período anterior", icon: ArrowUpRight, tone: "direct" },
];

const TONE_TEXT: Record<KpiTone, string> = {
  info: "text-status-info-fg",
  warm: "text-detail-warm-fg",
  success: "text-status-success-fg",
  danger: "text-status-danger-fg",
  direct: "text-status-direct-fg",
};

const eyebrow = "text-[clamp(0.625rem,0.62vw,0.875rem)] font-bold tracking-[0.16em] uppercase";
const panel = "flex min-h-0 min-w-0 flex-col rounded-2xl border border-border bg-card p-[clamp(0.875rem,1.05vw,1.5rem)]";
const panelTitle = "text-[clamp(0.9375rem,1.12vw,1.5rem)] font-bold tracking-tight text-foreground";
const tooltipStyle = {
  backgroundColor: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  color: "var(--popover-foreground)",
  boxShadow: "0 12px 32px color-mix(in oklab, var(--background) 70%, transparent)",
  fontSize: "12px",
};

function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}

function AvailabilityPanel() {
  const latest = WALL_FLEET_AVAILABILITY[WALL_FLEET_AVAILABILITY.length - 1];

  return (
    <section aria-labelledby="wall-availability-title" className={`${panel} min-h-[20rem] lg:min-h-0`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <p className={`${eyebrow} text-primary`}>Disponibilidade</p>
          <h3 id="wall-availability-title" className={`mt-1 truncate ${panelTitle}`}>
            Veículos disponíveis por dia
          </h3>
        </div>
        <div className="hidden text-right sm:block">
          <p className={`${eyebrow} text-muted-foreground`}>Último registro · 04/12</p>
          <p className="mt-1 text-[clamp(0.75rem,0.85vw,1.125rem)] font-semibold tabular-nums text-foreground">
            {latest?.cavalos ?? 0} cavalos <span className="text-muted-foreground">·</span> {latest?.carretas ?? 0} carretas
          </p>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[clamp(0.6875rem,0.72vw,0.9375rem)] font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-status-success-dot" aria-hidden="true" />
          Cavalos
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-status-info-fg" aria-hidden="true" />
          Carretas
        </span>
      </div>

      <div className="mt-1 min-h-0 min-w-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={WALL_FLEET_AVAILABILITY} margin={{ top: 16, right: 16, left: -10, bottom: 0 }} accessibilityLayer>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 6" />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--muted-foreground)", fontSize: 12, fontWeight: 600 }}
              tickLine={false}
              axisLine={false}
              dy={8}
            />
            <YAxis
              domain={[0, 260]}
              ticks={[0, 50, 100, 150, 200, 250]}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "var(--muted-foreground)", marginBottom: 6 }}
              formatter={(value: number, name: string) => [value, name === "cavalos" ? "Cavalos" : "Carretas"]}
              cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
            />
            <Line
              type="linear"
              dataKey="carretas"
              stroke="var(--status-info-fg)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "var(--status-info-fg)", strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
              animationDuration={900}
            />
            <Line
              type="linear"
              dataKey="cavalos"
              stroke="var(--status-success-dot)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "var(--status-success-dot)", strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
              animationDuration={900}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function SectorPanel({ ready }: { ready: boolean }) {
  const max = Math.max(...WALL_SECTOR_CLOSINGS.map((item) => item.value), 1);
  const total = WALL_SECTOR_CLOSINGS.reduce((sum, item) => sum + item.value, 0);
  const leader = WALL_SECTOR_CLOSINGS[0];

  return (
    <section aria-labelledby="wall-sector-title" className={`${panel} min-h-[20rem] lg:min-h-0`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className={`${eyebrow} text-primary`}>Distribuição</p>
          <h3 id="wall-sector-title" className={`mt-1 truncate ${panelTitle}`}>
            Encerramento por setor
          </h3>
        </div>
        <p className="pt-1 text-right text-[clamp(0.6875rem,0.72vw,0.9375rem)] font-medium text-muted-foreground">
          <span className="font-bold tabular-nums text-foreground">{total}</span> OS
        </p>
      </div>
      <p className="mt-1 truncate text-[clamp(0.6875rem,0.72vw,0.9375rem)] text-muted-foreground">
        {leader?.label} lidera com {leader ? Math.round((leader.value / total) * 100) : 0}% dos encerramentos
      </p>

      <ul className="mt-[clamp(0.5rem,1vh,1rem)] grid min-h-0 flex-1 grid-rows-[repeat(8,minmax(0,1fr))] gap-[clamp(0.25rem,0.55vh,0.5rem)]">
        {WALL_SECTOR_CLOSINGS.map((item, index) => (
          <li
            key={item.label}
            className="grid grid-cols-[clamp(5rem,6.5vw,8rem)_minmax(0,1fr)_2rem] items-center gap-[clamp(0.5rem,0.8vw,1rem)]"
          >
            <p className="truncate text-[clamp(0.625rem,0.68vw,0.875rem)] leading-none font-semibold text-muted-foreground uppercase">
              {item.label}
            </p>
            <div className="h-[clamp(0.375rem,0.65vh,0.625rem)] overflow-hidden rounded-full bg-muted/70">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                style={{
                  width: ready ? `${Math.max((item.value / max) * 100, 3)}%` : "0%",
                  transitionDelay: `${index * 55}ms`,
                }}
              />
            </div>
            <p className="text-right text-[clamp(0.75rem,0.85vw,1.125rem)] leading-none font-bold tabular-nums text-foreground">
              {item.value}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProductivityPanel() {
  const peak = WALL_DAILY_CLOSED.reduce((current, item) => (item.value > current.value ? item : current), WALL_DAILY_CLOSED[0]!);

  return (
    <section aria-labelledby="wall-productivity-title" className={`${panel} h-full min-h-[18rem] lg:min-h-0`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <p className={`${eyebrow} text-primary`}>Produtividade</p>
          <h3 id="wall-productivity-title" className={`mt-1 truncate ${panelTitle}`}>
            OS fechadas por dia
          </h3>
        </div>
        <div className="flex items-center gap-[clamp(0.875rem,1.5vw,2rem)] text-right">
          <div>
            <p className={`${eyebrow} text-muted-foreground`}>Pico do período</p>
            <p className="mt-1 text-[clamp(0.75rem,0.85vw,1.125rem)] font-semibold tabular-nums text-foreground">
              {peak.date} · {peak.value} OS
            </p>
          </div>
          <div className="hidden sm:block">
            <p className={`${eyebrow} text-detail-warm-fg`}>Referência</p>
            <p className="mt-1 text-[clamp(0.75rem,0.85vw,1.125rem)] font-semibold tabular-nums text-foreground">
              Meta {WALL_DAILY_TARGET} OS
            </p>
          </div>
        </div>
      </div>

      <div className="mt-1 min-h-0 min-w-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={WALL_DAILY_CLOSED} margin={{ top: 20, right: 16, left: -10, bottom: 0 }} accessibilityLayer>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 6" />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--muted-foreground)", fontSize: 12, fontWeight: 600 }}
              tickLine={false}
              axisLine={false}
              dy={8}
            />
            <YAxis
              domain={[0, 45]}
              ticks={[0, 15, 30, 45]}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "var(--muted-foreground)", marginBottom: 6 }}
              formatter={(value: number) => [`${value} OS`, "Fechadas"]}
              cursor={{ fill: "var(--muted)", opacity: 0.35 }}
            />
            <ReferenceLine
              y={WALL_DAILY_TARGET}
              stroke="var(--detail-warm-fg)"
              strokeDasharray="6 6"
              strokeWidth={1.5}
              label={{ value: `Meta ${WALL_DAILY_TARGET}`, fill: "var(--detail-warm-fg)", fontSize: 11, position: "insideTopRight" }}
            />
            <Bar
              dataKey="value"
              radius={[7, 7, 2, 2]}
              maxBarSize={120}
              animationDuration={850}
              label={{ position: "top", fill: "var(--foreground)", fontSize: 12, fontWeight: 700 }}
            >
              {WALL_DAILY_CLOSED.map((entry) => (
                <Cell
                  key={entry.date}
                  fill={
                    entry.value === 0
                      ? "var(--muted)"
                      : entry.value >= WALL_DAILY_TARGET
                        ? "var(--status-success-dot)"
                        : "var(--status-danger-dot)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function PerformanceWallSlide() {
  const ready = useReady();

  return (
    <div className="flex min-h-0 flex-1 animate-in flex-col gap-[clamp(0.625rem,0.9vw,1.125rem)] duration-500 fade-in motion-reduce:animate-none">
      <section aria-label="Indicadores de desempenho" className="grid grid-cols-2 gap-[clamp(0.625rem,0.9vw,1.125rem)] sm:grid-cols-3 lg:grid-cols-5">
        {KPIS.map((kpi) => {
          const IconComponent = kpi.icon;
          return (
            <article key={kpi.label} className="min-w-0 rounded-2xl border border-border bg-card p-[clamp(0.875rem,1.05vw,1.5rem)]">
              <div className="flex items-center justify-between gap-3">
                <h3 className={`truncate ${eyebrow} text-muted-foreground`}>{kpi.label}</h3>
                <IconComponent className={`size-[1.1em] shrink-0 ${TONE_TEXT[kpi.tone]}`} aria-hidden="true" />
              </div>
              <p className={`mt-[clamp(0.25rem,0.65vh,0.625rem)] truncate text-[clamp(1.65rem,2.35vw,3.25rem)] leading-none font-bold tracking-[-0.035em] tabular-nums ${TONE_TEXT[kpi.tone]}`}>
                {kpi.value}
              </p>
              <p className="mt-2 truncate text-[clamp(0.625rem,0.68vw,0.875rem)] text-muted-foreground">{kpi.note}</p>
            </article>
          );
        })}
      </section>

      <div className="grid min-h-0 flex-1 gap-[clamp(0.625rem,0.9vw,1.125rem)] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="grid min-h-0 gap-[clamp(0.625rem,0.9vw,1.125rem)] lg:col-span-2 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <AvailabilityPanel />
          <SectorPanel ready={ready} />
        </div>
        <div className="min-h-0 lg:col-span-2">
          <ProductivityPanel />
        </div>
      </div>
    </div>
  );
}
