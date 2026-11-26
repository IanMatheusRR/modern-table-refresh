import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Maximize2, Minimize2, Search, X } from "lucide-react";
import {
  REQUISITION_ROWS,
  formatBRL,
  matchesSearch,
  type RequisitionRow,
} from "@/data/requisitions";

const PAGE_SIZE = 10;

function formatRqStatus(status: RequisitionRow["rqStatus"]) {
  if (status === "NÃO INFORMADO") return "Não informado";
  return status === "BAIXADO" ? "Baixado" : "Aprovado";
}

function formatCheckLabel(row: RequisitionRow) {
  const purchased = row.poQty ?? 0;
  if (row.checkStatus === "complete") {
    return `Completa (${purchased}/${row.requestedQty})`;
  }
  if (row.checkStatus === "partial") {
    const missing = Math.max(0, row.requestedQty - purchased);
    return `Faltam ${missing} (${purchased}/${row.requestedQty})`;
  }
  return "Aguardando pedido";
}

function getOrderTotal(row: RequisitionRow) {
  if (row.poUnitPrice === null || row.poQty === null) return null;
  return row.poUnitPrice * row.poQty;
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border/70 py-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm font-normal text-foreground">{value}</div>
    </div>
  );
}

function RequisitionDetailDrawer({
  row,
  onClose,
}: {
  row: RequisitionRow;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const orderTotal = getOrderTotal(row);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-foreground/25 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Detalhes de ${row.rqCode}`}
        className="relative z-10 flex h-full w-full max-w-[540px] flex-col bg-card shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-primary uppercase">
              Rastreabilidade
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
              {row.rqCode} · {row.requestedProductName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-primary/80 text-foreground transition hover:bg-accent"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            <DetailField label="Requisição" value={row.rqCode} />
            <DetailField label="Solicitante" value={row.requester} />
            <DetailField label="Data de criação" value={row.createdAt} />
            <DetailField label="Última atualização" value={row.updatedAt} />
            <DetailField label="Setor" value={row.sector} />
            <DetailField label="Filial" value={row.branch} />
            <DetailField label="Destino" value={row.destinationType} />
            <DetailField label="Placa / Referência" value={row.destinationRef} />
            <DetailField
              label="Produto requisitado"
              value={`${row.requestedProductCode} · ${row.requestedProductName}`}
            />
            <DetailField
              label="Quantidade requisitada"
              value={`${row.requestedQty} ${row.requestedUnit}`}
            />
            <DetailField label="Valor unit. requisitado" value={formatBRL(row.requestedUnitPrice)} />
            <DetailField label="Situação RQ" value={formatRqStatus(row.rqStatus)} />
            <DetailField label="Pedido de compra" value={row.poCode ?? "Não gerado"} />
            <DetailField label="Data do pedido" value={row.poDate ?? "—"} />
            <DetailField
              label="Produto do pedido"
              value={
                row.poProductCode && row.poProductName
                  ? `${row.poProductCode} · ${row.poProductName}`
                  : "—"
              }
            />
            <DetailField
              label="Quantidade comprada"
              value={row.poQty !== null && row.poUnit ? `${row.poQty} ${row.poUnit}` : "—"}
            />
            <DetailField label="Conferência da quantidade" value={formatCheckLabel(row)} />
            <DetailField
              label="Valor total do pedido"
              value={orderTotal !== null ? formatBRL(orderTotal) : "—"}
            />
            <DetailField label="Fornecedor" value={row.supplier ?? "—"} />
            <DetailField
              label="Valor unit. no pedido"
              value={row.poUnitPrice !== null ? formatBRL(row.poUnitPrice) : "—"}
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-border px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Concluir consulta
          </button>
        </div>
      </aside>
    </div>
  );
}

export function RequisitionsTable() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [selectedRow, setSelectedRow] = useState<RequisitionRow | null>(null);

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
        (sum, row) => sum + (getOrderTotal(row) ?? 0),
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
          <table className="w-full min-w-[960px] border-collapse text-left text-[13px]">
            <thead className="sticky top-0 z-20 bg-table-header">
              <tr className="border-b border-border/80 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Requisição</th>
                <th className="px-4 py-3">Produto</th>
                <th className="px-4 py-3">Setor</th>
                <th className="px-4 py-3">Destino</th>
                <th className="px-4 py-3">Pedido</th>
                <th className="px-4 py-3">Quantidade</th>
                <th className="px-4 py-3">Valor</th>
                <th className="px-4 py-3 text-right">Detalhes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-16 text-center text-sm text-muted-foreground">
                    Nenhum registro encontrado para{" "}
                    <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>.
                  </td>
                </tr>
              ) : (
                pageRows.map((row) => {
                  const orderTotal = getOrderTotal(row);
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedRow(row)}
                      className="cursor-pointer transition-colors hover:bg-table-row-hover"
                    >
                      <td className="px-4 py-3.5 font-mono tabular-nums text-foreground whitespace-nowrap">
                        {row.createdAt}
                      </td>

                      <td className="px-4 py-3.5 text-foreground whitespace-nowrap">
                        {row.rqCode}
                      </td>

                      <td className="max-w-[340px] truncate px-4 py-3.5 text-foreground">
                        {row.requestedProductName}
                      </td>

                      <td className="px-4 py-3.5 text-foreground whitespace-nowrap">
                        {row.sector}
                      </td>

                      <td className="px-4 py-3.5 font-mono text-foreground whitespace-nowrap">
                        {row.destinationRef}
                      </td>

                      <td className="px-4 py-3.5 font-mono text-foreground whitespace-nowrap">
                        {row.poCode ?? "—"}
                      </td>

                      <td className="px-4 py-3.5 font-mono tabular-nums text-foreground whitespace-nowrap">
                        <span>{row.requestedQty}</span>
                        <span
                          className={
                            row.checkStatus === "partial"
                              ? "ml-1.5 text-[11px] font-sans text-status-danger-fg"
                              : row.checkStatus === "pending"
                                ? "ml-1.5 text-[11px] font-sans text-muted-foreground"
                                : "ml-1.5 text-[11px] font-sans text-status-success-fg"
                          }
                        >
                          {row.checkStatus === "complete"
                            ? "ok"
                            : row.checkStatus === "partial"
                              ? `(-${Math.max(0, row.requestedQty - (row.poQty ?? 0))})`
                              : "pend."}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 font-mono tabular-nums text-foreground whitespace-nowrap">
                        {orderTotal !== null ? formatBRL(orderTotal) : "—"}
                      </td>

                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedRow(row);
                          }}
                          className="inline-flex items-center gap-1 font-medium text-primary transition hover:underline"
                        >
                          Detalhes
                          <ArrowRight className="size-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <footer className="flex flex-col gap-3 border-t border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground tabular-nums">
            {rangeStart}–{rangeEnd} de {filtered.length}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-45"
            >
              Anterior
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-45"
            >
              Próxima
            </button>
          </div>
        </footer>
      </section>

      {selectedRow && (
        <RequisitionDetailDrawer row={selectedRow} onClose={() => setSelectedRow(null)} />
      )}
    </div>
  );
}