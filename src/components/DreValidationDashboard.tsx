import { useMemo, useState } from "react";
import { ArrowRight, Check, CircleCheck, CircleSlash, Clock, Layers, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  applyDecision,
  DRE_CLASSIFICATIONS,
  DRE_GROUPS,
  DRE_GROUPS_TOTAL,
  type DreClassification,
  type DreStatus,
} from "@/data/dre-validation";

const TABS = ["Classificações", "Grupos", "Importar CSV", "Lançamentos"] as const;

const COLUMNS: { status: DreStatus; title: string; dot: string; tone: string; empty: string }[] = [
  {
    status: "pending",
    title: "A validar",
    dot: "bg-detail-warm-fg",
    tone: "text-detail-warm-fg",
    empty: "Tudo validado por aqui.",
  },
  {
    status: "include",
    title: "Considerar no DRE",
    dot: "bg-status-success-dot",
    tone: "text-status-success-fg",
    empty: "Nenhuma classificação considerada.",
  },
  {
    status: "exclude",
    title: "Não considerar",
    dot: "bg-status-danger-dot",
    tone: "text-status-danger-fg",
    empty: "Nenhuma classificação desconsiderada.",
  },
];

const fieldClass =
  "h-9 rounded-md border border-input bg-background px-3 text-sm font-medium text-foreground outline-hidden transition-colors hover:border-primary/35 focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/15";

export function DreValidationDashboard() {
  const [items, setItems] = useState<DreClassification[]>(DRE_CLASSIFICATIONS);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Classificações");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [decision, setDecision] = useState<"include" | "exclude">("include");
  const [group, setGroup] = useState("");

  const counts = useMemo(() => {
    const result = { pending: 0, include: 0, exclude: 0 };
    for (const item of items) result[item.status] += 1;
    return result;
  }, [items]);
  const total = items.length;
  const validated = total - counts.pending;
  const progress = total > 0 ? Math.round((validated / total) * 100) : 0;

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) =>
      `${item.name} ${item.code} ${item.group ?? "sem grupo"}`.toLowerCase().includes(term),
    );
  }, [items, query]);

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const selectPending = () =>
    setSelected(new Set(visible.filter((item) => item.status === "pending").map((item) => item.id)));

  const apply = () => {
    setItems((current) => applyDecision(current, selected, decision, group || null));
    setSelected(new Set());
  };

  const kpis = [
    { label: "A validar", value: counts.pending, icon: Clock, tone: "text-detail-warm-fg", note: "aguardando decisão" },
    { label: "Considerar no DRE", value: counts.include, icon: CircleCheck, tone: "text-status-success-fg", note: "entram no resultado" },
    { label: "Não considerar", value: counts.exclude, icon: CircleSlash, tone: "text-status-danger-fg", note: "ficam fora do resultado" },
    { label: "Grupos do DRE", value: DRE_GROUPS_TOTAL, icon: Layers, tone: "text-status-info-fg", note: "disponíveis para vincular" },
  ];

  return (
    <main className="min-h-screen bg-background px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="grid grid-cols-[minmax(0,1fr)] gap-4 border-b border-border pb-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
              Financeiro · Preparação do DRE
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Validação do DRE
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Decida quais classificações entram no resultado e a qual grupo cada uma pertence.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" className="justify-self-start sm:justify-self-end">
            Abrir DRE gerencial <ArrowRight className="size-3.5" />
          </Button>
        </header>

        <section aria-label="Resumo da validação" className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <article key={kpi.label} className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-2xs">
              <div className="flex items-center gap-2">
                <kpi.icon className={`size-4 shrink-0 ${kpi.tone}`} aria-hidden="true" />
                <h2 className="truncate text-xs font-semibold text-foreground">{kpi.label}</h2>
              </div>
              <p className={`mt-3 text-3xl font-bold tracking-[-0.03em] tabular-nums ${kpi.tone}`}>{kpi.value}</p>
              <p className="mt-1 truncate text-[11px] text-muted-foreground">{kpi.note}</p>
            </article>
          ))}
        </section>

        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-2xs">
          <p className="shrink-0 text-xs font-semibold text-foreground">
            <span className="tabular-nums text-status-success-fg">{progress}%</span> validado
          </p>
          <div
            role="progressbar"
            aria-label="Progresso da validação"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-status-success-dot transition-[width] duration-500 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
            {validated} de {total}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Seções da validação"
          className="mt-5 inline-flex max-w-full overflow-x-auto rounded-lg border border-border bg-muted/50 p-0.5"
        >
          {TABS.map((name) => {
            const active = tab === name;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(name)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active ? "bg-primary text-primary-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {tab !== "Classificações" ? (
          <section className="mt-4 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm font-semibold text-foreground">{tab}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Esta aba ainda não faz parte desta visualização.
            </p>
          </section>
        ) : (
          <section
            aria-labelledby="rules-title"
            className="mt-4 rounded-2xl border border-border bg-card shadow-2xs"
          >
            <div className="grid grid-cols-[minmax(0,1fr)] gap-3 border-b border-border px-5 py-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">Classificações</p>
                <h2 id="rules-title" className="mt-0.5 truncate text-base font-bold tracking-tight text-foreground">
                  Regras por classificação analítica
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Marque as classificações e aplique a decisão de uma vez.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="relative block min-w-0 flex-1 sm:w-64 sm:flex-none">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    aria-label="Buscar classificação"
                    placeholder="Buscar por nome, código ou grupo"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className={`${fieldClass} w-full pl-9`}
                  />
                </label>
                <Button type="button" variant="outline" size="sm" onClick={selectPending} disabled={counts.pending === 0}>
                  <Check className="size-3.5" /> Selecionar pendentes
                </Button>
              </div>
            </div>

            <div className="grid gap-3 p-4 lg:grid-cols-3">
              {COLUMNS.map((column) => {
                const rows = visible.filter((item) => item.status === column.status);
                return (
                  <div
                    key={column.status}
                    role="group"
                    aria-label={column.title}
                    className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background"
                  >
                    <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
                      <span className={`size-2 shrink-0 rounded-full ${column.dot}`} aria-hidden="true" />
                      <h3 className="min-w-0 flex-1 truncate text-sm font-bold text-foreground">{column.title}</h3>
                      <span className={`text-sm font-bold tabular-nums ${column.tone}`}>{rows.length}</span>
                    </div>
                    <ul className="max-h-[26rem] min-h-40 flex-1 divide-y divide-border overflow-y-auto">
                      {rows.map((item) => {
                        const checked = selected.has(item.id);
                        return (
                          <li key={item.id} className="animate-in duration-300 fade-in motion-reduce:animate-none">
                            <label
                              className={`flex cursor-pointer items-start gap-3 px-3.5 py-2.5 transition-colors ${
                                checked ? "bg-accent" : "hover:bg-muted/60"
                              }`}
                            >
                              <Checkbox
                                checked={checked}
                                onCheckedChange={() => toggle(item.id)}
                                className="mt-0.5"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-semibold text-foreground">
                                  {item.name}
                                </span>
                                <span className="mt-0.5 block truncate text-[11px] tabular-nums text-muted-foreground">
                                  {item.code} ·{" "}
                                  {item.group ? (
                                    item.group
                                  ) : (
                                    <span className="font-semibold text-detail-warm-fg">Sem grupo</span>
                                  )}
                                </span>
                              </span>
                            </label>
                          </li>
                        );
                      })}
                      {rows.length === 0 ? (
                        <li className="px-3.5 py-8 text-center text-xs text-muted-foreground">
                          {query.trim() ? "Nada encontrado para esta busca." : column.empty}
                        </li>
                      ) : null}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Aplicar decisão"
              className="sticky bottom-0 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-b-2xl border-t border-border bg-card px-5 py-3"
            >
              <p className="text-sm font-semibold text-foreground" aria-live="polite">
                <span className="tabular-nums text-primary">{selected.size}</span>{" "}
                {selected.size === 1 ? "selecionada" : "selecionadas"}
              </p>
              {selected.size > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelected(new Set())}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-3.5" /> Limpar seleção
                </button>
              ) : null}

              <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
                <div
                  role="group"
                  aria-label="Decisão"
                  className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5"
                >
                  {(
                    [
                      ["include", "Considerar no DRE"],
                      ["exclude", "Não considerar"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={decision === value}
                      onClick={() => setDecision(value)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        decision === value
                          ? "bg-card text-foreground shadow-2xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <select
                  aria-label="Grupo do DRE"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                  className={fieldClass}
                >
                  <option value="">Sem grupo</option>
                  {DRE_GROUPS.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <Button type="button" size="sm" onClick={apply} disabled={selected.size === 0}>
                  Aplicar decisão
                </Button>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
