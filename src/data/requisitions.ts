export type RqStatus = "BAIXADO" | "APROVADO" | "NÃO INFORMADO";
export type QuantityCheckStatus = "complete" | "partial" | "pending";

export interface RequisitionRow {
  id: string;
  rqCode: string;
  requester: string;
  createdAt: string;
  updatedAt: string;
  sector: string;
  branch: string;
  destinationType: string;
  destinationRef: string;
  requestedProductCode: string;
  requestedProductName: string;
  requestedUnitPrice: number;
  requestedQty: number;
  requestedUnit: string;
  rqStatus: RqStatus;
  poCode: string | null;
  poDate: string | null;
  poProductCode: string | null;
  poProductName: string | null;
  poUnitPrice: number | null;
  poQty: number | null;
  poUnit: string | null;
  checkStatus: QuantityCheckStatus;
  supplier: string | null;
}

export const REQUISITION_ROWS: RequisitionRow[] = [
  { id: "1", rqCode: "RQ 22518", requester: "JETRO.SILVA", createdAt: "19/11/2026", updatedAt: "24/11/2026, 08:36", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42789 · SFX0E30", requestedProductCode: "4143", requestedProductName: "AUTOMATICO MOTOR DE PARTIDA 24V DAF 480", requestedUnitPrice: 450, requestedQty: 1, requestedUnit: "UN", rqStatus: "BAIXADO", poCode: "PC 52175", poDate: "25/11/2026", poProductCode: "4143", poProductName: "AUTOMATICO MOTOR DE PARTIDA 24V DAF 480", poUnitPrice: 450, poQty: 1, poUnit: "UN", checkStatus: "complete", supplier: "ELETROTRUCK REPOSICAO AUTOMOTIVA LTDA" },
  { id: "2", rqCode: "RQ 22518", requester: "JETRO.SILVA", createdAt: "19/11/2026", updatedAt: "24/11/2026, 08:36", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42789 · SFX0E30", requestedProductCode: "16535", requestedProductName: "AUTOMATICO AUX MP 24V DAF 480", requestedUnitPrice: 450, requestedQty: 1, requestedUnit: "UN", rqStatus: "BAIXADO", poCode: "PC 52175", poDate: "25/11/2026", poProductCode: "16535", poProductName: "AUTOMATICO AUX MP 24V DAF 480", poUnitPrice: 450, poQty: 1, poUnit: "UN", checkStatus: "complete", supplier: "ELETROTRUCK REPOSICAO AUTOMOTIVA LTDA" },
  { id: "3", rqCode: "RQ 22517", requester: "JETRO.SILVA", createdAt: "19/11/2026", updatedAt: "19/11/2026, 15:21", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42709 · QRJ4G19", requestedProductCode: "21891", requestedProductName: "PARALAMA CABINE TRASEIRO DAF XF LD", requestedUnitPrice: 972.95, requestedQty: 1, requestedUnit: "UN", rqStatus: "BAIXADO", poCode: "PC 52075", poDate: "19/11/2026", poProductCode: "21891", poProductName: "PARALAMA CABINE TRASEIRO DAF XF LD", poUnitPrice: 972.95, poQty: 1, poUnit: "UN", checkStatus: "complete", supplier: "VITORIA CAMINHOES LTDA" },
  { id: "4", rqCode: "RQ 22517", requester: "JETRO.SILVA", createdAt: "19/11/2026", updatedAt: "19/11/2026, 15:21", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42709 · QRJ4G19", requestedProductCode: "21892", requestedProductName: "PARALAMA CABINE TRASEIRO DAF XF LE", requestedUnitPrice: 1008.32, requestedQty: 1, requestedUnit: "UN", rqStatus: "BAIXADO", poCode: "PC 52075", poDate: "19/11/2026", poProductCode: "21892", poProductName: "PARALAMA CABINE TRASEIRO DAF XF LE", poUnitPrice: 1008.32, poQty: 1, poUnit: "UN", checkStatus: "complete", supplier: "VITORIA CAMINHOES LTDA" },
  { id: "5", rqCode: "RQ 22516", requester: "MATHEUS.MIRANDA", createdAt: "19/11/2026", updatedAt: "23/11/2026, 11:27", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42738 · TIR8F65", requestedProductCode: "12504", requestedProductName: "FITA DUPLA FACE 10M", requestedUnitPrice: 42, requestedQty: 10, requestedUnit: "M", rqStatus: "NÃO INFORMADO", poCode: "PC 52060", poDate: "23/11/2026", poProductCode: "12504", poProductName: "FITA DUPLA FACE 10M", poUnitPrice: 42, poQty: 1, poUnit: "M", checkStatus: "partial", supplier: "PARAFUSOS VIANA LTDA" },
  { id: "6", rqCode: "RQ 22515", requester: "MATHEUS.MIRANDA", createdAt: "18/11/2026", updatedAt: "23/11/2026, 15:34", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42791 · QRD1154", requestedProductCode: "3875", requestedProductName: "VÁLVULA DE DESBLOQUEIO 3/2 VIAS 24V", requestedUnitPrice: 0, requestedQty: 2, requestedUnit: "UN", rqStatus: "APROVADO", poCode: null, poDate: null, poProductCode: null, poProductName: null, poUnitPrice: null, poQty: null, poUnit: null, checkStatus: "pending", supplier: null },
  { id: "7", rqCode: "RQ 22514", requester: "CARLOS.ALMEIDA", createdAt: "18/11/2026", updatedAt: "22/11/2026, 10:15", sector: "MANUTENÇÃO", branch: "Filial 2", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42688 · RKP2D41", requestedProductCode: "9042", requestedProductName: "FILTRO SEPARADOR DE ÁGUA RACOR DAF XF", requestedUnitPrice: 189.5, requestedQty: 4, requestedUnit: "UN", rqStatus: "BAIXADO", poCode: "PC 52041", poDate: "21/11/2026", poProductCode: "9042", poProductName: "FILTRO SEPARADOR DE ÁGUA RACOR DAF XF", poUnitPrice: 189.5, poQty: 4, poUnit: "UN", checkStatus: "complete", supplier: "DIESEL NORTE PEÇAS LTDA" },
  { id: "8", rqCode: "RQ 22513", requester: "CARLOS.ALMEIDA", createdAt: "18/11/2026", updatedAt: "21/11/2026, 16:40", sector: "MANUTENÇÃO", branch: "Filial 2", destinationType: "ESTOQUE", destinationRef: "RQ: EST 00814", requestedProductCode: "14210", requestedProductName: "PASTILHA DE FREIO DIANTEIRA KNORR", requestedUnitPrice: 620, requestedQty: 6, requestedUnit: "JG", rqStatus: "BAIXADO", poCode: "PC 52038", poDate: "20/11/2026", poProductCode: "14210", poProductName: "PASTILHA DE FREIO DIANTEIRA KNORR", poUnitPrice: 620, poQty: 4, poUnit: "JG", checkStatus: "partial", supplier: "FREIOS & RODAS DISTRIBUIDORA LTDA" },
  { id: "9", rqCode: "RQ 22512", requester: "JETRO.SILVA", createdAt: "17/11/2026", updatedAt: "20/11/2026, 09:12", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42655 · SFX0E30", requestedProductCode: "7721", requestedProductName: "SENSOR DE PRESSÃO DO TURBO DAF 480", requestedUnitPrice: 540, requestedQty: 1, requestedUnit: "UN", rqStatus: "APROVADO", poCode: null, poDate: null, poProductCode: null, poProductName: null, poUnitPrice: null, poQty: null, poUnit: null, checkStatus: "pending", supplier: null },
  { id: "10", rqCode: "RQ 22511", requester: "MATHEUS.MIRANDA", createdAt: "17/11/2026", updatedAt: "19/11/2026, 14:05", sector: "ALMOXARIFADO", branch: "Filial 1", destinationType: "APLICAÇÃO DIRETA", destinationRef: "RQ: OS 42610 · QRJ4G19", requestedProductCode: "19830", requestedProductName: "AMORTECEDOR CABINE DIANTEIRO DAF XF", requestedUnitPrice: 785.9, requestedQty: 2, requestedUnit: "UN", rqStatus: "BAIXADO", poCode: "PC 52019", poDate: "18/11/2026", poProductCode: "19830", poProductName: "AMORTECEDOR CABINE DIANTEIRO DAF XF", poUnitPrice: 785.9, poQty: 2, poUnit: "UN", checkStatus: "complete", supplier: "VITORIA CAMINHOES LTDA" },
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function matchesSearch(row: RequisitionRow, query: string): boolean {
  const terms = query
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (terms.length === 0) return true;

  const haystack = [
    row.rqCode,
    row.requester,
    row.sector,
    row.branch,
    row.destinationType,
    row.destinationRef,
    row.requestedProductCode,
    row.requestedProductName,
    row.rqStatus,
    row.poCode ?? "",
    row.poProductCode ?? "",
    row.poProductName ?? "",
    row.supplier ?? "",
  ]
    .join(" ")
    .toLowerCase();

  return terms.some((term) => haystack.includes(term));
}