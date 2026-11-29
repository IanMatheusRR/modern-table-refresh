import * as Dialog from "@radix-ui/react-dialog";
import { MapPin, X } from "lucide-react";
import { OUTSIDE_RADIUS_ORDERS } from "@/data/movement-dashboard";
import { OutsideRadiusItem } from "@/components/OutsideRadiusItem";

export function OutsideRadiusModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-foreground/30 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:duration-200" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] flex max-h-[86dvh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95 motion-safe:data-[state=open]:duration-250 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95 motion-safe:data-[state=closed]:duration-200">
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">
                Monitoramento da frota
              </p>
              <Dialog.Title className="mt-1 text-lg font-bold tracking-tight text-foreground">
                OS abertas fora do raio da matriz
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {OUTSIDE_RADIUS_ORDERS.length} veículos com ordem de serviço interna aberta além do
                limite permitido.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Fechar monitoramento"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <ol className="px-5 sm:px-6">
              {OUTSIDE_RADIUS_ORDERS.map((order, index) => (
                <li key={order.serviceOrder} className="border-b border-border/70 py-5 last:border-b-0">
                  <OutsideRadiusItem order={order} index={index} />
                </li>
              ))}
            </ol>
          </div>

          <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-muted/20 px-5 py-3 sm:px-6">
            <p className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              Distância calculada em relação à matriz
            </p>
            <span className="rounded-full bg-status-danger-bg px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap text-status-danger-fg">
              {OUTSIDE_RADIUS_ORDERS.length} veículos
            </span>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
