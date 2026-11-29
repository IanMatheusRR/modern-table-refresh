import { useState, type ComponentType, type SVGProps } from "react";
import {
  CalendarClock,
  Check,
  ChevronDown,
  CircleCheck,
  CircleHelp,
  ClipboardList,
  Clock3,
  LayoutGrid,
  RotateCcw,
  Search,
  SlidersHorizontal,
  TimerReset,
  Truck,
} from "lucide-react";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const INITIAL_FILTERS = {
  orderType: "Todos",
  fleetType: "Todos",
  tractorStatus: "Todos",
  orderStatus: "Todos",
  plate: "",
};

const FILTER_FIELDS = [
  {
    key: "orderType",
    label: "Tipo de OS",
    options: ["Todos", "Preventiva", "Corretiva"],
  },
  {
    key: "fleetType",
    label: "Tipo de frota",
    options: ["Todos", "Cavalo", "Carreta"],
  },
  {
    key: "tractorStatus",
    label: "Situação dos cavalos",
    options: ["Todos", "Disponível", "Em manutenção", "Em viagem"],
  },
  {
    key: "orderStatus",
    label: "Status da OS",
    options: ["Todos", "Aberta", "Atrasada", "Vence em 1 dia", "No prazo", "Concluída"],
  },
] as const;

const FLEET_SUMMARY = [
  { label: "Cavalos", value: 58, icon: Truck },
  { label: "Carretas", value: 29, icon: Truck },
  { label: "Total de veículos", value: 87, icon: LayoutGrid },
];

const ORDER_METRICS: Array<{
  label: string;
  value: string;
  description: string;
  icon: Icon;
  tone: "primary" | "danger" | "warm" | "success" | "info";
  percentage?: number;
}> = [
  {
    label: "OS abertas",
    value: "92",
    description: "Total na seleção atual",
    icon: ClipboardList,
    tone: "primary",
    percentage: 100,
  },
  {
    label: "OS atrasadas",
    value: "5",
    description: "5,4% das ordens abertas",
    icon: Clock3,
    tone: "danger",
    percentage: (5 / 92) * 100,
  },
  {
    label: "Vence em 1 dia",
    value: "33",
    description: "35,9% das ordens abertas",
    icon: CalendarClock,
    tone: "warm",
    percentage: (33 / 92) * 100,
  },
  {
    label: "No prazo",
    value: "54",
    description: "58,7% das ordens abertas",
    icon: CircleCheck,
    tone: "success",
    percentage: (54 / 92) * 100,
  },
  {
    label: "Atraso médio",
    value: "2,6 dias",
    description: "Entre as 5 OS atrasadas",
    icon: TimerReset,
    tone: "info",
  },
];

const toneClasses = {
  primary: { text: "text-primary", bar: "bg-primary" },
  danger: { text: "text-status-danger-fg", bar: "bg-status-danger-dot" },
  warm: { text: "text-detail-warm-fg", bar: "bg-detail-warm-fg" },
  success: { text: "text-status-success-fg", bar: "bg-status-success-dot" },
  info: { text: "text-status-info-fg", bar: "bg-status-info-fg" },
};

const fieldClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm font-medium text-foreground outline-hidden transition-colors hover:border-primary/35 focus:border-primary focus:bg-card focus:ring-3 focus:ring-primary/10";

function MetricCard({ metric }: { metric: (typeof ORDER_METRICS)[number] }) {
  const IconComponent = metric.icon;
  const tone = toneClasses[metric.tone];

  return (
    <article className="group relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <IconComponent className={`size-4 shrink-0 ${tone.text}`} aria-hidden="true" />
          <h3 className="truncate text-xs font-semibold text-foreground">{metric.label}</h3>
        </div>
        {metric.percentage !== undefined ? (
          <span className="shrink-0 text-[10px] font-medium tabular-nums text-muted-foreground">
            {metric.percentage.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%
          </span>
        ) : null}
      </div>

      <p className={`mt-5 text-3xl font-bold tracking-[-0.04em] tabular-nums ${tone.text}`}>
        {metric.value}
      </p>
      <p className="mt-1.5 text-[11px] text-muted-foreground">{metric.description}</p>

      {metric.percentage !== undefined ? (
        <div
          className="mt-5 h-1 overflow-hidden rounded-full bg-muted"
          role="img"
          aria-label={`${metric.label}: ${metric.percentage.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% das OS abertas`}
        >
          <div
            className={`h-full rounded-full ${tone.bar} transition-[width] duration-500`}
            style={{ width: `${Math.max(metric.percentage, 3)}%` }}
          />
        </div>
      ) : (
        <div className="mt-5 flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
          <span className="h-1 w-1 rounded-full bg-status-info-fg" />
          Previsão vencida
        </div>
      )}
    </article>
  );
}

export function MaintenanceDashboard() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [helpOpen, setHelpOpen] = useState(false);
  const [applied, setApplied] = useState(false);

  const activeCount =
    Object.entries(filters).filter(([key, value]) =>
      key === "plate" ? value.trim().length > 0 : value !== "Todos",
    ).length;

  const clearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setApplied(false);
  };

  return (
    <main className="min-h-screen bg-background px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
              Filial 1 · WR · Painel 13
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Visão operacional
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Acompanhe as ordens abertas e os veículos da seleção.
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-status-success-fg">
              <span className="size-1.5 rounded-full bg-status-success-dot" />
              Atualização automática
            </p>
            <p className="mt-1.5 text-[11px] tabular-nums text-muted-foreground">
              Última leitura em 29/11/2026 às 13:02:41
            </p>
          </div>
        </header>

        <section aria-labelledby="operational-filters-title" className="mt-5 rounded-2xl border border-border bg-card shadow-2xs">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setApplied(true);
            }}
          >
            <div className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="size-4 text-primary" aria-hidden="true" />
                  <h2 id="operational-filters-title" className="text-base font-bold tracking-tight text-foreground">
                    Filtros operacionais
                  </h2>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Combine os filtros para conferir as OS e os veículos da seleção.
                </p>
              </div>
              {activeCount > 0 ? (
                <span className="w-fit rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold text-accent-foreground">
                  {activeCount} {activeCount === 1 ? "filtro ativo" : "filtros ativos"}
                </span>
              ) : null}
            </div>

            <div className="grid gap-4 px-5 pt-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 xl:grid-cols-5">
              {FILTER_FIELDS.map((field) => (
                <label key={field.key} className="block min-w-0">
                  <span className="mb-2 block text-[11px] font-semibold text-foreground">{field.label}</span>
                  <select
                    value={filters[field.key]}
                    onChange={(event) => {
                      setFilters((current) => ({ ...current, [field.key]: event.target.value }));
                      setApplied(false);
                    }}
                    className={fieldClass}
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}

              <label className="block min-w-0 sm:col-span-2 lg:col-span-1">
                <span className="mb-2 block text-[11px] font-semibold text-foreground">Placa do veículo</span>
                <span className="relative block">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="search"
                    value={filters.plate}
                    onChange={(event) => {
                      setFilters((current) => ({ ...current, plate: event.target.value }));
                      setApplied(false);
                    }}
                    placeholder="Digite cavalo ou carreta"
                    className={`${fieldClass} pr-3.5 pl-10 placeholder:font-normal placeholder:text-muted-foreground`}
                  />
                </span>
              </label>
            </div>

            <div className="mx-5 mt-5 border-t border-border/80 sm:mx-6">
              <button
                type="button"
                aria-expanded={helpOpen}
                aria-controls="filter-help"
                onClick={() => setHelpOpen((current) => !current)}
                className="inline-flex h-11 items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
              >
                <CircleHelp className="size-3.5" aria-hidden="true" />
                Como funcionam os filtros
                <ChevronDown className={`size-3.5 transition-transform duration-200 ${helpOpen ? "rotate-180" : ""}`} />
              </button>
              {helpOpen ? (
                <div id="filter-help" className="mb-4 max-w-3xl rounded-xl bg-muted/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground data-[state=open]:animate-in data-[state=open]:fade-in-0">
                  Os filtros são combinados. Ao aplicar, a seleção considera todos os campos preenchidos e a placa informada.
                </div>
              ) : null}
            </div>

            <div className="flex flex-col-reverse gap-3 px-5 pb-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-6">
              <p className="min-h-4 text-[11px] text-muted-foreground" aria-live="polite">
                {applied ? (
                  <span className="inline-flex items-center gap-1.5 font-medium text-status-success-fg">
                    <Check className="size-3.5" /> Seleção atualizada com os filtros escolhidos.
                  </span>
                ) : (
                  "Selecione os critérios e aplique para atualizar a visão."
                )}
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-input bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  <RotateCcw className="size-3.5" /> Limpar filtros
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-2xs transition-colors hover:bg-primary/90"
                >
                  Aplicar filtros
                </button>
              </div>
            </div>
          </form>

          <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-muted/20 px-2 py-4 sm:px-6">
            {FLEET_SUMMARY.map((item) => {
              const FleetIcon = item.icon;
              return (
                <div key={item.label} className="flex min-w-0 items-center justify-center gap-2.5 px-2 sm:gap-3 sm:px-4">
                  <FleetIcon className="hidden size-4 shrink-0 text-primary sm:block" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-medium text-muted-foreground sm:text-xs">{item.label}</p>
                    <p className="mt-0.5 text-xl font-bold tracking-tight tabular-nums text-foreground sm:text-2xl">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="orders-overview-title" className="mt-7">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">Ordens de serviço</p>
              <h2 id="orders-overview-title" className="mt-1 text-lg font-bold tracking-tight text-foreground">
                Panorama da seleção
              </h2>
            </div>
            <p className="text-[11px] tabular-nums text-muted-foreground">92 ordens abertas · 87 veículos</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {ORDER_METRICS.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>
        </section>

        <footer className="mt-5 flex justify-end border-t border-border/70 pt-3 text-[10px] text-muted-foreground">
          Cadastro dos cavalos atualizado em 29/11/2026 às 13:02:29
        </footer>
      </div>
    </main>
  );
}
