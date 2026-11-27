import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { MOVEMENT_ROWS, formatBRL, matchesSearch, type MovementRow } from "@/data/movements";

const PAGE_SIZE = 6;

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border/70 py-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm text-foreground">{value}</div>
    </div>
  );
}

function MovementBadge({ type }: { type: MovementRow["movementType"] }) {
  const direct = type === "Aplicação direta";

  return (
    <span
      className={
        direct
          ? "inline-flex min-w-[92px] items-center justify-center rounded-lg bg-status-direct-bg px-3 py-2 text-center text-[11px] leading-tight font-semibold text-status-direct-fg"
          : "inline-flex items-center justify-center rounded-md bg-status-danger-bg px-3 py-1.5 text-[11px] font-semibold text-status-danger-fg"
      }
    >
      {type}
    </span>
  );
}

function PhysicalBalance({ row }: { row: MovementRow }) {
  if (row.physicalCurrent === null || row.physicalPrevious === null) {
    return <span className="text-[10px] text-muted-foreground">Não movimenta estoque</span>;
  }

  return (
    <div className="whitespace-nowrap text-right">
      <div className="text-[10px] text-muted-foreground">{row.physicalPrevious} anterior</div>
      <div className="mt-0.5 text-xs font-semibold text-primary">{row.physicalCurrent} atual</div>
    </div>
  );
}

function FinancialBalance({ row }: { row: MovementRow }) {
  if (row.financialCurrent === null || row.financialPrevious === null) {
    return <span className="text-muted-foreground">—</span>;
  }

  return (
    <div className="whitespace-nowrap text-right">
      <div className="text-[10px] text-muted-foreground">
        {formatBRL(row.financialPrevious)} anterior
      </div>
      <div className="mt-0.5 text-xs font-semibold text-primary">
        {formatBRL(row.financialCurrent)} atual
      </div>
    </div>
  );
}

function MovementDetailDrawer({ row, onClose }: { row: MovementRow; onClose: () => void }) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const physicalBalance =
    row.physicalCurrent === null
      ? "Não movimenta estoque"
      : `${row.physicalPrevious} anterior · ${row.physicalCurrent} atual`;
  const financialBalance =
    row.financialCurrent === null || row.financialPrevious === null
      ? "—"
      : `${formatBRL(row.financialPrevious)} anterior · ${formatBRL(row.financialCurrent)} atual`;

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
              Auditoria do almoxarifado
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
              {row.rqCode} · {row.plate}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{row.productName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-input text-foreground transition hover:bg-accent"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            <DetailField label="Validação" value={row.validation} />
            <DetailField label="Movimento" value={row.movementType} />
            <DetailField label="Lançamento do custo" value={row.launchedAt} />
            <DetailField label="Ação" value={row.costAction} />
            <DetailField label="Documento" value={row.documentDate ?? "—"} />
            <DetailField label="Registro" value={row.register} />
            <DetailField label="Requisição" value={row.rqCode} />
            <DetailField label="Ordem de serviço" value={row.osCode} />
            <DetailField label="Nota fiscal" value={row.invoice ?? "—"} />
            <DetailField label="Classificação" value={row.classification} />
            <DetailField label="Placa" value={row.plate} />
            <DetailField label="Filial" value={row.branch} />
            <DetailField label="Produto" value={`${row.productCode} · ${row.productName}`} />
            <DetailField label="Grupo" value={row.productGroup} />
            <DetailField label="Quantidade" value={String(row.quantity)} />
            <DetailField label="Valor unitário" value={formatBRL(row.unitValue)} />
            <DetailField label="Valor total" value={formatBRL(row.totalValue)} />
            <DetailField
              label="Fornecedor"
              value={row.supplier ? `${row.supplier.code} · ${row.supplier.name}` : "—"}
            />
            <DetailField label="CNPJ" value={row.supplier?.taxId ?? "—"} />
            <DetailField label="Saldo físico" value={physicalBalance} />
            <DetailField label="Saldo financeiro" value={financialBalance} />
            <DetailField label="Observação" value={row.observation ?? "—"} />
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

export function MovementsTable() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [selectedRow, setSelectedRow] = useState<MovementRow | null>(null);

  const filtered = useMemo(() => MOVEMENT_ROWS.filter((row) => matchesSearch(row, query)), [query]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const visibleValue = useMemo(
    () => filtered.reduce((sum, row) => sum + row.totalValue, 0),
    [filtered],
  );
  const rangeStart = filtered.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, filtered.length);

  return (
    <div
      className={
        expanded
          ? "fixed inset-0 z-50 flex flex-col bg-background p-3"
          : "min-h-screen bg-background p-3"
      }
    >
      <div className="mx-auto flex h-[calc(100dvh-1.5rem)] min-h-[560px] w-full max-w-[1920px] flex-col overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-xs">
        <header className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">
              Auditoria do almoxarifado
            </p>
            <h1 className="mt-0.5 text-xl font-bold tracking-tight text-primary">
              Movimentações detalhadas
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Rastreabilidade da peça, fornecedor, requisição, OS, placa e saldos.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end lg:justify-end">
            <div className="w-full sm:w-[340px] lg:w-[380px]">
              <label
                htmlFor="movement-search"
                className="mb-1.5 block text-[9px] font-bold tracking-wide text-muted-foreground uppercase"
              >
                Buscar nesta tabela
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="movement-search"
                  type="text"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                  placeholder="ID, placa, peça, fornecedor, OS..."
                  className="h-10 w-full rounded-full border border-input bg-card pr-9 pl-10 text-xs text-foreground shadow-2xs outline-hidden transition placeholder:text-muted-foreground/80 focus:border-primary focus:ring-3 focus:ring-primary/10"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setPage(1);
                    }}
                    aria-label="Limpar busca"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-[9px] text-muted-foreground">
                Use vírgulas para termos alternativos.
              </p>
            </div>

            <div className="flex items-center justify-between gap-5 sm:justify-start">
              <div className="text-right">
                <div className="text-xl leading-none font-bold tabular-nums text-primary">
                  {filtered.length.toLocaleString("pt-BR")}
                </div>
                <div className="mt-1 text-[9px] font-medium text-muted-foreground uppercase">
                  Movimentações visíveis
                </div>
                <div className="mt-2 text-base leading-none font-bold tabular-nums text-primary">
                  {formatBRL(visibleValue)}
                </div>
                <div className="mt-1 text-[9px] font-medium text-muted-foreground uppercase">
                  Valor total visível
                </div>
              </div>

              <button
                type="button"
                onClick={() => setExpanded((current) => !current)}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-input bg-card px-4 text-xs font-semibold text-primary shadow-2xs transition hover:bg-accent"
              >
                {expanded ? "Reduzir tabela" : "Ampliar tabela"}
              </button>
            </div>
          </div>
        </header>

        <section className="flex min-h-0 flex-1 flex-col border-t border-border">
          <div className="flex-1 overflow-auto">
            <table className="w-full min-w-[1840px] border-collapse text-left text-[12px]">
              <thead className="sticky top-0 z-20 bg-table-header text-table-header-foreground">
                <tr className="text-[10px] font-semibold tracking-wide uppercase">
                  <th className="w-[92px] px-4 py-3.5">Validação</th>
                  <th className="w-[180px] px-3 py-3.5">Lançamento do custo</th>
                  <th className="w-[140px] px-3 py-3.5">Movimento</th>
                  <th className="w-[200px] px-3 py-3.5">Requisição / OS / classificação</th>
                  <th className="w-[120px] px-3 py-3.5">Placa</th>
                  <th className="w-[265px] px-3 py-3.5">Produto / grupo</th>
                  <th className="w-[100px] px-3 py-3.5 text-center">Quantidade</th>
                  <th className="w-[120px] px-3 py-3.5 text-right">Valor total</th>
                  <th className="w-[125px] px-3 py-3.5 text-right">Valor unitário</th>
                  <th className="w-[275px] px-3 py-3.5">Fornecedor</th>
                  <th className="w-[70px] px-3 py-3.5 text-center">Filial</th>
                  <th className="w-[150px] px-3 py-3.5 text-right">Saldo físico</th>
                  <th className="w-[175px] px-3 py-3.5 text-right">Saldo financeiro</th>
                  <th className="w-[110px] px-4 py-3.5">Observação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {pageRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={14}
                      className="px-6 py-20 text-center text-sm text-muted-foreground"
                    >
                      Nenhuma movimentação encontrada para{" "}
                      <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>.
                    </td>
                  </tr>
                ) : (
                  pageRows.map((row) => (
                    <tr
                      key={row.id}
                      tabIndex={0}
                      title="Clique para consultar todos os detalhes"
                      aria-label={`Consultar detalhes de ${row.rqCode}, ${row.productName}`}
                      onClick={() => setSelectedRow(row)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedRow(row);
                        }
                      }}
                      className="cursor-pointer bg-card outline-hidden transition-colors even:bg-table-row-alt hover:bg-table-row-hover focus-visible:bg-table-row-hover"
                    >
                      <td className="px-4 py-3.5 align-middle">
                        <span className="inline-flex rounded-full bg-status-success-bg px-2.5 py-1 text-[10px] font-bold text-status-success-fg">
                          {row.validation}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 align-middle whitespace-nowrap">
                        <div className="font-semibold text-foreground">{row.launchedAt}</div>
                        <div className="mt-1 text-[10px] text-muted-foreground">
                          {row.costAction}
                        </div>
                        {row.documentDate && (
                          <div className="mt-0.5 text-[10px] text-muted-foreground">
                            Documento: {row.documentDate}
                          </div>
                        )}
                        <div className="mt-0.5 text-[10px] text-muted-foreground">
                          Registro {row.register}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 align-middle">
                        <MovementBadge type={row.movementType} />
                      </td>
                      <td className="px-3 py-3.5 align-middle">
                        <div className="font-semibold text-primary">{row.rqCode}</div>
                        <div className="mt-0.5 text-[10px] text-muted-foreground">{row.osCode}</div>
                        {row.invoice && (
                          <div className="mt-0.5 text-[10px] text-muted-foreground">
                            {row.invoice}
                          </div>
                        )}
                        <div className="mt-1.5 inline-flex rounded-full border border-status-success-bg bg-status-success-bg/45 px-2 py-0.5 text-[9px] font-semibold text-status-success-fg">
                          {row.classification}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 align-middle font-semibold whitespace-nowrap text-foreground">
                        {row.plate}
                      </td>
                      <td className="px-3 py-3.5 align-middle">
                        <div className="font-semibold text-primary">{row.productCode}</div>
                        <div className="mt-0.5 max-w-[240px] text-[10px] leading-tight text-muted-foreground">
                          {row.productName}
                        </div>
                        <div className="mt-1.5 inline-flex rounded-full border border-status-success-bg bg-status-success-bg/45 px-2 py-0.5 text-[9px] font-semibold text-status-success-fg">
                          {row.productGroup}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle tabular-nums text-foreground">
                        {row.quantity.toLocaleString("pt-BR")}
                      </td>
                      <td className="px-3 py-3.5 text-right align-middle font-semibold whitespace-nowrap tabular-nums text-foreground">
                        {formatBRL(row.totalValue)}
                      </td>
                      <td className="px-3 py-3.5 text-right align-middle whitespace-nowrap tabular-nums text-foreground">
                        {formatBRL(row.unitValue)}
                      </td>
                      <td className="px-3 py-3.5 align-middle">
                        {row.supplier ? (
                          <>
                            <div className="max-w-[255px] text-[11px] leading-tight font-semibold text-primary">
                              {row.supplier.code} · {row.supplier.name}
                            </div>
                            <div className="mt-1 text-[9px] text-muted-foreground">
                              {row.supplier.taxId}
                            </div>
                          </>
                        ) : (
                          <div className="leading-tight text-muted-foreground">
                            <div>— · —</div>
                            <div className="mt-1">—</div>
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-center align-middle text-foreground">
                        {row.branch}
                      </td>
                      <td className="px-3 py-3.5 align-middle">
                        <PhysicalBalance row={row} />
                      </td>
                      <td className="px-3 py-3.5 align-middle">
                        <FinancialBalance row={row} />
                      </td>
                      <td className="px-4 py-3.5 align-middle text-muted-foreground">
                        {row.observation ?? "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <footer className="flex flex-col gap-3 border-t border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-muted-foreground tabular-nums">
                {rangeStart}–{rangeEnd} de {filtered.length.toLocaleString("pt-BR")} registros
              </p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Os totais consideram todos os registros filtrados.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="inline-flex h-10 items-center rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
              >
                Anterior
              </button>
              <span className="text-xs whitespace-nowrap text-muted-foreground">
                Página {safePage} de {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                className="inline-flex h-10 items-center rounded-xl border border-primary/20 bg-accent px-4 text-xs font-semibold text-primary transition hover:bg-accent/70 disabled:pointer-events-none disabled:opacity-40"
              >
                Próxima
              </button>
            </div>
          </footer>
        </section>
      </div>

      {selectedRow && (
        <MovementDetailDrawer row={selectedRow} onClose={() => setSelectedRow(null)} />
      )}
    </div>
  );
}
