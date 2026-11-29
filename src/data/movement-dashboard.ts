export interface CostPoint {
  isoDate: string;
  label: string;
  stock: number;
  direct: number;
}

export interface RankingItem {
  name: string;
  description: string;
  value: number;
}

export type CostGrouping = "day" | "week" | "month";

export const DAILY_COSTS: CostPoint[] = [
  { isoDate: "2026-11-01", label: "01/11", stock: 12000, direct: 0 },
  { isoDate: "2026-11-02", label: "02/11", stock: 48000, direct: 65000 },
  { isoDate: "2026-11-03", label: "03/11", stock: 88000, direct: 78000 },
  { isoDate: "2026-11-04", label: "04/11", stock: 68000, direct: 103000 },
  { isoDate: "2026-11-05", label: "05/11", stock: 45000, direct: 0 },
  { isoDate: "2026-11-06", label: "06/11", stock: 85000, direct: 20000 },
  { isoDate: "2026-11-07", label: "07/11", stock: 52000, direct: 0 },
  { isoDate: "2026-11-08", label: "08/11", stock: 15000, direct: 8000 },
  { isoDate: "2026-11-09", label: "09/11", stock: 105000, direct: 35000 },
  { isoDate: "2026-11-10", label: "10/11", stock: 80000, direct: 18000 },
  { isoDate: "2026-11-11", label: "11/11", stock: 100000, direct: 45000 },
  { isoDate: "2026-11-12", label: "12/11", stock: 102000, direct: 10000 },
  { isoDate: "2026-11-13", label: "13/11", stock: 45000, direct: 230000 },
  { isoDate: "2026-11-14", label: "14/11", stock: 25000, direct: 55000 },
  { isoDate: "2026-11-15", label: "15/11", stock: 12000, direct: 0 },
  { isoDate: "2026-11-16", label: "16/11", stock: 150000, direct: 75000 },
  { isoDate: "2026-11-17", label: "17/11", stock: 65000, direct: 25000 },
  { isoDate: "2026-11-18", label: "18/11", stock: 90000, direct: 15000 },
  { isoDate: "2026-11-19", label: "19/11", stock: 85000, direct: 80000 },
  { isoDate: "2026-11-20", label: "20/11", stock: 55000, direct: 35000 },
  { isoDate: "2026-11-21", label: "21/11", stock: 30000, direct: 0 },
  { isoDate: "2026-11-22", label: "22/11", stock: 15000, direct: 0 },
  { isoDate: "2026-11-23", label: "23/11", stock: 62000, direct: 1000 },
  { isoDate: "2026-11-24", label: "24/11", stock: 52000, direct: 8000 },
  { isoDate: "2026-11-25", label: "25/11", stock: 105000, direct: 50000 },
  { isoDate: "2026-11-26", label: "26/11", stock: 42000, direct: 15000 },
];

export const TOP_SERVICE_ORDERS: RankingItem[] = [
  { name: "OS 41696", description: "41 movimentações", value: 66705.25 },
  { name: "OS 40994", description: "40 movimentações", value: 53611.76 },
  { name: "OS 40924", description: "32 movimentações", value: 51258.36 },
  { name: "OS 40311", description: "1 movimentação", value: 41195 },
  { name: "OS 41888", description: "22 movimentações", value: 32011.76 },
  { name: "OS 41738", description: "7 movimentações", value: 28998.48 },
  { name: "OS 40745", description: "2 movimentações", value: 26192.04 },
  { name: "OS 42402", description: "9 movimentações", value: 22871.61 },
  { name: "OS 42449", description: "2 movimentações", value: 18536.43 },
  { name: "OS 42529", description: "1 movimentação", value: 16500 },
];

export const TOP_PLATES: RankingItem[] = [
  { name: "RQM3A30", description: "41 movimentações", value: 66705.25 },
  { name: "SGE4I60", description: "45 movimentações", value: 61502.54 },
  { name: "SGF7H68", description: "32 movimentações", value: 51258.36 },
  { name: "SFW0H59", description: "19 movimentações", value: 50415.48 },
  { name: "QRJ8H43", description: "1 movimentação", value: 41195 },
  { name: "SFT3C18", description: "26 movimentações", value: 37015.11 },
  { name: "RQM4D96", description: "13 movimentações", value: 36651.09 },
  { name: "SFX0E40", description: "13 movimentações", value: 36248.48 },
  { name: "SFS2D20", description: "17 movimentações", value: 34899.58 },
  { name: "RBE9C30", description: "21 movimentações", value: 33643.66 },
];

export const TOP_ITEMS: RankingItem[] = [
  {
    name: "11009 · DIESEL S10 INTERNO (BOMBA ES)",
    description: "128.625,717 unidades · R$ 6,18 / un. em média",
    value: 794771.17,
  },
  {
    name: "10009 · SERV. MAO DE OBRA",
    description: "93 unidades · R$ 2.517,16 / un. em média",
    value: 234095.88,
  },
  {
    name: "262 · PNEU GOODYEAR KMAX S NOVO 295 LISO",
    description: "149 unidades · R$ 1.467,47 / un. em média",
    value: 218652.78,
  },
  {
    name: "10948 · PNEU PIRELLI 295 LISO (R02PYS)",
    description: "70 unidades · R$ 1.827,84 / un. em média",
    value: 127948.8,
  },
  {
    name: "11010 · DIESEL S10 INTERNO (BOMBA SP)",
    description: "14.489,133 unidades · R$ 5,48 / un. em média",
    value: 79357.49,
  },
  {
    name: "17893 · COMANDO VALVULA MOTOR XF BLUE",
    description: "2 unidades · R$ 15.263,92 / un. em média",
    value: 30527.84,
  },
  {
    name: "9595 · SERV. MECANICO",
    description: "14 unidades · R$ 1.765,61 / un. em média",
    value: 24718.5,
  },
  {
    name: "3708 · PNEU PIRELLI 295 BORRACHUDO (R02PYD)",
    description: "12 unidades · R$ 1.948,65 / un. em média",
    value: 23383.84,
  },
  {
    name: "12479 · UNIDADE ELETRONICA",
    description: "2 unidades · R$ 11.197,78 / un. em média",
    value: 22395.56,
  },
  {
    name: "3440 · BATERIA 225 AMP BASE L/E A BASE DE TROCA",
    description: "14 unidades · R$ 1.490,18 / un. em média",
    value: 20862.58,
  },
];

export interface OutsideRadiusOrder {
  plate: string;
  state: string;
  serviceOrder: string;
  serviceType: "Interna";
  vehicleType: "Carreta" | "Cavalo";
  relatedPlate: string;
  distance: number;
  description: string;
  lastPosition: string;
  openedAt: string | null;
}

export const OUTSIDE_RADIUS_ORDERS: OutsideRadiusOrder[] = [
  {
    plate: "SGG2F95",
    state: "PR",
    serviceOrder: "42889",
    serviceType: "Interna",
    vehicleType: "Carreta",
    relatedPlate: "SJU4D87",
    distance: 1126.1,
    description:
      "VAZAMENTO DE AR // VERIF. LONA DE FREIO // VERIF. FAIXA REFLETIVA // LANTERNA TRASEIRA — PROBLEMA DE REQUISIÇÃO",
    lastPosition: "28/11/2026 às 23:42",
    openedAt: null,
  },
  {
    plate: "SGG2F94",
    state: "MG",
    serviceOrder: "42965",
    serviceType: "Interna",
    vehicleType: "Carreta",
    relatedPlate: "RQT2A04",
    distance: 641.1,
    description: "VERIF. PARALAMA L.D 1 E 2 EIXO — PROBLEMA DE REQUISIÇÃO",
    lastPosition: "28/11/2026 às 23:42",
    openedAt: null,
  },
  {
    plate: "RQR4J71",
    state: "ES",
    serviceOrder: "42931",
    serviceType: "Interna",
    vehicleType: "Carreta",
    relatedPlate: "RDC1F43",
    distance: 59.1,
    description: "ELÉTRICA GERAL — PROBLEMA DE REQUISIÇÃO E FALTA DE SALDO",
    lastPosition: "28/11/2026 às 23:42",
    openedAt: null,
  },
  {
    plate: "RQM3A30",
    state: "SP",
    serviceOrder: "41696",
    serviceType: "Interna",
    vehicleType: "Cavalo",
    relatedPlate: "RQM3A30",
    distance: 42.8,
    description: "REVISÃO DO SISTEMA DE FREIOS E SUBSTITUIÇÃO DE COMPONENTES",
    lastPosition: "28/11/2026 às 23:38",
    openedAt: "27/11/2026 às 08:15",
  },
  {
    plate: "SGE4I60",
    state: "RJ",
    serviceOrder: "40994",
    serviceType: "Interna",
    vehicleType: "Carreta",
    relatedPlate: "STU2B18",
    distance: 31.6,
    description: "VERIFICAÇÃO DE LANTERNAGEM E FAIXAS REFLETIVAS",
    lastPosition: "28/11/2026 às 23:35",
    openedAt: "26/11/2026 às 14:20",
  },
  {
    plate: "SGF7H68",
    state: "BA",
    serviceOrder: "40924",
    serviceType: "Interna",
    vehicleType: "Cavalo",
    relatedPlate: "SGF7H68",
    distance: 24.2,
    description: "MANUTENÇÃO CORRETIVA NO SISTEMA ELÉTRICO",
    lastPosition: "28/11/2026 às 23:31",
    openedAt: "26/11/2026 às 09:05",
  },
  {
    plate: "SFW0H59",
    state: "PE",
    serviceOrder: "41888",
    serviceType: "Interna",
    vehicleType: "Carreta",
    relatedPlate: "QWE8D22",
    distance: 18.7,
    description: "INSPEÇÃO DE PNEUS, SUSPENSÃO E LONAS DE FREIO",
    lastPosition: "28/11/2026 às 23:28",
    openedAt: "25/11/2026 às 16:40",
  },
  {
    plate: "RQM4D96",
    state: "CE",
    serviceOrder: "41738",
    serviceType: "Interna",
    vehicleType: "Cavalo",
    relatedPlate: "RQM4D96",
    distance: 12.4,
    description: "VERIFICAÇÃO DE VAZAMENTO DE AR E REPARO NA TUBULAÇÃO",
    lastPosition: "28/11/2026 às 23:19",
    openedAt: "25/11/2026 às 11:10",
  },
  {
    plate: "SFX0E40",
    state: "GO",
    serviceOrder: "42402",
    serviceType: "Interna",
    vehicleType: "Carreta",
    relatedPlate: "RTY6C91",
    distance: 8.3,
    description: "REPARO NA LANTERNA TRASEIRA E REVISÃO DA INSTALAÇÃO",
    lastPosition: "28/11/2026 às 23:12",
    openedAt: "24/11/2026 às 10:30",
  },
];

export const TOTAL_MOVED = 3470245.21;

const stockMoved = DAILY_COSTS.reduce((total, point) => total + point.stock, 0);
const directMoved = DAILY_COSTS.reduce((total, point) => total + point.direct, 0);

export const COMPOSITION = [
  { key: "entries", name: "Entradas", value: TOTAL_MOVED - stockMoved - directMoved },
  { key: "stock", name: "Saídas", value: stockMoved },
  { key: "direct", name: "Aplicações diretas", value: directMoved },
];

function padDay(day: number) {
  return String(day).padStart(2, "0");
}

export function groupCosts(points: CostPoint[], grouping: CostGrouping): CostPoint[] {
  if (grouping === "day") return points;

  const groups = new Map<string, CostPoint>();

  for (const point of points) {
    const day = Number(point.isoDate.slice(-2));
    const weekStart = 1 + Math.floor((day - 1) / 7) * 7;
    const key =
      grouping === "month"
        ? point.isoDate.slice(0, 7)
        : `${point.isoDate.slice(0, 8)}${padDay(weekStart)}`;
    const label =
      grouping === "month"
        ? "Novembro de 2026"
        : `${padDay(weekStart)}–${padDay(Math.min(weekStart + 6, 26))}/11`;
    const current = groups.get(key);

    if (current) {
      current.stock += point.stock;
      current.direct += point.direct;
    } else {
      groups.set(key, { isoDate: key, label, stock: point.stock, direct: point.direct });
    }
  }

  return Array.from(groups.values());
}
