import { useMemo, useState, type ComponentType, type SVGProps } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Maximize2,
  Minimize2,
  RotateCcw,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLOSED_ORDER_ROWS } from "@/data/performance-index";
import { PerformanceCharts } from "@/components/PerformanceCharts";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const INITIAL_FILTERS = {
  startDate: "2026-11-01",
  endDate: "2026-11-30",
  orderType: "Todos",
  fleetType: "Todos",
};

const KPI_CARDS: Array<{
  label: string;
  value: string;
  description: string;
  icon: Icon;
  tone: "primary" | "warm" | "success" | "danger";
  progress?: number;
}> = [
  { label: "OS fechadas", value: "565", description: "No período selecionado", icon: CheckCircle2, tone: "primary" },
  { label: "Tempo médio", value: "4,6 dias", description: "Da inclusão ao encerramento", icon: Clock3, tone: "warm" },
  { label: "Frota disponível", value: "90,26%", description: "Na data final do período", icon: ArrowUpRight, tone: "success", progress: 90.26 },
  { label: "Frota indisponível", value: "9,74%", description: "Com manutenção em aberto", icon: ArrowDownRight, tone: "danger", progress: 9.74 },
  { label: "Evolução das OS", value: "-16,42%", description: "676 OS no período anterior · 02/10 a 31/10", icon: TrendingDown, tone: "danger" },
];

const toneClasses = {
  primary: { text: "text-primary", bar: "bg-primary" },
  warm: { text: "text-detail-warm-fg", bar: "bg-detail-warm-fg" },
  success: { text: "text-status-success-fg", bar: "bg-status-success-dot" },
  danger: { text: "text-status-danger-fg", bar: "bg-status-danger-dot" },
};

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm font-medium text-foreground outline-hidden transition-colors hover:border-primary/35 focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/15";

export function PerformanceIndexDashboard() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [expandedTable, setExpandedTable] = useState(false);

  const filteredRows = useMemo(() => {
    return CLOSED_ORDER_ROWS.filter((row) => {
      if (filters.orderType !== "Todos" && row.orderType !== filters.orderType) return false;
      if (filters.fleetType !== "Todos" && row.fleetType !== filters.fleetType) return false;
      if (selectedSector && !row.sector.includes(selectedSector)) return false;
      return true;
    });
  }, [filters.orderType, filters.fleetType, selectedSector]);

  const clearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSelectedSector(null);
  };

  return (
    <main className="min-h-screen bg-background px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
              Inteligência da manutenção
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Índice de Desempenho
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Produtividade da oficina, tempo de encerramento e disponibilidade diária da frota.
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-status-success-fg">
              <span className="size-1.5 rounded-full bg-status-success-dot" />
              Dados consolidados
            </p>
            <p className="mt-1 text-[11px] tabular-nums text-muted-foreground">
              Atualização em 30/11/2026 às 15:41:15 · 124 registros no espelho
            </p>
          </div>
        </header>

        <section
          aria-label="Filtros do período"
          className="mt-5 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-2xs sm:px-5"
        >
          <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
            <label className="block min-w-0">
              <span className="mb-1 block text-[11px] font-semibold text-foreground">Data inicial</span>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters((c) => ({ ...c, startDate: e.target.value }))}
                className={fieldClass}
              />
            </label>

            <label className="block min-w-0">
              <span className="mb-1 block text-[11px] font-semibold text-foreground">Data final</span>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters((c) => ({ ...c, endDate: e.target.value }))}
                className={fieldClass}
              />
            </label>

            <label className="block min-w-0">
              <span className="mb-1 block text-[11px] font-semibold text-foreground">Tipo de OS</span>
              <select
                value={filters.orderType}
                onChange={(e) => setFilters((c) => ({ ...c, orderType: e.target.value }))}
                className={fieldClass}
              >
                <option value="Todos">Todos</option>
                <option value="Corretiva">Corretiva</option>
                <option value="Borracharia">Borracharia</option>
                <option value="Preventiva">Preventiva</option>
              </select>
            </label>

            <label className="block min-w-0">
              <span className="mb-1 block text-[11px] font-semibold text-foreground">Tipo de frota</span>
              <select
                value={filters.fleetType}
                onChange={(e) => setFilters((c) => ({ ...c, fleetType: e.target.value }))}
                className={fieldClass}
              >
                <option value="Todos">Todos</option>
                <option value="Cavalo">Cavalo</option>
                <option value="Carreta">Carreta</option>
              </select>
            </label>

            <Button type="button" variant="outline" size="sm" onClick={clearFilters} className="h-9">
              <RotateCcw className="size-3.5" /> Limpar
            </Button>
          </div>
        </section>

        <section aria-label="Indicadores principais" className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {KPI_CARDS.map((card) => {
            const IconComponent = card.icon;
            const tone = toneClasses[card.tone];
            return (
              <article
                key={card.label}
                className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-2xs transition hover:border-primary/25"
              >
                <div className="flex items-center gap-2">
                  <IconComponent className={`size-4 shrink-0 ${tone.text}`} aria-hidden="true" />
                  <h2 className="truncate text-xs font-semibold text-foreground">{card.label}</h2>
                </div>
                <p className={`mt-3 text-2xl font-bold tracking-[-0.03em] tabular-nums sm:text-3xl ${tone.text}`}>
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">{card.description}</p>
                {card.progress !== undefined ? (
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${tone.bar}`}
                      style={{ width: `${Math.max(card.progress, 4)}%` }}
                    />
                  </div>
                ) : null}
              </article>
            );
          })}
        </section>

        <PerformanceCharts
          selectedSector={selectedSector}
          onSelectSector={setSelectedSector}
        />

        <section
          aria-labelledby="closed-orders-table-title"
          className={`mt-5 rounded-2xl border border-border bg-card shadow-2xs ${
            expandedTable ? "fixed inset-4 z-50 mt-0 flex flex-col overflow-hidden" : ""
          }`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
                Rastreabilidade
              </p>
              <h2 id="closed-orders-table-title" className="mt-0.5 truncate text-base font-bold tracking-tight text-foreground">
                Detalhamento das OS fechadas
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {filteredRows.length} {filteredRows.length === 1 ? "registro exibido" : "registros exibidos"}
                {selectedSector ? ` · Setor: ${selectedSector}` : " (amostra de 565 no período)"}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setExpandedTable((v) => !v)}
              aria-label={expandedTable ? "Reduzir tabela" : "Ampliar tabela"}
            >
              {expandedTable ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead className="bg-table-header text-[11px] font-semibold tracking-wide text-table-header-foreground uppercase">
                <tr>
                  <th className="px-4 py-3">Veículo</th>
                  <th className="px-4 py-3">Nº OS</th>
                  <th className="px-4 py-3">Motorista</th>
                  <th className="px-4 py-3">Tipo frota</th>
                  <th className="px-4 py-3">Classificação</th>
                  <th className="px-4 py-3">Solicitação</th>
                  <th className="px-4 py-3">Setor revisional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-table-row-hover">
                    <td className="px-4 py-3 font-mono font-bold text-foreground">{row.vehicle}</td>
                    <td className="px-4 py-3 font-mono tabular-nums text-muted-foreground">{row.osNumber}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{row.driver}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          row.fleetType === "Cavalo"
                            ? "bg-status-info-bg text-status-info-fg"
                            : "bg-accent text-accent-foreground"
                        }`}
                      >
                        {row.fleetType}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          row.orderType === "Corretiva"
                            ? "bg-status-danger-bg text-status-danger-fg"
                            : "bg-status-neutral-bg text-status-neutral-fg"
                        }`}
                      >
                        {row.classification}
                      </span>
                    </td>
                    <td className="max-w-md px-4 py-3 text-muted-foreground">{row.request}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{row.sector}</td>
                  </tr>
                ))}
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted-foreground">
                      Nenhuma OS encontrada com os filtros selecionados.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}