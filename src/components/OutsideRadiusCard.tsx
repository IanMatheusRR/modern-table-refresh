import { useState } from "react";
import { ChevronRight, MapPin, TriangleAlert } from "lucide-react";
import { OUTSIDE_RADIUS_ORDERS } from "@/data/movement-dashboard";
import { OutsideRadiusItem, formatDistance } from "@/components/OutsideRadiusItem";
import { OutsideRadiusModal } from "@/components/OutsideRadiusModal";

export function OutsideRadiusCard() {
  const [modalOpen, setModalOpen] = useState(false);
  const visibleOrders = OUTSIDE_RADIUS_ORDERS.slice(0, 3);
  const greatestDistance = Math.max(...OUTSIDE_RADIUS_ORDERS.map((order) => order.distance));

  return (
    <>
      <section
        aria-labelledby="outside-radius-title"
        className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-2xs"
      >
        <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 px-5 pt-5 sm:px-6">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">
              Monitoramento da frota
            </p>
            <h3
              id="outside-radius-title"
              className="mt-1 text-lg font-bold tracking-tight text-foreground"
            >
              OS abertas fora do raio da matriz
            </h3>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
              Veículos com ordem de serviço interna aberta além do limite permitido.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-status-danger-bg px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap text-status-danger-fg">
            {OUTSIDE_RADIUS_ORDERS.length} veículos
          </span>
        </header>

        <div className="mx-5 mt-5 grid grid-cols-3 divide-x divide-border border-y border-border py-3 sm:mx-6">
          <div className="min-w-0 pr-3">
            <p className="text-[10px] font-medium text-muted-foreground">Raio permitido</p>
            <p className="mt-1 text-sm font-bold tabular-nums text-foreground">6 km</p>
          </div>
          <div className="min-w-0 px-3">
            <p className="text-[10px] font-medium text-muted-foreground">Fora do raio</p>
            <p className="mt-1 text-sm font-bold tabular-nums text-status-danger-fg">
              {OUTSIDE_RADIUS_ORDERS.length} veículos
            </p>
          </div>
          <div className="min-w-0 pl-3">
            <p className="truncate text-[10px] font-medium text-muted-foreground">Maior distância</p>
            <p className="mt-1 truncate text-sm font-bold tabular-nums text-foreground">
              {formatDistance(greatestDistance)}
            </p>
          </div>
        </div>

        <ol className="mt-2 px-5 sm:px-6">
          {visibleOrders.map((order, index) => (
            <li key={order.serviceOrder} className="border-b border-border/70 py-5 last:border-b-0">
              <OutsideRadiusItem order={order} index={index} />
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 bg-muted/20 px-5 py-3 sm:px-6">
          <p className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            Distância calculada em relação à matriz
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-semibold text-primary transition-colors hover:bg-accent"
          >
            Ver todos os {OUTSIDE_RADIUS_ORDERS.length} veículos
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      <OutsideRadiusModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}
