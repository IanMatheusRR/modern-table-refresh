export interface DailyAvailabilityPoint {
  date: string;
  cavalos: number;
  carretas: number;
  cavalosPct: number;
  carretasPct: number;
}

export interface SectorClosing {
  sector: string;
  count: number;
}

export interface DailyClosedOrder {
  date: string;
  count: number;
  dayType: "weekday" | "saturday" | "sunday";
}

export interface ClosedOrderRow {
  id: string;
  vehicle: string;
  osNumber: string;
  driver: string;
  fleetType: "Cavalo" | "Carreta";
  orderType: "Corretiva" | "Borracharia" | "Preventiva";
  classification: string;
  request: string;
  sector: string;
}

export const DAILY_AVAILABILITY: DailyAvailabilityPoint[] = [
  { date: "01/11", cavalos: 112, carretas: 233, cavalosPct: 87.5, carretasPct: 89.6 },
  { date: "02/11", cavalos: 112, carretas: 237, cavalosPct: 87.5, carretasPct: 91.2 },
  { date: "03/11", cavalos: 112, carretas: 236, cavalosPct: 87.5, carretasPct: 90.8 },
  { date: "04/11", cavalos: 115, carretas: 236, cavalosPct: 89.8, carretasPct: 90.8 },
  { date: "05/11", cavalos: 114, carretas: 237, cavalosPct: 89.1, carretasPct: 91.2 },
  { date: "06/11", cavalos: 120, carretas: 241, cavalosPct: 93.8, carretasPct: 92.7 },
  { date: "07/11", cavalos: 123, carretas: 243, cavalosPct: 96.1, carretasPct: 93.5 },
  { date: "08/11", cavalos: 123, carretas: 242, cavalosPct: 96.1, carretasPct: 93.1 },
  { date: "09/11", cavalos: 122, carretas: 241, cavalosPct: 95.3, carretasPct: 92.7 },
  { date: "10/11", cavalos: 122, carretas: 240, cavalosPct: 95.3, carretasPct: 92.3 },
  { date: "11/11", cavalos: 124, carretas: 242, cavalosPct: 96.9, carretasPct: 93.1 },
  { date: "12/11", cavalos: 123, carretas: 246, cavalosPct: 96.1, carretasPct: 94.6 },
  { date: "13/11", cavalos: 129, carretas: 250, cavalosPct: 96.3, carretasPct: 95.4 },
  { date: "14/11", cavalos: 129, carretas: 250, cavalosPct: 96.3, carretasPct: 95.4 },
  { date: "15/11", cavalos: 129, carretas: 249, cavalosPct: 96.3, carretasPct: 95.0 },
  { date: "16/11", cavalos: 118, carretas: 249, cavalosPct: 88.1, carretasPct: 95.0 },
  { date: "17/11", cavalos: 120, carretas: 249, cavalosPct: 89.6, carretasPct: 95.0 },
  { date: "18/11", cavalos: 120, carretas: 247, cavalosPct: 89.6, carretasPct: 94.3 },
  { date: "19/11", cavalos: 121, carretas: 251, cavalosPct: 90.3, carretasPct: 95.8 },
  { date: "20/11", cavalos: 120, carretas: 251, cavalosPct: 89.6, carretasPct: 95.8 },
  { date: "21/11", cavalos: 120, carretas: 250, cavalosPct: 89.6, carretasPct: 95.4 },
  { date: "22/11", cavalos: 120, carretas: 250, cavalosPct: 89.6, carretasPct: 95.4 },
  { date: "23/11", cavalos: 119, carretas: 244, cavalosPct: 88.8, carretasPct: 93.1 },
  { date: "24/11", cavalos: 118, carretas: 242, cavalosPct: 88.1, carretasPct: 92.4 },
  { date: "25/11", cavalos: 118, carretas: 240, cavalosPct: 88.1, carretasPct: 91.6 },
  { date: "26/11", cavalos: 121, carretas: 239, cavalosPct: 90.3, carretasPct: 91.2 },
  { date: "27/11", cavalos: 135, carretas: 248, cavalosPct: 92.5, carretasPct: 93.2 },
  { date: "28/11", cavalos: 137, carretas: 250, cavalosPct: 93.8, carretasPct: 94.0 },
  { date: "29/11", cavalos: 137, carretas: 250, cavalosPct: 93.8, carretasPct: 94.0 },
  { date: "30/11", cavalos: 138, carretas: 253, cavalosPct: 90.3, carretasPct: 90.3 },
];

export const SECTOR_CLOSINGS: SectorClosing[] = [
  { sector: "MECANICA", count: 371 },
  { sector: "BORRACHARIA", count: 140 },
  { sector: "ELETRICA", count: 131 },
  { sector: "FUNILARIA", count: 33 },
  { sector: "LAVADOR", count: 22 },
  { sector: "SOLDA", count: 13 },
  { sector: "ALMOXARIFADO", count: 1 },
  { sector: "MANUTENCAO", count: 1 },
];

export const DAILY_CLOSED_ORDERS: DailyClosedOrder[] = [
  { date: "01/11", count: 0, dayType: "sunday" },
  { date: "02/11", count: 17, dayType: "weekday" },
  { date: "03/11", count: 31, dayType: "weekday" },
  { date: "04/11", count: 27, dayType: "weekday" },
  { date: "05/11", count: 21, dayType: "weekday" },
  { date: "06/11", count: 29, dayType: "weekday" },
  { date: "07/11", count: 11, dayType: "saturday" },
  { date: "08/11", count: 0, dayType: "sunday" },
  { date: "09/11", count: 23, dayType: "weekday" },
  { date: "10/11", count: 17, dayType: "weekday" },
  { date: "11/11", count: 32, dayType: "weekday" },
  { date: "12/11", count: 26, dayType: "weekday" },
  { date: "13/11", count: 20, dayType: "weekday" },
  { date: "14/11", count: 12, dayType: "saturday" },
  { date: "15/11", count: 0, dayType: "sunday" },
  { date: "16/11", count: 24, dayType: "weekday" },
  { date: "17/11", count: 29, dayType: "weekday" },
  { date: "18/11", count: 23, dayType: "weekday" },
  { date: "19/11", count: 25, dayType: "weekday" },
  { date: "20/11", count: 7, dayType: "weekday" },
  { date: "21/11", count: 8, dayType: "saturday" },
  { date: "22/11", count: 0, dayType: "sunday" },
  { date: "23/11", count: 20, dayType: "weekday" },
  { date: "24/11", count: 24, dayType: "weekday" },
  { date: "25/11", count: 31, dayType: "weekday" },
  { date: "26/11", count: 26, dayType: "weekday" },
  { date: "27/11", count: 41, dayType: "weekday" },
  { date: "28/11", count: 20, dayType: "saturday" },
  { date: "29/11", count: 0, dayType: "sunday" },
  { date: "30/11", count: 21, dayType: "weekday" },
];

export const CLOSED_ORDER_ROWS: ClosedOrderRow[] = [
  { id: "43099", vehicle: "RBF2B44", osNumber: "43099", driver: "ANDRE LUIZ MOREIRA BARRETO", fleetType: "Carreta", orderType: "Borracharia", classification: "MANUTENCAO - BORRACHARIA", request: "SERV BORRACHARIA", sector: "BORRACHARIA" },
  { id: "43094", vehicle: "TOG5B92", osNumber: "43094", driver: "MICHAEL DE SOUZA BRUM", fleetType: "Cavalo", orderType: "Borracharia", classification: "MANUTENCAO - BORRACHARIA", request: "SERV BORRACHARIA // CALIBRAGEM", sector: "BORRACHARIA" },
  { id: "43091", vehicle: "SGI9I35", osNumber: "43091", driver: "ITALO VILELA CERQUEIRA", fleetType: "Cavalo", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "VERIF BATERIA // VERIF TOMADA 12V // VERIF AR CONDICIONADO", sector: "ELETRICA" },
  { id: "43101", vehicle: "RBF2B44", osNumber: "43101", driver: "ANDRE LUIZ MOREIRA BARRETO", fleetType: "Carreta", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "VERIF ESTOJO DA RODA", sector: "MECANICA" },
  { id: "37318", vehicle: "QRM7B99", osNumber: "37318", driver: "TIAGO HENRIQUE DE OLIVEIRA VIEIRA", fleetType: "Carreta", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "VERIF. LONA SIDER // VERIF FREIO", sector: "MECANICA" },
  { id: "43092", vehicle: "SGF7A23", osNumber: "43092", driver: "ITALO VILELA CERQUEIRA", fleetType: "Carreta", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "VERIF LUZ DA COZINHA", sector: "ELETRICA" },
  { id: "42969", vehicle: "RQM0A83", osNumber: "42969", driver: "JOSE MARIA DE LIMA", fleetType: "Cavalo", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "VERIF SETA L.D // VERIF VALVULA APU", sector: "MECANICA • ELETRICA" },
  { id: "42386", vehicle: "QRH2C70", osNumber: "42386", driver: "SAVIO CECILIANO CABRAL", fleetType: "Cavalo", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "REPARO NO PARABRISA ENTRANDO AGUA // LANTERNAGEM // LUBRIFICACAO 5 RODA // ALINHAMENTO // REGULAGEM DE FREIO", sector: "MECANICA • FUNILARIA" },
  { id: "42965", vehicle: "RQT2A04", osNumber: "42965", driver: "ARTHUR FERREIRA FREITAS", fleetType: "Carreta", orderType: "Corretiva", classification: "MANUTENCAO - CORRETIVA", request: "VERIF PARALAMA L.D 1 E 2 EIXO - PROBLEMA DE REQUISICAO", sector: "FUNILARIA" },
];