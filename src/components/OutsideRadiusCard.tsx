import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Clock3,
  MapPin,
  Navigation,
  TriangleAlert,
} from "lucide-react";
import { OUTSIDE_RADIUS_ORDERS } from "@/data/movement-dashboard";

function formatDistance(value: number) {
  return `${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} km`;
}

export function OutsideRadiusCard() {
  const [expanded, setExpanded] = useState(false);
  const visibleOrders = expanded ? OUTSIDE_RADIUS_ORDERS : OUTSIDE_RADIUS_ORDERS.slice(0, 3);
  const greatestDistance = Math.max(...OUTSIDE_RADIUS_ORDERS.map((order) => order.distance));

  return (
    <section
      aria-labelledby="outside-radius-title"
      className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-2xs"
    >
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">
            Monitoramento da frota
          </p>
          <h3 id="outside-radius-title" className="mt-1 text-lg font-bold tracking-tight text-foreground">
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
            <article className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3">
              <div className="min-w-0">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="text-sm font-bold tracking-tight text-foreground">
                    <span className="text-primary">{order.plate}</span>
                    <span className="mx-2 font-normal text-border">/</span>
                    {order.state}
                  </h4>
                  <span className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
                    {order.vehicleType} · {order.relatedPlate}
                  </span>
                </div>

                <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-status-danger-fg">
                  <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>OS interna com o veículo fora do raio permitido.</span>
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-[9px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                  Distância da matriz
                </p>
                <p className="mt-1 text-lg font-bold tracking-tight whitespace-nowrap tabular-nums text-status-danger-fg">
                  {formatDistance(order.distance)}
                </p>
              </div>

              <div className="col-span-full min-w-0 rounded-xl bg-muted/45 px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
                  <span className="font-semibold text-foreground">OS #{order.serviceOrder}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-primary" />
                    {order.serviceType}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed break-words text-foreground/85">
                  {order.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-border/60 pt-2.5 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="size-3 shrink-0" aria-hidden="true" />
                    Última posição: <strong className="font-medium text-foreground/80">{order.lastPosition}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Navigation className="size-3 shrink-0" aria-hidden="true" />
                    Abertura: {order.openedAt ?? "não informada"}
                  </span>
                </div>
              </div>
            </article>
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
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-semibold text-primary transition-colors hover:bg-accent"
        >
          {expanded ? (
            <>
              Mostrar menos <ChevronUp className="size-3.5" />
            </>
          ) : (
            <>
              Ver todos os {OUTSIDE_RADIUS_ORDERS.length} veículos <ChevronDown className="size-3.5" />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
