import { useState } from "react";
import { Calendar, Check, ChevronDown, ChevronUp, RotateCcw, Search } from "lucide-react";
import { TOP_PLATES } from "@/data/movement-dashboard";

const PRODUCT_GROUPS = [
  "ADMINISTRATIVO / FINANCEIRO",
  "ALIMENTACAO",
  "BORRACHARIA",
  "COMBUSTIVEIS",
  "COMBUSTIVEL",
  "COMBUSTIVEL EXTERNO",
  "ELETRICA",
  "EPI",
  "FERRAMENTAS",
  "FILTROS",
  "GARANTIA",
  "INFORMATICA",
  "LANTERNAGEM",
  "MANUTENCAO",
  "MANUTENCAO EM GERAL",
  "MATERIAL DE CONSTRUCAO",
  "MATERIAL DE EPI",
  "MATERIAL DE PINTURA",
  "MECANICA",
  "MONITORAMENTO",
  "MOTOR",
  "PECAS E ACESSORIOS P/ VEICULO FROTA",
  "PECAS VARIADAS",
  "PNEU",
  "SERVIÇOS TERCEIRIZADOS",
] as const;

const INITIAL_FILTERS = {
  startDate: "2026-11-01",
  endDate: "2026-11-27",
  branch: "Todos",
  plate: "Todos",
  movement: "Todos",
  query: "",
  groups: [] as string[],
};

function formatIsoToBR(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${day}/${month}/${year}`;
}

const fieldClass =
  "h-9 w-full rounded-lg border border-input bg-background/60 px-3 text-xs font-medium text-foreground outline-hidden transition-colors placeholder:text-muted-foreground hover:border-primary/40 focus:border-primary focus:bg-card focus:ring-3 focus:ring-primary/10";

export function PeriodFiltersCard() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [groupsOpen, setGroupsOpen] = useState(true);
  const [appliedAt, setAppliedAt] = useState<string | null>(null);

  const activeCount =
    (filters.branch !== "Todos" ? 1 : 0) +
    (filters.plate !== "Todos" ? 1 : 0) +
    (filters.movement !== "Todos" ? 1 : 0) +
    (filters.query.trim() ? 1 : 0) +
    filters.groups.length;

  const toggleGroup = (group: string) => {
    setFilters((current) => ({
      ...current,
      groups: current.groups.includes(group)
        ? current.groups.filter((item) => item !== group)
        : [...current.groups, group],
    }));
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setAppliedAt(null);
  };

  const handleApply = (event: React.FormEvent) => {
    event.preventDefault();
    setAppliedAt(`${formatIsoToBR(filters.startDate)} a ${formatIsoToBR(filters.endDate)}`);
  };

  return (
    <section
      aria-labelledby="period-filters-title"
      className="mb-3 min-w-0 rounded-2xl border border-border bg-card shadow-2xs"
    >
      <form onSubmit={handleApply}>
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <h3
              id="period-filters-title"
              className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase"
            >
              Filtros do período
            </h3>
            {activeCount > 0 ? (
              <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                {activeCount} {activeCount === 1 ? "ativo" : "ativos"}
              </span>
            ) : null}
          </div>
          <p className="text-[11px] font-medium tabular-nums text-muted-foreground">
            {formatIsoToBR(filters.startDate)} a {formatIsoToBR(filters.endDate)}
          </p>
        </div>

        <div className="grid gap-3 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 xl:grid-cols-6">
          <label className="block min-w-0">
            <span className="mb-1.5 block text-[11px] font-medium text-muted-foreground">Data inicial</span>
            <input
              type="date"
              value={filters.startDate}
              onChange={(event) => setFilters((c) => ({ ...c, startDate: event.target.value }))}
              className={`${fieldClass} tabular-nums`}
            />
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block text-[11px] font-medium text-muted-foreground">Data final</span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(event) => setFilters((c) => ({ ...c, endDate: event.target.value }))}
              className={`${fieldClass} tabular-nums`}
            />
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block text-[11px] font-medium text-muted-foreground">Filial</span>
            <select
              value={filters.branch}
              onChange={(event) => setFilters((c) => ({ ...c, branch: event.target.value }))}
              className={fieldClass}
            >
              <option value="Todos">Todos</option>
              <option value="Filial 1">Filial 1</option>
              <option value="Filial 2">Filial 2</option>
              <option value="Filial 3">Filial 3</option>
            </select>
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block text-[11px] font-medium text-muted-foreground">Placa</span>
            <select
              value={filters.plate}
              onChange={(event) => setFilters((c) => ({ ...c, plate: event.target.value }))}
              className={fieldClass}
            >
              <option value="Todos">Todos</option>
              {TOP_PLATES.map((plate) => (
                <option key={plate.name} value={plate.name}>
                  {plate.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block text-[11px] font-medium text-muted-foreground">Movimento</span>
            <select
              value={filters.movement}
              onChange={(event) => setFilters((c) => ({ ...c, movement: event.target.value }))}
              className={fieldClass}
            >
              <option value="Todos">Todos</option>
              <option value="Entrada">Entrada</option>
              <option value="Saída">Saída</option>
              <option value="Aplicação direta">Aplicação direta</option>
            </select>
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block text-[11px] font-medium text-muted-foreground">Busca rápida</span>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={filters.query}
                onChange={(event) => setFilters((c) => ({ ...c, query: event.target.value }))}
                placeholder="RQ, placa, produto..."
                className={`${fieldClass} pl-8`}
              />
            </div>
          </label>
        </div>

        <div className="mx-5 mt-4 border-t border-border/70 pt-3 sm:mx-6">
          <button
            type="button"
            onClick={() => setGroupsOpen((open) => !open)}
            aria-expanded={groupsOpen}
            className="inline-flex items-center gap-1.5 rounded-md py-1 text-xs font-semibold text-foreground transition-colors hover:text-primary"
          >
            {groupsOpen ? <ChevronUp className="size-3.5 text-primary" /> : <ChevronDown className="size-3.5 text-muted-foreground" />}
            Grupos de produto
            {filters.groups.length > 0 ? (
              <span className="ml-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                {filters.groups.length}
              </span>
            ) : null}
          </button>

          {groupsOpen ? (
            <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Grupos de produto">
              {PRODUCT_GROUPS.map((group) => {
                const selected = filters.groups.includes(group);
                return (
                  <button
                    key={group}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleGroup(group)}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-all ${
                      selected
                        ? "border-primary/45 bg-accent text-accent-foreground shadow-2xs"
                        : "border-border bg-background/50 text-muted-foreground hover:border-primary/30 hover:bg-card hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`flex size-3.5 items-center justify-center rounded-sm border transition-colors ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-input bg-card"
                      }`}
                    >
                      {selected ? <Check className="size-2.5 stroke-[3]" /> : null}
                    </span>
                    <span>{group}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-muted/30 px-5 py-3 rounded-b-2xl sm:px-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="size-3.5 text-primary" />
            <span className="tabular-nums">
              {formatIsoToBR(filters.startDate)} a {formatIsoToBR(filters.endDate)}
            </span>
            {appliedAt ? (
              <span className="text-[11px] font-medium text-primary">· Período carregado</span>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-input bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <RotateCcw className="size-3.5" />
              Limpar filtros
            </button>
            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-2xs transition-colors hover:bg-primary/90"
            >
              Carregar período
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}