import { useEffect, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Building2, Check, CircleCheck, Clock3, FileText, Package, Truck, Warehouse, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatBRL, type MovementRow } from "@/data/movements";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="border-b border-border/70 px-5 py-4 sm:px-7">
      <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold text-foreground">
        <span className="shrink-0 text-muted-foreground">{icon}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function MovementDetailDrawer({
  row: selectedRow,
  onClose,
}: {
  row: MovementRow | null;
  onClose: () => void;
}) {
  const [cachedRow, setCachedRow] = useState(selectedRow);

  useEffect(() => {
    if (selectedRow) setCachedRow(selectedRow);
  }, [selectedRow]);

  const row = selectedRow ?? cachedRow;
  if (!row) return null;

  return (
    <Dialog.Root
      open={selectedRow !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-foreground/25 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:duration-200" />
        <Dialog.Content aria-describedby="movement-product" className="fixed inset-y-0 right-0 z-[61] flex h-dvh w-full max-w-[640px] flex-col bg-card shadow-2xl outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-right motion-safe:data-[state=open]:duration-300 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:slide-out-to-right motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:duration-250">
          <header className="shrink-0 border-b border-border bg-card px-5 py-4 text-foreground sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-muted-foreground">Detalhes da movimentação</p>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label="Fechar detalhes" title="Fechar detalhes" className="text-muted-foreground"><X /></Button>
              </Dialog.Close>
            </div>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <Dialog.Title className="text-2xl font-semibold">{row.rqCode}</Dialog.Title>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-status-success-fg"><CircleCheck className="size-3.5" /> Validação {row.validation}</span>
            </div>
            <Dialog.Description id="movement-product" className="mt-1.5 break-words text-sm text-muted-foreground">{row.productName}</Dialog.Description>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground"><Truck className="size-3.5 text-muted-foreground" />{row.plate}</span>
              <span className="border-l border-border pl-4">{row.osCode}</span>
              <span className="border-l border-border pl-4">Filial {row.branch}</span>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="grid grid-cols-3 divide-x divide-border/70 border-b border-border px-5 py-5 sm:px-7">
              <div className="min-w-0 pr-3">
                <p className="text-[11px] text-muted-foreground">Quantidade</p>
                <p className="mt-1.5 text-lg font-semibold tabular-nums text-status-info-fg">{row.quantity.toLocaleString("pt-BR")}</p>
              </div>
              <div className="min-w-0 px-3 sm:px-5">
                <p className="text-[11px] text-muted-foreground">Valor unitário</p>
                <p className="mt-1.5 break-words text-sm font-semibold tabular-nums text-foreground sm:text-lg">{formatBRL(row.unitValue)}</p>
              </div>
              <div className="min-w-0 pl-3 sm:pl-5">
                <p className="text-[11px] text-muted-foreground">Valor total</p>
                <p className="mt-1.5 break-words text-sm font-semibold tabular-nums text-status-success-fg sm:text-lg">{formatBRL(row.totalValue)}</p>
              </div>
            </div>

            <Section title="Produto e aplicação" icon={<Package className="size-4" />}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Field label="Código do produto" value={row.productCode} />
                <Field label="Grupo" value={row.productGroup} />
                <Field label="Movimento" value={row.movementType} />
                <Field label="Classificação" value={row.classification} />
              </dl>
            </Section>

            <Section title="Rastreabilidade" icon={<FileText className="size-4" />}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Field label="Requisição" value={row.rqCode} />
                <Field label="Ordem de serviço" value={row.osCode} />
                <Field label="Registro" value={row.register} />
                <Field label="Nota fiscal" value={row.invoice ?? "—"} />
                <Field label="Documento" value={row.documentDate ?? "—"} />
                <Field label="Ação" value={row.costAction} />
              </dl>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground"><Clock3 className="size-3.5 shrink-0" /><span>Lançamento do custo · <strong className="font-medium text-foreground">{row.launchedAt}</strong></span></div>
            </Section>

            <Section title="Fornecedor" icon={<Building2 className="size-4" />}>
              {row.supplier ? (
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                  <div className="col-span-2"><Field label="Razão social" value={row.supplier.name} /></div>
                  <Field label="Código" value={row.supplier.code} />
                  <Field label="CNPJ" value={row.supplier.taxId} />
                </dl>
              ) : <p className="text-sm text-muted-foreground">Sem fornecedor informado</p>}
            </Section>

            <Section title="Saldos do almoxarifado" icon={<Warehouse className="size-4" />}>
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-[11px] text-muted-foreground">Saldo físico</p>
                  {row.physicalCurrent === null ? <p className="text-sm font-medium text-foreground">Não movimenta estoque</p> : (
                    <div className="flex items-center gap-4 text-sm tabular-nums"><span className="text-muted-foreground">{row.physicalPrevious} <span className="text-xs">anterior</span></span><ArrowRight className="size-4 text-muted-foreground" /><span className="font-semibold text-status-success-fg">{row.physicalCurrent} <span className="text-xs">atual</span></span></div>
                  )}
                </div>
                <div>
                  <p className="mb-2 text-[11px] text-muted-foreground">Saldo financeiro</p>
                  {row.financialCurrent === null || row.financialPrevious === null ? <p className="text-sm text-muted-foreground">—</p> : (
                    <div className="flex flex-wrap items-center gap-3 text-sm tabular-nums"><span className="text-muted-foreground">{formatBRL(row.financialPrevious)} <span className="text-xs">anterior</span></span><ArrowRight className="size-4 text-muted-foreground" /><span className="font-semibold text-status-success-fg">{formatBRL(row.financialCurrent)} <span className="text-xs">atual</span></span></div>
                  )}
                </div>
              </div>
            </Section>
            <section className="px-5 py-5 sm:px-7"><h3 className="mb-2 text-sm font-semibold text-foreground">Observação</h3><p className="break-words text-sm text-muted-foreground">{row.observation ?? "Nenhuma observação registrada."}</p></section>
          </div>

          <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-card px-5 py-4 sm:px-7">
            <span className="text-[11px] text-muted-foreground">Registro {row.register}</span>
            <Dialog.Close asChild><Button><Check />Concluir consulta</Button></Dialog.Close>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}