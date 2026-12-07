import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Gauge,
  Route as RouteIcon,
  Search,
  SlidersHorizontal,
  Truck,
  RotateCcw,
  CircleCheck,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FleetMileageChart, mileageSeries } from "@/components/FleetMileageChart";
import { demoReadings, FLEET_MONTHS, FLEET_VEHICLES } from "@/data/fleet-performance";

const nf = (value: number) => value.toLocaleString("pt-BR");
const initialFilters = { brand: "Todas", manager: "Todos", plate: "" };
const th = "px-4 py-3 text-left text-[11px] font-semibold whitespace-nowrap text-muted-foreground";
const td = "px-4 py-3 text-xs tabular-nums whitespace-nowrap";

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-[11px] font-semibold text-muted-foreground">{label}</p>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label} className="bg-card">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
      {mileageSeries.map((series) => (
        <span key={series.key} className="inline-flex items-center gap-1.5">
          <span className={`size-2 rounded-sm ${series.className}`} />
          {series.label}
        </span>
      ))}
    </div>
  );
}

export function FleetPerformanceDashboard() {
  const [filters, setFilters] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);
  const [monthIndex, setMonthIndex] = useState(10);
  const [mode, setMode] = useState<"day" | "week">("day");
  const [showReadings, setShowReadings] = useState(false);
  const [search, setSearch] = useState("");
  const [descending, setDescending] = useState(true);
  const [notice, setNotice] = useState("");
  const month = FLEET_MONTHS[monthIndex];
  const vehicles = useMemo(
    () =>
      FLEET_VEHICLES.filter(
        (row) =>
          (applied.brand === "Todas" || row.brand === applied.brand) &&
          (applied.manager === "Todos" || row.manager === applied.manager) &&
          row.plate.toLowerCase().includes(applied.plate.toLowerCase()),
      ),
    [applied],
  );
  const filtered = applied.brand !== "Todas" || applied.manager !== "Todos" || applied.plate !== "";
  const ratio = filtered
    ? vehicles.reduce((sum, row) => sum + row.total, 0) /
      FLEET_VEHICLES.reduce((sum, row) => sum + row.total, 0)
    : 1;
  const months = FLEET_MONTHS.map((row) => ({
    ...row,
    label: row.month,
    loaded: Math.round(row.loaded * ratio),
    empty: Math.round(row.empty * ratio),
    unclassified: Math.round(row.unclassified * ratio),
    total: Math.round(row.total * ratio),
  }));
  const total = months.reduce(
    (sum, row) => ({
      loaded: sum.loaded + row.loaded,
      empty: sum.empty + row.empty,
      unclassified: sum.unclassified + row.unclassified,
      total: sum.total + row.total,
    }),
    { loaded: 0, empty: 0, unclassified: 0, total: 0 },
  );
  const readings = useMemo(
    () =>
      demoReadings(monthIndex).map((row) => ({
        ...row,
        loaded: Math.round(row.loaded * ratio),
        empty: Math.round(row.empty * ratio),
        unclassified: Math.round(row.unclassified * ratio),
        total: Math.round(row.total * ratio),
      })),
    [monthIndex, ratio],
  );
  const chartReadings =
    mode === "day"
      ? readings
      : Array.from({ length: Math.ceil(readings.length / 7) }, (_, i) => {
          const group = readings.slice(i * 7, i * 7 + 7);
          return {
            label: `Semana ${i + 1}`,
            loaded: group.reduce((s, r) => s + r.loaded, 0),
            empty: group.reduce((s, r) => s + r.empty, 0),
            unclassified: group.reduce((s, r) => s + r.unclassified, 0),
            total: group.reduce((s, r) => s + r.total, 0),
            vehicles: Math.max(0, ...group.map((r) => r.vehicles)),
          };
        });
  const visibleVehicles = vehicles
    .filter((row) =>
      `${row.plate} ${row.model} ${row.manager}`.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => (descending ? b.total - a.total : a.total - b.total));
  const selected = months[monthIndex];
  const metrics = [
    {
      label: "Quilometragem observada",
      value: total.total,
      suffix: "km",
      description: "Acumulado de 2026",
      icon: Gauge,
      tone: "text-foreground",
      bar: "bg-primary",
      share: 100,
    },
    {
      label: "Carregado",
      value: total.loaded,
      suffix: "km",
      description: "Com manifesto",
      icon: Truck,
      tone: "text-status-success-fg",
      bar: "bg-status-success-dot",
      share: total.total ? (total.loaded / total.total) * 100 : 0,
    },
    {
      label: "Vazio",
      value: total.empty,
      suffix: "km",
      description: "Sem manifesto",
      icon: RouteIcon,
      tone: "text-status-info-fg",
      bar: "bg-status-info-fg",
      share: total.total ? (total.empty / total.total) * 100 : 0,
    },
    {
      label: "Sem classificação",
      value: total.unclassified,
      suffix: "km",
      description: "Leituras não classificadas",
      icon: SlidersHorizontal,
      tone: "text-detail-warm-fg",
      bar: "bg-detail-warm-fg",
      share: total.total ? (total.unclassified / total.total) * 100 : 0,
    },
    {
      label: "Veículos com leitura",
      value: filtered ? vehicles.length : 162,
      suffix: `/ ${filtered ? vehicles.length : 162}`,
      description: "Cobertura da frota",
      icon: CircleCheck,
      tone: "text-foreground",
      bar: "bg-primary",
      share: vehicles.length ? 100 : 0,
    },
  ];
  function exportData() {
    const rows = [
      ["Placa", "Modelo", "Marca", "Gestor", "KM total", "Carregado", "Vazio", "Sem classificação"],
      ...visibleVehicles.map((r) => [
        r.plate,
        r.model,
        r.brand,
        r.manager,
        r.total,
        r.loaded,
        r.empty,
        r.unclassified,
      ]),
    ];
    const content =
      "\uFEFF" +
      rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "desempenho-frota-exemplo.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Arquivo de exemplo exportado.");
  }
  return (
    <main className="min-h-screen bg-muted/40 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold text-muted-foreground">
              Frota <span className="mx-2 text-border">/</span> Indicadores operacionais
            </p>
            <h1 className="mt-1 text-2xl font-bold text-foreground">Desempenho da frota</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Quilometragem, composição da rodagem e cobertura de leituras.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Visualização demonstrativa
            </span>
            <Button variant="outline" size="sm" onClick={exportData}>
              <ArrowDownToLine />
              Exportar CSV
            </Button>
          </div>
        </header>
        <form
          aria-label="Filtros da frota"
          onSubmit={(e) => {
            e.preventDefault();
            setApplied(filters);
            setNotice("Filtros aplicados à visualização de exemplo.");
          }}
          className="mt-5 grid items-end gap-3 border-y border-border bg-card px-4 py-4 sm:grid-cols-2 lg:grid-cols-[100px_1fr_1fr_1.3fr_auto]"
        >
          <div>
            <p className="mb-1.5 text-[11px] font-semibold text-muted-foreground">Ano</p>
            <div className="flex h-9 items-center gap-2 rounded-md border border-input px-3 text-sm">
              <CalendarDays className="size-3.5 text-muted-foreground" />
              2026
            </div>
          </div>
          <FilterSelect
            label="Marca"
            value={filters.brand}
            options={["Todas", "DAF", "IVECO"]}
            onChange={(brand) => setFilters((v) => ({ ...v, brand }))}
          />
          <FilterSelect
            label="Gestor"
            value={filters.manager}
            options={["Todos", "danilo.faria", "gerson.silva", "antonio.victoria"]}
            onChange={(manager) => setFilters((v) => ({ ...v, manager }))}
          />
          <label>
            <span className="mb-1.5 block text-[11px] font-semibold text-muted-foreground">
              Placa
            </span>
            <div className="flex h-9 items-center gap-2 rounded-md border border-input bg-card px-3 focus-within:ring-1 focus-within:ring-ring">
              <Search className="size-3.5 shrink-0 text-muted-foreground" />
              <input
                value={filters.plate}
                onChange={(e) => setFilters((v) => ({ ...v, plate: e.target.value }))}
                placeholder="Buscar placa"
                className="w-full min-w-0 bg-transparent text-sm outline-none"
              />
            </div>
          </label>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Limpar filtros"
              title="Limpar filtros"
              onClick={() => {
                setFilters(initialFilters);
                setApplied(initialFilters);
                setSearch("");
                setNotice("Filtros limpos.");
              }}
            >
              <RotateCcw />
            </Button>
            <Button type="submit" size="sm" className="h-9">
              Aplicar filtros
            </Button>
          </div>
        </form>
        <div
          role="status"
          className="mt-2 flex min-h-5 flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground"
        >
          <span>Dados de exemplo · Fonte da referência: RODVRA.KMTVEI</span>
          <span>{notice || "Ano de referência: 2026"}</span>
        </div>
        <section
          aria-label="Indicadores da frota"
          className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5"
        >
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="min-w-0 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-medium text-muted-foreground">{metric.label}</h2>
                <metric.icon className={`size-4 shrink-0 ${metric.tone}`} />
              </div>
              <p
                className={`mt-4 flex flex-wrap items-baseline gap-1.5 text-[26px] font-bold tabular-nums ${metric.tone}`}
              >
                {nf(metric.value)}
                <span className="text-xs font-medium text-muted-foreground">{metric.suffix}</span>
              </p>
              <div className="mt-2 flex justify-between gap-2 text-[10px] text-muted-foreground">
                <span>{metric.description}</span>
                <span className="font-semibold tabular-nums">
                  {metric.share.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%
                </span>
              </div>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${metric.bar}`}
                  style={{ width: `${metric.share}%` }}
                />
              </div>
            </article>
          ))}
        </section>
        <section
          aria-labelledby="monthly-title"
          className="mt-6 border-y border-border bg-card py-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 px-5">
            <div>
              <div className="flex items-center gap-2">
                <h2 id="monthly-title" className="text-sm font-bold">
                  Quilômetros por mês
                </h2>
                <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                  2026
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {nf(total.total)} km no ano · {months.filter((m) => m.total > 0).length} meses com
                leitura
              </p>
            </div>
            <Legend />
          </div>
          <div className="mt-4 overflow-x-auto px-2">
            <FleetMileageChart
              data={months}
              {...(month ? { selected: month.month } : {})}
              onSelect={(label) => {
                const index = FLEET_MONTHS.findIndex((m) => m.month === label);
                if (index >= 0) setMonthIndex(index);
              }}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 pt-4">
            <p className="text-[11px] text-muted-foreground">
              Meses sem leitura não entram na quilometragem observada.
            </p>
            <div role="group" aria-label="Mês da rodagem" className="flex gap-1">
              {FLEET_MONTHS.map(
                (m, i) =>
                  m.total > 0 && (
                    <Button
                      key={m.month}
                      size="sm"
                      variant={monthIndex === i ? "default" : "ghost"}
                      aria-pressed={monthIndex === i}
                      onClick={() => setMonthIndex(i)}
                    >
                      {m.month}
                    </Button>
                  ),
              )}
            </div>
          </div>
        </section>
        <section
          aria-labelledby="readings-title"
          className="mt-6 border-y border-border bg-card py-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-5">
            <div>
              <h2 id="readings-title" className="text-sm font-bold">
                Rodagem em {month?.name} de 2026
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                <strong className="font-semibold text-foreground">
                  {nf(selected?.total ?? 0)} km
                </strong>
                <span className="mx-2">·</span>
                {filtered ? vehicles.length : 162} veículos com leitura
              </p>
            </div>
            <div
              role="group"
              aria-label="Agrupamento da rodagem"
              className="inline-flex rounded-md bg-muted p-1"
            >
              <Button
                size="sm"
                variant={mode === "day" ? "default" : "ghost"}
                aria-pressed={mode === "day"}
                onClick={() => setMode("day")}
              >
                Por dia
              </Button>
              <Button
                size="sm"
                variant={mode === "week" ? "default" : "ghost"}
                aria-pressed={mode === "week"}
                onClick={() => setMode("week")}
              >
                Por semana
              </Button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-5">
            <Legend />
            <span className="inline-flex items-center gap-1.5 text-[11px] text-detail-warm-fg">
              <AlertTriangle className="size-3.5" />
              Leituras diárias simuladas
            </span>
          </div>
          {readings.length ? (
            <div className="mt-3 overflow-x-auto px-2">
              <FleetMileageChart data={chartReadings} compact={mode === "day"} />
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-muted-foreground">
              Sem leituras neste mês.
            </p>
          )}
          <div className="mt-4 border-t border-border px-5 pt-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between px-0"
              aria-expanded={showReadings}
              onClick={() => setShowReadings((v) => !v)}
            >
              Valores por {mode === "day" ? "dia" : "semana"} · {chartReadings.length} registros
              {showReadings ? <ChevronUp /> : <ChevronDown />}
            </Button>
          </div>
          {showReadings && (
            <div className="mx-5 mt-2 max-h-80 overflow-auto">
              <table className="w-full min-w-[650px] border-collapse">
                <thead className="sticky top-0 bg-muted">
                  <tr>
                    {[
                      "Período",
                      "KM total",
                      "Carregado",
                      "Vazio",
                      "Sem classificação",
                      "Veículos com leitura",
                    ].map((h) => (
                      <th key={h} className={th}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {chartReadings.map((r) => (
                    <tr key={r.label} className="hover:bg-muted/50">
                      <td className={td}>
                        {mode === "day"
                          ? `${r.label}/${String(monthIndex + 1).padStart(2, "0")}/2026`
                          : r.label}
                      </td>
                      <td className={`${td} font-semibold`}>{nf(r.total)}</td>
                      <td className={td}>{nf(r.loaded)}</td>
                      <td className={td}>{nf(r.empty)}</td>
                      <td className={td}>{nf(r.unclassified)}</td>
                      <td className={td}>{filtered ? vehicles.length : r.vehicles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section aria-labelledby="vehicles-title" className="mt-6 border-y border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5">
            <div>
              <h2 id="vehicles-title" className="text-sm font-bold">
                Rodagem por veículo
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Amostra de novembro de 2026 · {visibleVehicles.length} veículos exibidos
              </p>
            </div>
            <label className="flex h-9 w-full items-center gap-2 rounded-md border border-input px-3 sm:w-64">
              <Search className="size-4 text-muted-foreground" />
              <input
                aria-label="Buscar veículo"
                placeholder="Placa, modelo ou gestor"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="min-w-0 flex-1 bg-transparent text-xs outline-none"
              />
            </label>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse">
              <thead className="bg-muted/70">
                <tr>
                  <th className={th}>Placa / modelo</th>
                  <th className={th}>Marca / gestor</th>
                  <th className={th}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 text-[11px]"
                      onClick={() => setDescending((v) => !v)}
                      aria-label="Ordenar por quilometragem"
                    >
                      KM total
                      <ArrowUpRight className={descending ? "rotate-90" : ""} />
                    </Button>
                  </th>
                  <th className={th}>Composição da rodagem</th>
                  <th className={th}>Carregado</th>
                  <th className={th}>Vazio</th>
                  <th className={th}>Sem classificação</th>
                  <th className={th}>Qualidade das leituras</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visibleVehicles.map((r) => (
                  <tr key={r.plate} className="transition-colors hover:bg-muted/40">
                    <td className={td}>
                      <p className="font-mono font-semibold">{r.plate}</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{r.model}</p>
                    </td>
                    <td className={td}>
                      <p>{r.brand}</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{r.manager}</p>
                    </td>
                    <td className={`${td} font-semibold`}>
                      {nf(r.total)}
                      <span className="ml-1 text-[10px] font-normal text-muted-foreground">km</span>
                    </td>
                    <td className={td}>
                      <div
                        className="flex h-1.5 w-32 overflow-hidden rounded-full bg-muted"
                        aria-label={`Carregado: ${nf(r.loaded)} km, vazio: ${nf(r.empty)} km, sem classificação: ${nf(r.unclassified)} km`}
                      >
                        {mileageSeries.map((s) => (
                          <span
                            key={s.key}
                            className={s.className}
                            style={{ width: `${(r[s.key] / r.total) * 100}%` }}
                          />
                        ))}
                      </div>
                    </td>
                    <td className={`${td} text-status-success-fg`}>{nf(r.loaded)}</td>
                    <td className={`${td} text-status-info-fg`}>{nf(r.empty)}</td>
                    <td className={td}>{nf(r.unclassified)}</td>
                    <td className={td}>
                      {r.gaps ? (
                        <span className="inline-flex items-center gap-1.5 text-detail-warm-fg">
                          <AlertTriangle className="size-3.5" />
                          {r.gaps} {r.gaps === 1 ? "lacuna" : "lacunas"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-status-success-fg">
                          <CircleCheck className="size-3.5" />
                          Completa
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                {!visibleVehicles.length && (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-sm text-muted-foreground">
                      Nenhum veículo encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 text-[11px] text-muted-foreground">
            <span>
              {visibleVehicles.length} de {FLEET_VEHICLES.length} registros da amostra
            </span>
            <Legend />
          </div>
        </section>
        <footer className="pt-4 text-[10px] text-muted-foreground">
          Visualização de exemplo · Não conectada às leituras reais da frota.
        </footer>
      </div>
    </main>
  );
}
