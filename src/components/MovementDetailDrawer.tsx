import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Building2, Check, CircleCheck, ClipboardList, Clock3, Coins, FileText, Package, Truck, Warehouse, X } from "lucide-react";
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

function Section({ title, icon, tone, children }: { title: string; icon: ReactNode; tone: string; children: ReactNode }) {
  return (
    <section className="border-b border-border px-5 py-5 sm:px-7">
      <h3 className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-foreground">
        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${tone}`}>{icon}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function MovementDetailDrawer({ row, onClose }: { row: MovementRow; onClose: () => void }) {
  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-foreground/30 backdrop-blur-[2px] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0" />
        <Dialog.Content aria-describedby="movement-product" className="fixed inset-y-0 right-0 z-[61] flex h-dvh w-full max-w-[640px] flex-col bg-card shadow-2xl outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-right motion-safe:data-[state=open]:duration-300">
          <header className="shrink-0 bg-detail-banner px-5 py-5 text-detail-banner-foreground sm:px-7 sm:py-6">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-xs font-medium"><ClipboardList className="size-4" /> Detalhes da movimentação</p>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label="Fechar detalhes" title="Fechar detalhes" className="text-detail-banner-foreground hover:bg-detail-banner-foreground/15 hover:text-detail-banner-foreground"><X /></Button>
              </Dialog.Close>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Dialog.Title className="text-2xl font-bold">{row.rqCode}</Dialog.Title>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-detail-banner-foreground/15 px-2.5 py-1 text-xs font-medium"><CircleCheck className="size-3.5" /> Validação {row.validation}</span>
            </div>
            <Dialog.Description id="movement-product" className="mt-2 break-words text-sm font-medium text-detail-banner-foreground">{row.productName}</Dialog.Description>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-detail-banner-foreground/15 px-2.5 py-1.5"><Truck className="size-3.5" />{row.plate}</span>
              <span className="rounded-md bg-detail-banner-foreground/15 px-2.5 py-1.5">{row.osCode}</span>
              <span className="rounded-md bg-detail-banner-foreground/15 px-2.5 py-1.5">Filial {row.branch}</span>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="grid grid-cols-3 border-b border-border">
              <div className="min-w-0 bg-status-info-bg px-3 py-5 sm:px-6">
                <Package className="mb-2 size-4 text-status-info-fg" />
                <p className="text-[10px] font-medium text-status-info-fg">Quantidade</p>
                <p className="mt-1 text-xl font-bold tabular-nums text-status-info-fg">{row.quantity.toLocaleString("pt-BR")}</p>
              </div>
              <div className="min-w-0 bg-detail-warm-bg px-3 py-5 sm:px-6">
                <Coins className="mb-2 size-4 text-detail-warm-fg" />
                <p className="text-[10px] font-medium text-detail-warm-fg">Valor unitário</p>
                <p className="mt-1 break-words text-sm font-bold tabular-nums text-detail-warm-fg sm:text-lg">{formatBRL(row.unitValue)}</p>
              </div>
              <div className="min-w-0 bg-status-success-bg px-3 py-5 sm:px-6">
                <ArrowUpRight className="mb-2 size-4 text-status-success-fg" />
                <p className="text-[10px] font-medium text-status-success-fg">Valor total</p>
                <p className="mt-1 break-words text-sm font-bold tabular-nums text-status-success-fg sm:text-lg">{formatBRL(row.totalValue)}</p>
              </div>
            </div>

            <Section title="Produto e aplicação" icon={<Package className="size-4" />} tone="bg-status-info-bg text-status-info-fg">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Field label="Código do produto" value={row.productCode} />
                <Field label="Grupo" value={row.productGroup} />
                <Field label="Movimento" value={row.movementType} />
                <Field label="Classificação" value={row.classification} />
              </dl>
            </Section>

            <Section title="Rastreabilidade" icon={<FileText className="size-4" />} tone="bg-status-direct-bg text-status-direct-fg">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Field label="Requisição" value={row.rqCode} />
                <Field label="Ordem de serviço" value={row.osCode} />
                <Field label="Registro" value={row.register} />
                <Field label="Nota fiscal" value={row.invoice ?? "—"} />
                <Field label="Documento" value={row.documentDate ?? "—"} />
                <Field label="Ação" value={row.costAction} />
              </dl>
              <div className="mt-4 flex items-center gap-2 border-l-2 border-status-direct-fg bg-status-direct-bg/50 px-3 py-2.5 text-xs text-status-direct-fg"><Clock3 className="size-4 shrink-0" /><span>Lançamento do custo · <strong className="font-semibold">{row.launchedAt}</strong></span></div>
            </Section>

            <Section title="Fornecedor" icon={<Building2 className="size-4" />} tone="bg-detail-warm-bg text-detail-warm-fg">
              {row.supplier ? (
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                  <div className="col-span-2"><Field label="Razão social" value={row.supplier.name} /></div>
                  <Field label="Código" value={row.supplier.code} />
                  <Field label="CNPJ" value={row.supplier.taxId} />
                </dl>
              ) : <p className="text-sm text-muted-foreground">Sem fornecedor informado</p>}
            </Section>

            <Section title="Saldos do almoxarifado" icon={<Warehouse className="size-4" />} tone="bg-status-success-bg text-status-success-fg">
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
            <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground"><CircleCheck className="size-4 text-status-success-fg" />Validação {row.validation}</span>
            <Dialog.Close asChild><Button><Check />Concluir consulta</Button></Dialog.Close>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}