import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CalendarClock, Maximize2, Minimize2, Receipt, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CREDIT_SALES,
  PMR_MONTHLY,
  PMR_TARGET,
  RECEIVABLE_CLIENTS,
  RECEIVABLE_GROUPS,
} from "@/data/receivables";

const PRESETS = [
  { label: "30 dias", start: "2026-11-01" },
  { label: "60 dias", start: "2026-10-02" },
  { label: "90 dias", start: "2026-09-02" },
];
const END_DATE = "2026-11-30";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});
const compact = (value: number) =>
  value >= 1_000_000
    ? `R$ ${(value / 1_000_000).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} mi`
    : `R$ ${(value / 1_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`;
const percent = (value: number) =>
  `${value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;

export function pmrTone(pmr: number) {
  if (pmr <= PMR_TARGET) return "text-status-success-fg";
  if (pmr <= PMR_TARGET + 10) return "text-detail-warm-fg";
  return "text-status-danger-fg";
}

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm font-medium text-foreground outline-hidden transition-colors hover:border-primary/35 focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/15";

export function ReceivablesDashboard() {
  const [startDate, setStartDate] = useState("2026-11-01");
  const [endDate, setEndDate] = useState(END_DATE);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [expandedTable, setExpandedTable] = useState(false);

  const totalBalance = RECEIVABLE_GROUPS.reduce((sum, g) => sum + g.balance, 0);
  const totalOverdue = RECEIVABLE_GROUPS.reduce((sum, g) => sum + g.overdue, 0);
  const totalClients = RECEIVABLE_GROUPS.reduce((sum, g) => sum + g.clients, 0);
  const maxBalance = Math.max(...RECEIVABLE_GROUPS.map((g) => g.balance));
  const currentPmr = PMR_MONTHLY.at(-1)?.pmr ?? 0;
  const previousPmr = PMR_MONTHLY.at(-2)?.pmr ?? currentPmr;
  const pmrDelta = currentPmr - previousPmr;

  const rows = useMemo(
    () =>
      RECEIVABLE_CLIENTS.filter((row) => !selectedGroup || row.group === selectedGroup).sort(
        (a, b) => b.balance - a.balance,
      ),
    [selectedGroup],
  );

  return (
    <main className="min-h-screen bg-background px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
              Contas a receber
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Prazo médio de recebimento
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Quanto tempo as vendas a prazo levam para virar caixa e onde o saldo está concentrado.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtro de período"
            className="grid grid-cols-2 items-end gap-2 sm:flex sm:flex-wrap lg:justify-end"
          >
            <div className="col-span-2 inline-flex rounded-lg border border-border bg-muted/50 p-0.5 sm:col-span-1">
              {PRESETS.map((preset) => {
                const active = startDate === preset.start && endDate === END_DATE;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setStartDate(preset.start);
                      setEndDate(END_DATE);
                    }}
                    className={`flex-1 rounded-md px-3 py-1.5 text-xs whitespace-nowrap font-semibold transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
            <label className="block min-w-0 sm:w-40">
              <span className="sr-only">Data inicial</span>
              <input
                type="date"
                aria-label="Data inicial"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={fieldClass}
              />
            </label>
            <label className="block min-w-0 sm:w-40">
              <span className="sr-only">Data final</span>
              <input
                type="date"
                aria-label="Data final"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={fieldClass}
              />
            </label>
          </div>
        </header>

        <section aria-label="Indicadores principais" className="mt-5 grid gap-3 md:grid-cols-3">
          <article className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-2xs">
            <div className="flex items-center gap-2">
              <CalendarClock className={`size-4 shrink-0 ${pmrTone(currentPmr)}`} aria-hidden="true" />
              <h2 className="truncate text-xs font-semibold text-foreground">Prazo médio de recebimento</h2>
            </div>
            <p className={`mt-3 text-3xl font-bold tracking-[-0.03em] tabular-nums ${pmrTone(currentPmr)}`}>
              {currentPmr} dias
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              <span className={pmrDelta <= 0 ? "font-semibold text-status-success-fg" : "font-semibold text-status-danger-fg"}>
                {pmrDelta > 0 ? "+" : ""}
                {pmrDelta} dias
              </span>{" "}
              em relação ao mês anterior · meta de {PMR_TARGET} dias
            </p>
          </article>

          <article className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-2xs">
            <div className="flex items-center gap-2">
              <Wallet className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <h2 className="truncate text-xs font-semibold text-foreground">Saldo em aberto</h2>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-[-0.03em] tabular-nums text-foreground">
              {compact(totalBalance)}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              <span className="font-semibold text-status-danger-fg">
                {percent((totalOverdue / totalBalance) * 100)} vencido
              </span>{" "}
              · {compact(totalOverdue)} em atraso
            </p>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-status-danger-dot"
                style={{ width: `${(totalOverdue / totalBalance) * 100}%` }}
              />
            </div>
          </article>

          <article className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-2xs">
            <div className="flex items-center gap-2">
              <Receipt className="size-4 shrink-0 text-status-info-fg" aria-hidden="true" />
              <h2 className="truncate text-xs font-semibold text-foreground">Vendas a prazo no período</h2>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-[-0.03em] tabular-nums text-foreground">
              {compact(CREDIT_SALES)}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {totalClients} clientes com títulos em {RECEIVABLE_GROUPS.length} grupos
            </p>
          </article>
        </section>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <section
            aria-labelledby="groups-title"
            className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-2xs"
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">Concentração</p>
                <h2 id="groups-title" className="mt-1 truncate text-base font-bold tracking-tight text-foreground">
                  Grupos por saldo em aberto
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Clique em um grupo para ver seus clientes na tabela.
                </p>
              </div>
              {selectedGroup ? (
                <Button type="button" variant="outline" size="sm" onClick={() => setSelectedGroup(null)}>
                  <X className="size-3.5" /> Limpar
                </Button>
              ) : null}
            </div>

            <ul className="mt-4 space-y-1">
              {RECEIVABLE_GROUPS.map((group, index) => {
                const active = selectedGroup === group.name;
                const share = (group.balance / totalBalance) * 100;
                return (
                  <li key={group.name}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedGroup(active ? null : group.name)}
                      className={`group w-full rounded-lg px-2.5 py-2 text-left transition-colors ${
                        active ? "bg-accent" : "hover:bg-muted/60"
                      } ${selectedGroup && !active ? "opacity-55" : ""}`}
                    >
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
                        <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                          <span className="mr-2 text-[11px] font-medium tabular-nums text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {group.name}
                        </p>
                        <p className="shrink-0 text-sm font-bold tabular-nums text-foreground">
                          {currency.format(group.balance)}
                        </p>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full origin-left animate-in rounded-full bg-primary duration-700 fill-mode-both slide-in-from-left-full motion-reduce:animate-none"
                          style={{ width: `${(group.balance / maxBalance) * 100}%`, animationDelay: `${index * 50}ms` }}
                        />
                      </div>
                      <p className="mt-1.5 flex flex-wrap gap-x-3 text-[11px] tabular-nums text-muted-foreground">
                        <span>{percent(share)} do saldo</span>
                        <span>
                          PMR <span className={`font-semibold ${pmrTone(group.pmr)}`}>{group.pmr} dias</span>
                        </span>
                        <span>{percent((group.overdue / group.balance) * 100)} vencido</span>
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            aria-labelledby="pmr-evolution-title"
            className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 shadow-2xs"
          >
            <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">Evolução</p>
            <h2 id="pmr-evolution-title" className="mt-1 text-base font-bold tracking-tight text-foreground">
              PMR nos últimos 12 meses
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Abaixo da linha tracejada o prazo está dentro da meta.
            </p>

            <div className="mt-3 flex items-center justify-end gap-4 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3.5 rounded-full bg-primary" />
                PMR (dias)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 border-t border-dashed border-status-danger-dot" />
                Meta de {PMR_TARGET} dias
              </span>
            </div>

            <div className="mt-2 h-72 w-full min-w-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={PMR_MONTHLY} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    domain={[25, 50]}
                    ticks={[25, 30, 35, 40, 45, 50]}
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ stroke: "var(--border)" }}
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderColor: "var(--border)",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                    formatter={(value: number) => [`${value} dias`, "PMR"]}
                  />
                  <ReferenceLine y={PMR_TARGET} stroke="var(--status-danger-dot)" strokeDasharray="4 4" />
                  <Line
                    type="linear"
                    dataKey="pmr"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    dot={{ r: 2.5, fill: "var(--primary)", strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                    animationDuration={900}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="clients-table-title"
          className={`mt-5 rounded-2xl border border-border bg-card shadow-2xs ${
            expandedTable ? "fixed inset-4 z-50 mt-0 flex flex-col overflow-hidden" : ""
          }`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">Detalhamento</p>
              <h2 id="clients-table-title" className="mt-0.5 truncate text-base font-bold tracking-tight text-foreground">
                Clientes com saldo em aberto
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {rows.length} {rows.length === 1 ? "cliente exibido" : "clientes exibidos"}
                {selectedGroup ? ` · Grupo: ${selectedGroup}` : " · maiores saldos do período"}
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

          <div className="overflow-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead className="bg-table-header text-[11px] font-semibold tracking-wide text-table-header-foreground uppercase">
                <tr>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Grupo</th>
                  <th className="px-4 py-3 text-right">Títulos</th>
                  <th className="px-4 py-3 text-right">Saldo em aberto</th>
                  <th className="px-4 py-3 text-right">Vencido</th>
                  <th className="px-4 py-3 text-right">PMR</th>
                  <th className="px-4 py-3">Vencimento mais antigo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-table-row-hover">
                    <td className="px-4 py-3 font-semibold text-foreground">{row.client}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.group}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">{row.titles}</td>
                    <td className="px-4 py-3 text-right font-bold tabular-nums text-foreground">
                      {currency.format(row.balance)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right tabular-nums ${
                        row.overdue > 0 ? "font-semibold text-status-danger-fg" : "text-muted-foreground"
                      }`}
                    >
                      {row.overdue > 0 ? currency.format(row.overdue) : "—"}
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold tabular-nums ${pmrTone(row.pmr)}`}>
                      {row.pmr} dias
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">{row.oldestDue}</td>
                  </tr>
                ))}
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted-foreground">
                      Nenhum cliente encontrado para este grupo.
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
