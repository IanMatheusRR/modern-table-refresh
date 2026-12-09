import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Pause,
  Play,
  Truck,
  Wrench,
  MapPin,
  Clock3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RegionalFleetMap } from "@/components/RegionalFleetMap";
import { nextRegion, REGIONS, REGION_SECONDS, SOUTHEAST_LOCATIONS } from "@/data/regional-fleet";

const statuses = [
  {
    label: "Ociosidade",
    note: "Sem programação",
    value: 0,
    icon: Truck,
    tone: "text-muted-foreground",
  },
  {
    label: "Programados",
    note: "Para carregar",
    value: 0,
    icon: CalendarClock,
    tone: "text-status-direct-fg",
  },
  {
    label: "Em viagem",
    note: "Manifesto em trânsito",
    value: 35,
    icon: Truck,
    tone: "text-status-info-fg",
  },
  {
    label: "Carregando",
    note: "No cliente de origem",
    value: 0,
    icon: ArrowUpFromLine,
    tone: "text-detail-warm-fg",
  },
  {
    label: "Descarregando",
    note: "No cliente de destino",
    value: 12,
    icon: ArrowDownToLine,
    tone: "text-status-success-fg",
  },
  {
    label: "Em manutenção",
    note: "Com OS aberta",
    value: 41,
    icon: Wrench,
    tone: "text-status-danger-fg",
  },
];
export function RegionalFleetWallboard() {
  const [index, setIndex] = useState(2);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [seconds, setSeconds] = useState(REGION_SECONDS);
  const [fullscreen, setFullscreen] = useState(false);
  const [clock, setClock] = useState("");
  const region = REGIONS[index] ?? REGIONS[2];
  const southeast = index === 2;
  const select = (i: number) => {
    setIndex(i);
    setElapsed(0);
  };
  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "America/Sao_Paulo",
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, [playing]);
  useEffect(() => {
    if (elapsed >= seconds) {
      setIndex((v) => nextRegion(v));
      setElapsed(0);
    }
  }, [elapsed, seconds]);
  useEffect(() => {
    const change = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLSelectElement || event.target instanceof HTMLButtonElement)
        return;
      if (event.key === "ArrowRight") {
        setIndex((v) => nextRegion(v));
        setElapsed(0);
      }
      if (event.key === "ArrowLeft") {
        setIndex((v) => nextRegion(v, -1));
        setElapsed(0);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setFullscreen(Boolean(document.fullscreenElement));
    }
  };
  return (
    <main className="wallboard regional-wallboard bg-background text-foreground">
      <header className="regional-header">
        <div>
          <p className="regional-eyebrow text-muted-foreground">
            <span className="font-bold text-foreground">DELLMAR</span>
            <span className="h-1 w-1 rounded-full bg-primary" /> VISÃO REGIONAL DA FROTA
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-5">
            <h1 className="regional-title" key={region.name}>
              {region.name}
            </h1>
            <p className="text-muted-foreground">
              <strong className="text-foreground">
                {southeast ? "118 veículos" : "Sem dados disponíveis"}
              </strong>
              {southeast ? " na região" : ""}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden text-right sm:block">
            <p className="regional-eyebrow text-muted-foreground">VISUALIZAÇÃO DE REFERÊNCIA</p>
            <p className="mt-2 flex items-center justify-end gap-2 text-muted-foreground">
              <Clock3 className="size-4" />
              <span className="font-mono text-foreground">{clock || "—"}</span>
              <span>Brasília</span>
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Sair da tela cheia" : "Tela cheia"}
            title={fullscreen ? "Sair da tela cheia" : "Tela cheia"}
          >
            {fullscreen ? <Minimize /> : <Maximize />}
          </Button>
        </div>
      </header>
      <section className="regional-kpis" aria-label="Situação dos veículos">
        {statuses.map((s) => (
          <article key={s.label} className="regional-kpi border border-border bg-card">
            <div className={`flex items-center justify-between ${s.tone}`}>
              <s.icon className="size-5" />
              <span className="regional-kpi-number tabular-nums">{southeast ? s.value : "—"}</span>
            </div>
            <h2 className="mt-3 font-semibold">{s.label}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>
          </article>
        ))}
      </section>
      <div className="regional-body">
        <section className="regional-map-panel" aria-label="Distribuição geográfica">
          <div className="regional-map-heading">
            <p className="regional-eyebrow text-muted-foreground">DISTRIBUIÇÃO GEOGRÁFICA</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" /> Região em destaque
            </div>
          </div>
          <RegionalFleetMap index={index} />
        </section>
        <aside className="regional-locations border-l border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Concentração da frota</h2>
            <MapPin className="size-5 text-primary" />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Veículos por localização</p>
          {southeast ? (
            <ol className="regional-location-list">
              {SOUTHEAST_LOCATIONS.map((l, i) => (
                <li key={l.name} className="border-b border-border py-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium">{l.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{l.state}</p>
                    </div>
                    <strong className="text-2xl tabular-nums">{l.count}</strong>
                  </div>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${(l.count / 118) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="flex flex-1 items-center justify-center py-12 text-center text-muted-foreground">
              Nenhuma leitura informada
              <br />
              para esta região.
            </div>
          )}
          <div className="mt-auto pt-5">
            <p className="text-sm text-detail-warm-fg">
              {southeast ? "30 veículos com situação a verificar" : "Aguardando dados da região"}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {southeast
                ? "Os indicadores refletem as informações da referência enviada."
                : "Dados operacionais não fornecidos."}
            </p>
          </div>
        </aside>
      </div>
      <footer className="regional-footer border-t border-border">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => select(nextRegion(index, -1))}
            aria-label="Região anterior"
          >
            <ChevronLeft />
          </Button>
          <nav className="regional-region-nav" aria-label="Regiões do Brasil">
            {REGIONS.map((r, i) => (
              <Button
                key={r.name}
                variant={i === index ? "default" : "ghost"}
                aria-current={i === index ? "true" : undefined}
                onClick={() => select(i)}
              >
                {r.name}
              </Button>
            ))}
          </nav>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => select(nextRegion(index))}
            aria-label="Próxima região"
          >
            <ChevronRight />
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pausar alternância" : "Retomar alternância"}
            title={playing ? "Pausar alternância" : "Retomar alternância"}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            Intervalo
            <select
              aria-label="Intervalo de alternância"
              className="h-9 rounded-md border border-input bg-background px-2 text-sm text-foreground"
              value={seconds}
              onChange={(e) => {
                setSeconds(Number(e.target.value));
                setElapsed(0);
              }}
            >
              <option value="15">15 s</option>
              <option value="20">20 s</option>
              <option value="30">30 s</option>
            </select>
          </label>
          <span className="font-mono text-sm text-muted-foreground">
            0{index + 1} <span className="text-border">/</span> 05
          </span>
        </div>
        <div
          className="regional-progress bg-primary"
          style={{ width: `${(elapsed / seconds) * 100}%` }}
        />
      </footer>
    </main>
  );
}
