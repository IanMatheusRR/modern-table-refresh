import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  Area,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  COMPOSITION,
  DAILY_COSTS,
  TOP_ITEMS,
  TOP_PLATES,
  TOP_SERVICE_ORDERS,
  TOTAL_MOVED,
  groupCosts,
  type CostGrouping,
  type CostPoint,
  type RankingItem,
} from "@/data/movement-dashboard";
import { formatBRL } from "@/data/movements";
import { PeriodFiltersCard } from "@/components/PeriodFiltersCard";
import { OutsideRadiusCard } from "@/components/OutsideRadiusCard";

const costChartConfig = {
  stock: { label: "Saídas do estoque", color: "var(--primary)" },
  direct: { label: "Aplicações diretas", color: "var(--status-info-fg)" },
} satisfies ChartConfig;

const compositionChartConfig = {
  entries: { label: "Entradas", color: "var(--status-success-dot)" },
  stock: { label: "Saídas", color: "var(--primary)" },
  direct: { label: "Aplicações diretas", color: "var(--status-info-fg)" },
} satisfies ChartConfig;

function formatCompactBRL(value: number) {
  if (value >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
  }
  if (value >= 1_000) return `R$ ${Math.round(value / 1_000)} mil`;
  return formatBRL(value);
}

function formatAxisBRL(value: number) {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
  }
  if (value >= 1_000) return `${Math.round(value / 1_000)} mil`;
  return value.toLocaleString("pt-BR");
}

function DashboardCard({
  eyebrow,
  title,
  description,
  action,
  children,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`min-w-0 rounded-2xl border border-border bg-card shadow-2xs ${className}`}>
      <header className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">{eyebrow}</p>
          <h3 className="mt-1 text-lg font-bold tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

function CostTooltipValue({
  name,
  value,
}: {
  name: string | number;
  value: string | number | (string | number)[];
}) {
  const singleValue = Array.isArray(value) ? (value[0] ?? 0) : value;

  return (
    <div className="flex min-w-[190px] items-center justify-between gap-6">
      <span className="text-xs text-muted-foreground">{name}</span>
      <span className="text-xs font-semibold tabular-nums text-foreground">
        {formatBRL(Number(singleValue))}
      </span>
    </div>
  );
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

function CostsChart() {
  const [grouping, setGrouping] = useState<CostGrouping>("day");
  const [visibleSeries, setVisibleSeries] = useState({ stock: true, direct: true });
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const data = useMemo(() => groupCosts(DAILY_COSTS, grouping), [grouping]);

  const pointTotal = (point: CostPoint) =>
    (visibleSeries.stock ? point.stock : 0) + (visibleSeries.direct ? point.direct : 0);
  const totalCost = data.reduce((total, point) => total + pointTotal(point), 0);
  const peak = data.reduce((highest, point) =>
    pointTotal(point) > pointTotal(highest) ? point : highest,
  );
  const selectedPoint = data.find((point) => point.label === selectedLabel);
  const periodLabel = grouping === "day" ? "dia" : grouping === "week" ? "semana" : "mês";

  const toggleSeries = (series: keyof typeof visibleSeries) => {
    setVisibleSeries((current) => ({ ...current, [series]: !current[series] }));
  };

  return (
    <DashboardCard
      eyebrow="Manutenção interna e externa"
      title="Evolução dos custos"
      description="Passe o mouse ou toque em um ponto para inspecionar e fixar os valores."
      action={
        <label className="shrink-0">
          <span className="sr-only">Agrupar custos por</span>
          <select
            aria-label="Agrupar custos por"
            value={grouping}
            onChange={(event) => {
              setGrouping(event.target.value as CostGrouping);
              setSelectedLabel(null);
            }}
            className="h-9 rounded-lg border border-input bg-card px-3 text-xs font-medium text-foreground outline-hidden transition-colors focus:border-primary focus:ring-3 focus:ring-primary/10"
          >
            <option value="day">Por dia</option>
            <option value="week">Por semana</option>
            <option value="month">Por mês</option>
          </select>
        </label>
      }
    >
      <div className="mx-5 mt-5 grid grid-cols-3 divide-x divide-border border-y border-border py-3 sm:mx-6">
        <div className="min-w-0 pr-3">
          <p className="text-[10px] font-medium text-muted-foreground">Total no período</p>
          <p className="mt-1 truncate text-sm font-bold tabular-nums text-foreground" title={formatBRL(totalCost)}>
            {formatCompactBRL(totalCost)}
          </p>
        </div>
        <div className="min-w-0 px-3">
          <p className="text-[10px] font-medium text-muted-foreground">Maior custo · {peak.label}</p>
          <p
            className="mt-1 truncate text-sm font-bold tabular-nums text-primary"
            title={formatBRL(pointTotal(peak))}
          >
            {formatCompactBRL(pointTotal(peak))}
          </p>
        </div>
        <div className="min-w-0 pl-3">
          <p className="text-[10px] font-medium text-muted-foreground">Média por {periodLabel}</p>
          <p
            className="mt-1 truncate text-sm font-bold tabular-nums text-foreground"
            title={formatBRL(totalCost / data.length)}
          >
            {formatCompactBRL(totalCost / data.length)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 px-5 sm:px-6">
        <button
          type="button"
          aria-pressed={visibleSeries.stock}
          aria-label="Exibir saídas do estoque"
          disabled={visibleSeries.stock && !visibleSeries.direct}
          onClick={() => toggleSeries("stock")}
          className="inline-flex h-8 items-center gap-2 rounded-lg border border-input bg-card px-3 text-[11px] font-medium text-foreground shadow-2xs transition-all hover:border-primary/40 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-100 aria-pressed=false:text-muted-foreground aria-pressed=false:opacity-50 aria-pressed=false:shadow-none"
        >
          <span className="h-0.5 w-4 rounded-full bg-primary" /> Saídas do estoque
        </button>
        <button
          type="button"
          aria-pressed={visibleSeries.direct}
          aria-label="Exibir aplicações diretas"
          disabled={visibleSeries.direct && !visibleSeries.stock}
          onClick={() => toggleSeries("direct")}
          className="inline-flex h-8 items-center gap-2 rounded-lg border border-input bg-card px-3 text-[11px] font-medium text-foreground shadow-2xs transition-all hover:border-status-info-fg/40 hover:bg-status-info-bg disabled:cursor-not-allowed disabled:opacity-100 aria-pressed=false:text-muted-foreground aria-pressed=false:opacity-50 aria-pressed=false:shadow-none"
        >
          <span className="h-0.5 w-4 rounded-full bg-status-info-fg" /> Aplicações diretas
        </button>
        <span className="ml-auto text-[10px] text-muted-foreground">Clique para comparar</span>
      </div>

      <div
        className="overflow-x-auto px-3 pt-2 pb-1 sm:px-4"
        role="group"
        aria-label="Gráfico de duas linhas da evolução dos custos. Clique em um período para ver os detalhes."
      >
        <ChartContainer config={costChartConfig} className="h-[320px] w-full min-w-[680px] aspect-auto">
          <LineChart
            key={grouping}
            data={data}
            margin={{ top: 16, right: 16, left: 4, bottom: 0 }}
            accessibilityLayer
            onClick={(chartState) => {
              const label = chartState?.activeLabel;
              if (typeof label === "string") {
                setSelectedLabel((current) => (current === label ? null : label));
              }
            }}
          >
            <defs>
              <linearGradient id="cost-stock-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-stock)" stopOpacity={0.14} />
                <stop offset="100%" stopColor="var(--color-stock)" stopOpacity={0.015} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
            <ReferenceLine y={0} stroke="var(--foreground)" strokeOpacity={0.45} strokeDasharray="5 5" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tickMargin={12}
              fontSize={10}
              minTickGap={18}
              padding={{ left: 12, right: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => formatAxisBRL(value)}
              fontSize={10}
              width={60}
            />
            <ChartTooltip
              cursor={{ stroke: "var(--primary)", strokeOpacity: 0.25, strokeWidth: 1 }}
              content={
                <ChartTooltipContent
                  className="rounded-xl border-primary/20 bg-accent/95 px-3 py-2.5 shadow-lg"
                  labelClassName="mb-1 text-xs font-semibold text-foreground"
                  labelFormatter={(label, payload) => {
                    const point = payload[0]?.payload as CostPoint | undefined;
                    return (
                      <div className="flex min-w-[210px] items-center justify-between gap-5 border-b border-border pb-2">
                        <span>{label}</span>
                        {point ? <span className="tabular-nums">Total · {formatBRL(pointTotal(point))}</span> : null}
                      </div>
                    );
                  }}
                  formatter={(value, name) => <CostTooltipValue name={name} value={value} />}
                />
              }
            />
            {visibleSeries.stock ? (
              <Area
                key="stock-fill"
                type="linear"
                dataKey="stock"
                stroke="none"
                fill="url(#cost-stock-fill)"
                dot={false}
                activeDot={false}
                tooltipType="none"
                isAnimationActive={!reducedMotion && !selectedLabel}
                animationDuration={800}
                animationEasing="ease-out"
              />
            ) : null}
            {selectedPoint ? (
              <ReferenceLine
                key="selected-period"
                x={selectedPoint.label}
                stroke="var(--primary)"
                strokeOpacity={0.35}
                strokeDasharray="4 4"
              />
            ) : null}
            {visibleSeries.stock ? (
              <Line
                key="stock-line"
                type="linear"
                dataKey="stock"
                name="Saídas do estoque"
                stroke="var(--color-stock)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "var(--color-stock)", stroke: "var(--card)", strokeWidth: 2 }}
                isAnimationActive={!reducedMotion && !selectedLabel}
                animationDuration={800}
                animationEasing="ease-out"
                className="cursor-pointer"
              />
            ) : null}
            {visibleSeries.direct ? (
              <Line
                key="direct-line"
                type="linear"
                dataKey="direct"
                name="Aplicações diretas"
                stroke="var(--color-direct)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "var(--color-direct)", stroke: "var(--card)", strokeWidth: 2 }}
                isAnimationActive={!reducedMotion && !selectedLabel}
                animationBegin={90}
                animationDuration={800}
                animationEasing="ease-out"
                className="cursor-pointer"
              />
            ) : null}
          </LineChart>
        </ChartContainer>
      </div>
      <p className="px-5 pt-1 text-[10px] text-muted-foreground sm:hidden">
        Arraste o gráfico para o lado para ver todos os períodos.
      </p>

      <div className="mx-5 mt-2 mb-5 min-h-[72px] sm:mx-6" aria-live="polite">
        {selectedPoint ? (
          <div className="rounded-xl border border-primary/20 bg-accent/50 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold text-foreground">
                Período selecionado · <span className="text-primary">{selectedPoint.label}</span>
              </p>
              <button
                type="button"
                onClick={() => setSelectedLabel(null)}
                className="rounded-md px-2 py-1 text-[10px] font-semibold text-primary transition-colors hover:bg-accent"
              >
                Limpar seleção
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {visibleSeries.stock ? (
                <p className="text-[11px] text-muted-foreground">
                  Estoque <strong className="ml-1.5 tabular-nums text-primary">{formatBRL(selectedPoint.stock)}</strong>
                </p>
              ) : null}
              {visibleSeries.direct ? (
                <p className="text-[11px] text-muted-foreground">
                  Aplicações diretas{" "}
                  <strong className="ml-1.5 tabular-nums text-status-info-fg">
                    {formatBRL(selectedPoint.direct)}
                  </strong>
                </p>
              ) : null}
              <p className="text-[11px] text-muted-foreground">
                Total <strong className="ml-1.5 tabular-nums text-foreground">{formatBRL(pointTotal(selectedPoint))}</strong>
              </p>
            </div>
          </div>
        ) : (
          <p className="flex h-full min-h-[72px] items-center text-[11px] text-muted-foreground">
            Selecione um ponto para manter os valores do período visíveis aqui.
          </p>
        )}
      </div>
    </DashboardCard>
  );
}

function CompositionChart() {
  return (
    <DashboardCard
      eyebrow="Composição dos lançamentos"
      title="Estoque e aplicações diretas"
      description="Participação de cada tipo de lançamento no valor movimentado."
    >
      <div
        className="relative mx-auto mt-3 h-[218px] max-w-[300px]"
        role="img"
        aria-label={`Gráfico de composição dos lançamentos, total ${formatBRL(TOTAL_MOVED)}`}
      >
        <ChartContainer config={compositionChartConfig} className="h-full w-full aspect-auto">
          <PieChart>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  hideLabel
                  className="rounded-xl border-border bg-popover px-3 py-2.5 shadow-lg"
                  formatter={(value, name) => <CostTooltipValue name={name} value={value} />}
                />
              }
            />
            <Pie
              data={COMPOSITION}
              dataKey="value"
              nameKey="name"
              innerRadius="70%"
              outerRadius="94%"
              paddingAngle={3}
              cornerRadius={7}
              stroke="var(--card)"
              strokeWidth={3}
            >
              {COMPOSITION.map((item) => (
                <Cell key={item.key} fill={`var(--color-${item.key})`} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] text-muted-foreground">Total movimentado</span>
          <strong className="mt-1 text-xl font-bold tracking-tight tabular-nums text-foreground">
            {formatBRL(TOTAL_MOVED)}
          </strong>
        </div>
      </div>
      <div className="mx-5 mb-5 space-y-2 border-t border-border/70 pt-4 sm:mx-6">
        {COMPOSITION.map((item) => {
          const percentage = (item.value / TOTAL_MOVED) * 100;
          return (
            <div key={item.key} className="flex items-center gap-3 text-xs">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  item.key === "entries"
                    ? "bg-status-success-dot"
                    : item.key === "stock"
                      ? "bg-primary"
                      : "bg-status-info-fg"
                }`}
              />
              <span className="min-w-0 flex-1 text-muted-foreground">{item.name}</span>
              <span className="w-12 text-right text-[11px] tabular-nums text-muted-foreground">
                {percentage.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%
              </span>
              <strong className="w-24 text-right font-semibold tabular-nums text-foreground">
                {formatCompactBRL(item.value)}
              </strong>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}

function RankingCard({
  eyebrow,
  title,
  description,
  items,
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: RankingItem[];
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? items : items.slice(0, 5);
  const maximum = Math.max(...items.map((item) => item.value));

  return (
    <DashboardCard eyebrow={eyebrow} title={title} description={description}>
      <ol className="mt-4 px-5 sm:px-6">
        {visibleItems.map((item) => {
          const rank = items.indexOf(item) + 1;
          return (
            <li key={item.name} className="border-b border-border/70 py-3.5 last:border-b-0">
              <div className="flex items-start gap-3">
                <span className="w-5 shrink-0 pt-0.5 text-[11px] font-semibold tabular-nums text-muted-foreground">
                  {String(rank).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-foreground" title={item.name}>
                    {item.name}
                  </p>
                  <p className="mt-1 truncate text-[10px] text-muted-foreground" title={item.description}>
                    {item.description}
                  </p>
                </div>
                <strong className="shrink-0 pt-0.5 text-xs font-semibold whitespace-nowrap tabular-nums text-primary">
                  {formatBRL(item.value)}
                </strong>
              </div>
              <div className="mt-2.5 ml-8 h-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary/65"
                  style={{ width: `${Math.max((item.value / maximum) * 100, 2)}%` }}
                />
              </div>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        aria-expanded={expanded}
        className="mx-5 mb-4 inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[11px] font-semibold text-primary transition hover:bg-accent sm:mx-6"
      >
        {expanded ? (
          <>
            Mostrar menos <ChevronUp className="size-3.5" />
          </>
        ) : (
          <>
            Ver ranking completo <ChevronDown className="size-3.5" />
          </>
        )}
      </button>
    </DashboardCard>
  );
}

function ServiceOrdersCard() {
  const maximum = Math.max(...TOP_SERVICE_ORDERS.map((item) => item.value));

  return (
    <DashboardCard
      eyebrow="Ordens de serviço"
      title="OS com maiores custos"
      description="As dez ordens de serviço com maior valor em saídas e aplicações diretas."
      action={
        <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold text-accent-foreground">
          Top 10
        </span>
      }
    >
      <ol className="mt-4 grid px-5 sm:px-6 lg:grid-cols-2 lg:gap-x-10">
        {TOP_SERVICE_ORDERS.map((item, index) => (
          <li key={item.name} className="border-b border-border/70 py-3.5 lg:nth-last-child(-n+2):border-b-0">
            <div className="flex items-center gap-3">
              <span className="w-5 shrink-0 text-[11px] font-semibold tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground">{item.name}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">{item.description}</p>
              </div>
              <strong className="text-xs font-semibold whitespace-nowrap tabular-nums text-primary">
                {formatBRL(item.value)}
              </strong>
            </div>
            <div className="mt-2.5 ml-8 h-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary/65"
                style={{ width: `${(item.value / maximum) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
      <div className="h-3" />
    </DashboardCard>
  );
}

export function MovementDashboard() {
  return (
    <section aria-labelledby="movement-dashboard-title" className="bg-background p-3 pb-0">
      <div className="mx-auto w-full max-w-[1920px]">
        <header className="flex flex-col gap-3 px-2 pt-3 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">
              Análise do almoxarifado
            </p>
            <h2 id="movement-dashboard-title" className="mt-1 text-2xl font-bold tracking-tight text-foreground">
              Visão geral das movimentações
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Custos, veículos e itens com maior movimentação no período.
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
              Novembro de 2026
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums text-primary">{formatBRL(TOTAL_MOVED)}</p>
          </div>
        </header>

        <PeriodFiltersCard />

        <div className="grid gap-3 xl:grid-cols-[minmax(0,1.65fr)_minmax(340px,1fr)]">
          <CostsChart />
          <CompositionChart />
        </div>

        <div className="mt-3">
          <ServiceOrdersCard />
        </div>

        <div className="mt-3">
          <OutsideRadiusCard />
        </div>

        <div className="mt-3 grid items-start gap-3 xl:grid-cols-2">
          <RankingCard
            eyebrow="Frota"
            title="Placas com maior custo"
            description="Veículos com maior valor movimentado, do maior para o menor custo."
            items={TOP_PLATES}
          />
          <RankingCard
            eyebrow="Almoxarifado"
            title="Itens com maior custo"
            description="Custo total, quantidade movimentada e custo médio de cada item."
            items={TOP_ITEMS}
          />
        </div>
      </div>
    </section>
  );
}
