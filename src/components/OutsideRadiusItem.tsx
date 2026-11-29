import { Clock3, Navigation, TriangleAlert } from "lucide-react";
import type { OutsideRadiusOrder } from "@/data/movement-dashboard";

export function formatDistance(value: number) {
  return `${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} km`;
}

export function OutsideRadiusItem({
  order,
  index,
}: {
  order: OutsideRadiusOrder;
  index: number;
}) {
  return (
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
  );
}
