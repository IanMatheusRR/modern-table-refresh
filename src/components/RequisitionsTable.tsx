import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Search, X } from "lucide-react";
import {
  REQUISITION_ROWS,
  formatBRL,
  matchesSearch,
  type RequisitionRow,
} from "@/data/requisitions";

const PAGE_SIZE = 6;

function RqStatusBadge({ status }: { status: RequisitionRow["rqStatus"] }) {
  if (status === "NÃO INFORMADO") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-status-neutral-bg px-2.5 py-0.5 text-[11px] font-medium text-status-neutral-fg whitespace-nowrap">
        <span className="size-1.5 rounded-full bg-muted-foreground/60" />
        Não informado
      </span>
    );
  }
  const label = status === "BAIXADO" ? "Baixado" : "Aprovado";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-status-success-bg px-2.5 py-0.5 text-[11px] font-medium text-status-success-fg whitespace-nowrap">
      <span className="size-1.5 rounded-full bg-status-success-dot" />
      {label}
    </span>
  );
}

function QuantityCheckCell({ row }: { row: RequisitionRow }) {
  const purchased = row.poQty ?? 0;
  const pct = row.requestedQty > 0 ? Math.min(100, Math.round((purchased / row.requestedQty) * 100)) : 0;

  if (row.checkStatus === "complete") {
    return (
      <div className="flex min-w-[155px] flex-col gap-1.5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-status-success-bg px-2.5 py-0.5 text-[11px] font-medium text-status-success-fg whitespace-nowrap">
          <span className="size-1.5 rounded-full bg-status-success-dot" />
          Quantidade completa
        </span>
        <div className="flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-status-success-dot" style={{ width: "100%" }} />
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {purchased} de {row.requestedQty}
          </span>
        </div>
      </div>
    );
  }

  if (row.checkStatus === "partial") {
    const missing = Math.max(0, row.requestedQty - purchased);
    return (
      <div className="flex min-w-[155px] flex-col gap-1.5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-status-danger-bg px-2.5 py-0.5 text-[11px] font-medium text-status-danger-fg whitespace-nowrap">
          <span className="size-1.5 rounded-full bg-status-danger-dot" />
          Faltam {missing}
        </span>
        <div className="flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-status-danger-dot" style={{ width: `${pct}%` }} />
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {purchased} de {row.requestedQty}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-w-[155px] flex-col gap-1">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-status-neutral-bg px-2.5 py-0.5 text-[11px] font-medium text-status-neutral-fg whitespace-nowrap">
        <span className="size-1.5 rounded-full bg-muted-foreground/50" />
        Aguardando pedido
      </span>
      <span className="text-[11px] text-muted-foreground">Nenhuma quantidade comprada</span>
    </div>
  );
}

export function RequisitionsTable() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(
    () => REQUISITION_ROWS.filter((row) => matchesSearch(row, query)),
    [query],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const visibleOrderValue = useMemo(
    () =>
      filtered.reduce(
        (sum, row) => sum + (row.poUnitPrice !== null && row.poQty !== null ? row.poUnitPrice * row.poQty : 0),
        0,
      ),
    [filtered],
  );

  const rangeStart = filtered.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, filtered.length);

  return (
    <div
      className={
        expanded
          ? "fixed inset-0 z-50 flex flex-col bg-background p-4 sm:p-6"
          : "mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-4 py-6 sm:px-6 lg:px-8"
      }
    >
      <header className="mb-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
            Rastreabilidade
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[26px]">
            Requisições e pedidos de compra
          </h1>
          <p className="text-sm text-muted-foreground">
            Cada linha liga o item requisitado ao pedido e à nota fiscal correspondente.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-4">
          <div className="w-full sm:w-80">
            <label htmlFor="table-search" className="sr-only">
              Buscar nesta tabela
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="table-search"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="RQ, PC, placa, produto, fornecedor..."
                className="h-10 w-full rounded-lg border border-input bg-card pr-8 pl-9 text-sm text-foreground shadow-2xs outline-hidden transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-primary/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                  aria-label="Limpar busca"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Use vírgulas para pesquisar termos alternativos.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-2 shadow-2xs sm:justify-start">
            <div className="text-right">
              <div className="font-mono text-base font-semibold tabular-nums text-foreground">
                {filtered.length}
              </div>
              <div className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                Itens visíveis
              </div>
            </div>
            <div className="h-7 w-px bg-border" />
            <div className="text-right">
              <div className="font-mono text-base font-semibold tabular-nums text-primary">
                {formatBRL(visibleOrderValue)}
              </div>
              <div className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                Valor dos pedidos
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3.5 text-sm font-medium text-foreground shadow-2xs transition hover:bg-muted"
          >
            {expanded ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            <span>{expanded ? "Reduzir tabela" : "Ampliar tabela"}</span>
          </button>
        </div>
      </header>

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="flex-1 overflow-auto">
          <table className="w-full min-w-[1460px] border-collapse text-left text-sm">
            <thead className="sticky top-0 z-20 bg-table-header">
              <tr className="border-b border-border text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                <th className="sticky left-0 z-30 border-r border-border/70 bg-table-header px-4 py-3.5">
                  Requisição
                </th>
                <th className="px-4 py-3.5">Criação</th>
                <th className="px-4 py-3.5">Setor / Filial</th>
                <th className="px-4 py-3.5">Destino</th>
                <th className="px-4 py-3.5">Produto requisitado</th>
                <th className="px-4 py-3.5 text-right">Qtd. req.</th>
                <th className="px-4 py-3.5">Situação RQ</th>
                <th className="px-4 py-3.5">Pedido</th>
                <th className="px-4 py-3.5">Produto do pedido</th>
                <th className="px-4 py-3.5 text-right">Qtd. PC</th>
                <th className="px-4 py-3.5">Conferência da quantidade</th>
                <th className="px-4 py-3.5">Fornecedor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={12} className="px-6 py-16 text-center text-sm text-muted-foreground">
                    Nenhum registro encontrado para{" "}
                    <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>.
                  </td>
                </tr>
              ) : (
                pageRows.map((row) => (
                  <tr
                    key={row.id}
                    className="group transition-colors hover:bg-table-row-hover"
                  >
                    <td className="sticky left-0 z-10 border-r border-border/60 bg-card px-4 py-3.5 align-top transition-colors group-hover:bg-table-row-hover">
                      <div className="font-mono text-[13px] font-semibold text-foreground whitespace-nowrap">
                        {row.rqCode}
                      </div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground">
                        {row.requester}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <div className="font-mono text-[13px] text-foreground tabular-nums">
                        {row.createdAt}
                      </div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                        Atual.: {row.updatedAt}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <div className="text-[13px] font-medium text-foreground">{row.sector}</div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground">{row.branch}</div>
                    </td>

                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <span
                        className={
                          row.destinationType === "APLICAÇÃO DIRETA"
                            ? "inline-flex rounded-md bg-status-info-bg px-2 py-0.5 text-[11px] font-medium text-status-info-fg"
                            : "inline-flex rounded-md bg-status-neutral-bg px-2 py-0.5 text-[11px] font-medium text-status-neutral-fg"
                        }
                      >
                        {row.destinationType}
                      </span>
                      <div className="mt-1 font-mono text-[11px] text-muted-foreground">
                        {row.destinationRef}
                      </div>
                    </td>

                    <td className="max-w-[270px] px-4 py-3.5 align-top">
                      <div className="text-[13px] leading-snug text-foreground">
                        <span className="mr-1.5 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                          {row.requestedProductCode}
                        </span>
                        <span className="font-medium">{row.requestedProductName}</span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] tabular-nums text-muted-foreground">
                        {formatBRL(row.requestedUnitPrice)}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                      <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                        {row.requestedQty}
                      </span>
                      <span className="ml-1 text-[11px] font-medium text-muted-foreground">
                        {row.requestedUnit}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <RqStatusBadge status={row.rqStatus} />
                    </td>

                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      {row.poCode ? (
                        <>
                          <div className="font-mono text-[13px] font-semibold text-primary">
                            {row.poCode}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                            {row.poDate}
                          </div>
                        </>
                      ) : (
                        <span className="inline-flex rounded-full bg-status-neutral-bg px-2.5 py-0.5 text-[11px] font-medium text-status-neutral-fg">
                          Não gerado
                        </span>
                      )}
                    </td>

                    <td className="max-w-[270px] px-4 py-3.5 align-top">
                      {row.poProductCode && row.poProductName ? (
                        <>
                          <div className="text-[13px] leading-snug text-foreground">
                            <span className="mr-1.5 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                              {row.poProductCode}
                            </span>
                            <span className="font-medium">{row.poProductName}</span>
                          </div>
                          <div className="mt-1 font-mono text-[11px] tabular-nums text-muted-foreground">
                            {formatBRL(row.poUnitPrice ?? 0)}
                          </div>
                        </>
                      ) : (
                        <span className="text-muted-foreground/60">—</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                      {row.poQty !== null && row.poUnit ? (
                        <>
                          <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                            {row.poQty}
                          </span>
                          <span className="ml-1 text-[11px] font-medium text-muted-foreground">
                            {row.poUnit}
                          </span>
                        </>
                      ) : (
                        <span className="text-muted-foreground/60">—</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <QuantityCheckCell row={row} />
                    </td>

                    <td className="max-w-[210px] px-4 py-3.5 align-top">
                      {row.supplier ? (
                        <span className="text-[13px] leading-snug text-foreground">
                          {row.supplier}
                        </span>
                      ) : (
                        <span className="text-muted-foreground/60">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <footer className="flex flex-col gap-3 border-t border-border bg-table-header/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-foreground tabular-nums">
              {rangeStart}–{rangeEnd} de {filtered.length} registros
            </p>
            <p className="text-[11px] text-muted-foreground">
              Totais e exportação incluem todos os registros filtrados.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-45"
            >
              <ChevronLeft className="size-3.5" />
              Anterior
            </button>
            <span className="px-2 text-xs font-medium tabular-nums text-muted-foreground">
              Página {safePage} de {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-45"
            >
              Próxima
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}