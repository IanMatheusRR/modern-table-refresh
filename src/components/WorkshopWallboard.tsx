import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, LogOut, Pause, Play } from "lucide-react";
import {
  AVERAGE_DELAY_DAYS,
  LATE_ORDERS_BY_CLIENT,
  OPEN_ORDERS,
  ORDERS_BY_CLASSIFICATION,
  ORDERS_BY_DEADLINE,
  ORDERS_BY_TYPE,
  ORDERS_BY_VEHICLE,
  share,
  WALL_SLIDE_SECONDS,
  WALL_SLIDES,
  WALL_UPDATED_AT,
  type WallRank,
  type WallSegment,
  type WallTone,
} from "@/data/workshop-dashboard";
import { PerformanceWallSlide } from "@/components/PerformanceWallSlide";

const TONES: Record<WallTone, { text: string; bg: string; stroke: string }> = {
  info: { text: "text-status-info-fg", bg: "bg-status-info-fg", stroke: "stroke-status-info-fg" },
  danger: { text: "text-status-danger-fg", bg: "bg-status-danger-dot", stroke: "stroke-status-danger-dot" },
  warm: { text: "text-detail-warm-fg", bg: "bg-detail-warm-fg", stroke: "stroke-detail-warm-fg" },
  success: { text: "text-status-success-fg", bg: "bg-status-success-dot", stroke: "stroke-status-success-dot" },
  direct: { text: "text-status-direct-fg", bg: "bg-status-direct-fg", stroke: "stroke-status-direct-fg" },
  neutral: { text: "text-status-neutral-fg", bg: "bg-status-neutral-fg", stroke: "stroke-status-neutral-fg" },
};

const eyebrow = "text-[clamp(0.625rem,0.62vw,0.875rem)] font-bold tracking-[0.16em] uppercase";
const panelTitle = "text-[clamp(1rem,1.25vw,1.75rem)] font-bold tracking-tight text-foreground";
const panel = "flex min-h-0 min-w-0 flex-col rounded-2xl border border-border bg-card p-[clamp(1rem,1.25vw,1.75rem)]";
const ghostButton =
  "inline-flex h-[clamp(2.25rem,2.4vw,3rem)] items-center gap-2 rounded-lg border border-border px-[clamp(0.75rem,1vw,1.25rem)] text-[clamp(0.75rem,0.78vw,1rem)] font-semibold whitespace-nowrap text-foreground transition-colors hover:bg-muted";

/** Liga as animações de entrada um quadro depois de o slide aparecer. */
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return ready;
}

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="text-right" aria-label="Hora atual">
      <p className="text-[clamp(1.5rem,2.2vw,3rem)] leading-none font-bold tracking-tight tabular-nums text-foreground">
        {now ? now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "--:--"}
      </p>
      <p className="mt-1 text-[clamp(0.6875rem,0.7vw,0.9375rem)] font-medium text-muted-foreground first-letter:uppercase">
        {now ? now.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" }) : "\u00a0"}
      </p>
    </div>
  );
}

function DonutPanel({
  kicker,
  title,
  segments,
  ready,
}: {
  kicker: string;
  title: string;
  segments: WallSegment[];
  ready: boolean;
}) {
  const total = segments.reduce((sum, item) => sum + item.value, 0);
  let offset = 0;
  return (
    <section aria-label={title} className={panel}>
      <p className={`${eyebrow} text-primary`}>{kicker}</p>
      <h3 className={`mt-1 ${panelTitle}`}>{title}</h3>
      <div className="mt-[clamp(0.5rem,1.2vh,1rem)] grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(1rem,1.6vw,2.5rem)]">
        <div className="relative aspect-square h-[clamp(6rem,13vh,13rem)]">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="42" fill="none" strokeWidth="11" className="stroke-muted" />
            {segments.map((item) => {
              const pct = total > 0 ? (item.value / total) * 100 : 0;
              const start = offset;
              offset += pct;
              return (
                <circle
                  key={item.label}
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="11"
                  pathLength={100}
                  strokeDasharray={`${ready ? Math.max(pct - 0.8, 0) : 0} 100`}
                  strokeDashoffset={-start}
                  className={`${TONES[item.tone].stroke} transition-[stroke-dasharray] duration-1000 ease-out motion-reduce:transition-none`}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[clamp(1.5rem,2vw,3rem)] leading-none font-bold tracking-[-0.03em] tabular-nums text-foreground">
              {total}
            </p>
            <p className="mt-0.5 text-[clamp(0.5625rem,0.55vw,0.75rem)] font-bold tracking-[0.14em] text-muted-foreground uppercase">Total</p>
          </div>
        </div>
        <ul className="min-w-0 space-y-[clamp(0.5rem,1.4vh,1.25rem)]">
          {segments.map((item) => {
            const pct = share(item.value, total);
            return (
              <li key={item.label} className="min-w-0">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
                  <p className="flex min-w-0 items-center gap-2.5 text-[clamp(0.9375rem,1.1vw,1.5rem)] font-semibold text-foreground">
                    <span className={`size-[0.6em] shrink-0 rounded-full ${TONES[item.tone].bg}`} aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </p>
                  <p className="text-[clamp(1.25rem,1.7vw,2.5rem)] leading-none font-bold tracking-tight tabular-nums text-foreground">
                    {item.value}
                    <span className="ml-2 text-[0.45em] font-semibold text-muted-foreground">{pct}%</span>
                  </p>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${TONES[item.tone].bg} transition-[width] duration-1000 ease-out motion-reduce:transition-none`}
                    style={{ width: ready ? `${pct}%` : "0%" }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function RankPanel({
  kicker,
  title,
  rows,
  tone,
  unit,
  ready,
}: {
  kicker: string;
  title: string;
  rows: WallRank[];
  tone: WallTone;
  unit: string;
  ready: boolean;
}) {
  const max = Math.max(...rows.map((row) => row.value), 1);
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  return (
    <section aria-label={title} className={`${panel} lg:row-span-2`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div className="min-w-0">
          <p className={`${eyebrow} text-primary`}>{kicker}</p>
          <h3 className={`mt-1 truncate ${panelTitle}`}>{title}</h3>
        </div>
        <p className="text-[clamp(0.75rem,0.8vw,1.0625rem)] font-medium tabular-nums text-muted-foreground">
          {total} {unit}
        </p>
      </div>
      <ul className="mt-[clamp(1rem,2.4vh,2rem)] flex min-h-0 flex-1 flex-col gap-[clamp(0.875rem,2.6vh,2.25rem)]">
        {rows.map((row, index) => (
          <li key={row.label} className="min-w-0">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
              <p className="min-w-0 truncate text-[clamp(0.875rem,1vw,1.375rem)] font-semibold text-foreground">
                <span className="mr-2.5 text-[0.8em] font-medium tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {row.label}
              </p>
              <p className="text-[clamp(1.125rem,1.5vw,2.125rem)] leading-none font-bold tabular-nums text-foreground">
                {row.value}
              </p>
            </div>
            <div className="mt-2 h-[clamp(0.375rem,0.9vh,0.75rem)] overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${TONES[tone].bg} transition-[width] duration-1000 ease-out motion-reduce:transition-none`}
                style={{ width: ready ? `${Math.max((row.value / max) * 100, 1.5)}%` : "0%", transitionDelay: `${index * 70}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MaintenanceSlide() {
  const ready = useReady();
  const [onTime, dueSoon, late] = ORDERS_BY_DEADLINE;
  const kpis = [
    { label: "OS atrasadas", value: String(late?.value ?? 0), note: `${share(late?.value ?? 0, OPEN_ORDERS)}% das OS · previsão vencida`, tone: "danger" as const },
    { label: "Vence em 1 dia", value: String(dueSoon?.value ?? 0), note: `${share(dueSoon?.value ?? 0, OPEN_ORDERS)}% das OS · atenção imediata`, tone: "warm" as const },
    { label: "No prazo", value: String(onTime?.value ?? 0), note: `${share(onTime?.value ?? 0, OPEN_ORDERS)}% das OS · previsão regular`, tone: "success" as const },
    { label: "Atraso médio", value: `${AVERAGE_DELAY_DAYS} dias`, note: "somente OS atrasadas", tone: "direct" as const },
  ];
  const kpiCard = "min-w-0 rounded-2xl border border-border bg-card p-[clamp(1rem,1.25vw,1.75rem)]";
  const kpiValue = "mt-[clamp(0.375rem,1vh,0.875rem)] text-[clamp(2.25rem,3.3vw,4.75rem)] leading-none font-bold tracking-[-0.035em] tabular-nums";
  const kpiNote = "mt-2 truncate text-[clamp(0.6875rem,0.75vw,1rem)] text-muted-foreground";

  return (
    <div className="flex min-h-0 flex-1 animate-in flex-col gap-[clamp(0.75rem,1vw,1.25rem)] duration-500 fade-in motion-reduce:animate-none">
      <section aria-label="Indicadores" className="grid grid-cols-2 gap-[clamp(0.75rem,1vw,1.25rem)] lg:grid-cols-6">
        <article className={`${kpiCard} col-span-2`}>
          <h3 className={`${eyebrow} text-muted-foreground`}>OS abertas</h3>
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-[clamp(1rem,1.6vw,2.5rem)]">
            <p className={`${kpiValue} text-foreground`}>{OPEN_ORDERS}</p>
            <div className="min-w-0 pb-1">
              <div
                role="img"
                aria-label={ORDERS_BY_DEADLINE.map((item) => `${item.label}: ${item.value}`).join(", ")}
                className="flex h-[clamp(0.5rem,1.1vh,0.875rem)] gap-1 overflow-hidden rounded-full"
              >
                {ORDERS_BY_DEADLINE.map((item) => (
                  <span
                    key={item.label}
                    className={`h-full rounded-full ${TONES[item.tone].bg} transition-[flex-grow] duration-1000 ease-out motion-reduce:transition-none`}
                    style={{ flexGrow: ready ? item.value : 1, flexBasis: 0 }}
                  />
                ))}
              </div>
              <p className={kpiNote}>Total acompanhado, por situação do prazo</p>
            </div>
          </div>
        </article>
        {kpis.map((kpi) => (
          <article key={kpi.label} className={kpiCard}>
            <h3 className={`flex items-center gap-2 ${eyebrow} text-muted-foreground`}>
              <span className={`size-2 shrink-0 rounded-full ${TONES[kpi.tone].bg}`} aria-hidden="true" />
              <span className="truncate">{kpi.label}</span>
            </h3>
            <p className={`${kpiValue} ${TONES[kpi.tone].text}`}>{kpi.value}</p>
            <p className={kpiNote}>{kpi.note}</p>
          </article>
        ))}
      </section>

      <div className="grid min-h-0 flex-1 gap-[clamp(0.75rem,1vw,1.25rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)] lg:grid-rows-2">
        <DonutPanel kicker="Origem" title="OS abertas por tipo" segments={ORDERS_BY_TYPE} ready={ready} />
        <RankPanel kicker="Diagnóstico" title="Classificação das OS" rows={ORDERS_BY_CLASSIFICATION} tone="info" unit="OS" ready={ready} />
        <RankPanel kicker="Criticidade" title="Clientes com OS atrasada" rows={LATE_ORDERS_BY_CLIENT} tone="danger" unit="OS atrasadas" ready={ready} />
        <DonutPanel kicker="Frota" title="OS abertas por veículo" segments={ORDERS_BY_VEHICLE} ready={ready} />
      </div>
    </div>
  );
}

export function WorkshopWallboard() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = WALL_SLIDES.length;
  const go = (index: number) => setSlide(((index % count) + count) % count);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setSlide((current) => (current + 1) % count), WALL_SLIDE_SECONDS * 1000);
    return () => clearTimeout(id);
  }, [playing, slide, count]);

  const slideName = WALL_SLIDES[slide] ?? "";

  return (
    <main className="wallboard flex min-h-dvh flex-col gap-[clamp(0.75rem,1vw,1.25rem)] bg-background p-[clamp(1rem,1.4vw,2rem)] text-foreground lg:h-dvh lg:overflow-hidden">
      <header className="grid grid-cols-[minmax(0,1fr)] items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <p className={`flex items-center gap-2 ${eyebrow} text-primary`}>
            <span className="size-2 shrink-0 animate-pulse rounded-full bg-status-success-dot motion-reduce:animate-none" aria-hidden="true" />
            Dashboard · Manutenção
          </p>
          <h1 className="mt-1 truncate text-[clamp(1.5rem,2.3vw,3.25rem)] leading-tight font-bold tracking-[-0.025em] text-foreground">
            Inteligência da oficina
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-[clamp(1rem,1.6vw,2.5rem)] gap-y-3">
          <div className="hidden text-right xl:block">
            <p className="text-[clamp(0.8125rem,0.85vw,1.125rem)] font-semibold text-foreground">Administrador Dellmar</p>
            <p className={`${eyebrow} text-muted-foreground`}>Administrador</p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className={ghostButton}>
              Manutenção
            </button>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className={`${ghostButton} ${playing ? "" : "border-transparent bg-primary text-primary-foreground hover:bg-primary/90"}`}
            >
              {playing ? <Pause className="size-[1.1em]" /> : <Play className="size-[1.1em]" />}
              {playing ? "Fixar slide" : "Iniciar slides"}
            </button>
            <button type="button" className={ghostButton} aria-label="Sair">
              <LogOut className="size-[1.1em]" />
            </button>
          </div>
          <Clock />
        </div>
      </header>

      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-x-4 gap-y-1 border-t border-border pt-[clamp(0.75rem,1vw,1.25rem)] lg:grid-cols-[auto_minmax(0,1fr)_auto]">
        <p className="text-[clamp(2rem,2.8vw,4rem)] leading-none font-bold tracking-[-0.04em] tabular-nums text-muted-foreground/50" aria-hidden="true">
          {String(slide + 1).padStart(2, "0")}
        </p>
        <div className="min-w-0">
          <p className={`${eyebrow} text-muted-foreground`}>{slideName}</p>
          <h2 className="truncate text-[clamp(1.125rem,1.55vw,2.25rem)] font-bold tracking-tight text-foreground">
            {slide === 0 ? "Produtividade e disponibilidade da frota" : slide === 1 ? "Ordens abertas, prazos e criticidade" : slideName}
          </h2>
        </div>
        <p className="col-span-2 text-[clamp(0.6875rem,0.72vw,0.9375rem)] text-muted-foreground lg:col-span-1">
          Fonte atualizada em <span className="font-semibold tabular-nums text-foreground">{WALL_UPDATED_AT}</span>
        </p>
      </div>

      {slide === 0 ? (
        <PerformanceWallSlide key={slide} />
      ) : slide === 1 ? (
        <MaintenanceSlide key={slide} />
      ) : (
        <section
          key={slide}
          className="flex min-h-64 flex-1 animate-in flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card text-center duration-500 fade-in motion-reduce:animate-none"
        >
          <p className={panelTitle}>{slideName}</p>
          <p className="mt-2 text-[clamp(0.8125rem,0.85vw,1.125rem)] text-muted-foreground">
            Este slide ainda não faz parte desta visualização.
          </p>
        </section>
      )}

      <footer className="grid grid-cols-[minmax(0,1fr)] items-center gap-3 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(slide - 1)} aria-label="Slide anterior" className={`${ghostButton} px-0 aspect-square justify-center`}>
            <ChevronLeft className="size-[1.2em]" />
          </button>
          <div className="flex items-center gap-1.5" role="group" aria-label="Slides">
            {WALL_SLIDES.map((name, index) => (
              <button
                key={name}
                type="button"
                onClick={() => setSlide(index)}
                aria-label={`Ir para o slide ${index + 1}: ${name}`}
                aria-current={index === slide ? "true" : undefined}
                className="flex h-6 items-center"
              >
                <span
                  className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                    index === slide ? "w-[clamp(2.5rem,4vw,6rem)] bg-muted" : "w-4 bg-muted hover:bg-muted-foreground/50"
                  }`}
                >
                  {index === slide ? (
                    <span
                      key={`${slide}-${playing}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-primary"
                      style={
                        playing
                          ? { animation: `wall-progress ${WALL_SLIDE_SECONDS}s linear forwards` }
                          : { width: "100%" }
                      }
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(slide + 1)} aria-label="Próximo slide" className={`${ghostButton} px-0 aspect-square justify-center`}>
            <ChevronRight className="size-[1.2em]" />
          </button>
        </div>
        <p className="min-w-0 truncate text-[clamp(0.75rem,0.8vw,1.0625rem)] font-semibold text-foreground" aria-live="polite">
          Slide {slide + 1} de {count} · {slideName}
          <span className="ml-2 font-medium text-muted-foreground">
            {playing ? `troca a cada ${WALL_SLIDE_SECONDS} segundos` : "slide fixado"}
          </span>
        </p>
        <p className="text-[clamp(0.6875rem,0.72vw,0.9375rem)] text-muted-foreground">
          Atualização automática dos dados a cada 5 minutos
        </p>
      </footer>
    </main>
  );
}
