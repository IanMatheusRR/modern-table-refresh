export type WallTone = "info" | "danger" | "warm" | "success" | "direct" | "neutral";

export interface WallSegment {
  label: string;
  value: number;
  tone: WallTone;
}

export interface WallRank {
  label: string;
  value: number;
}

export const WALL_SLIDES = [
  "Índice de desempenho",
  "Controle de manutenção",
  "Movimentação de peças",
  "Custo por km",
] as const;

export const WALL_SLIDE_SECONDS = 20;
export const WALL_UPDATED_AT = "04/12/2026 15:28:09";

export const WALL_DAILY_TARGET = 35;

export const WALL_FLEET_AVAILABILITY = [
  { date: "01/12", cavalos: 128, carretas: 240 },
  { date: "02/12", cavalos: 128, carretas: 240 },
  { date: "03/12", cavalos: 126, carretas: 235 },
  { date: "04/12", cavalos: 125, carretas: 232 },
];

export const WALL_SECTOR_CLOSINGS = [
  { label: "Mecânica", value: 55 },
  { label: "Borracharia", value: 19 },
  { label: "Elétrica", value: 19 },
  { label: "Calibração", value: 15 },
  { label: "Funilaria", value: 7 },
  { label: "Lavador", value: 4 },
  { label: "Solda", value: 4 },
  { label: "Alinhamento", value: 2 },
];

export const WALL_DAILY_CLOSED = [
  { date: "01/12", value: 27 },
  { date: "02/12", value: 36 },
  { date: "03/12", value: 0 },
  { date: "04/12", value: 19 },
];

export const OPEN_ORDERS = 100;
export const AVERAGE_DELAY_DAYS = 3;

export const ORDERS_BY_DEADLINE: WallSegment[] = [
  { label: "No prazo", value: 84, tone: "success" },
  { label: "Vence em 1 dia", value: 10, tone: "warm" },
  { label: "Atrasadas", value: 6, tone: "danger" },
];

export const ORDERS_BY_TYPE: WallSegment[] = [
  { label: "Interna", value: 79, tone: "warm" },
  { label: "Externa", value: 21, tone: "neutral" },
];

export const ORDERS_BY_VEHICLE: WallSegment[] = [
  { label: "Cavalo", value: 64, tone: "info" },
  { label: "Carreta", value: 36, tone: "direct" },
];

export const ORDERS_BY_CLASSIFICATION: WallRank[] = [
  { label: "Manutenção · Corretiva", value: 75 },
  { label: "Manutenção · Sinistro", value: 19 },
  { label: "Manutenção · Socorro", value: 3 },
  { label: "Manutenção · Borracharia", value: 2 },
  { label: "Retorno de serviço", value: 1 },
];

export const LATE_ORDERS_BY_CLIENT: WallRank[] = [
  { label: "Sem cliente informado", value: 4 },
  { label: "Lima Comércio", value: 1 },
  { label: "Novelis", value: 1 },
];

/** Participação de um valor no total, em pontos percentuais inteiros. */
export function share(value: number, total: number): number {
  return total > 0 ? Math.round((value / total) * 100) : 0;
}
