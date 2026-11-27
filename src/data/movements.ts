export type MovementType = "Saída" | "Aplicação direta";

export interface Supplier {
  code: string;
  name: string;
  taxId: string;
}

export interface MovementRow {
  id: string;
  validation: "OK";
  launchedAt: string;
  costAction: string;
  documentDate: string | null;
  register: string;
  movementType: MovementType;
  rqCode: string;
  osCode: string;
  invoice: string | null;
  classification: string;
  plate: string;
  productCode: string;
  productName: string;
  productGroup: string;
  quantity: number;
  totalValue: number;
  unitValue: number;
  supplier: Supplier | null;
  branch: string;
  physicalPrevious: number | null;
  physicalCurrent: number | null;
  financialPrevious: number | null;
  financialCurrent: number | null;
  observation: string | null;
}

const CARRELO: Supplier = {
  code: "30233",
  name: "CARRELO MAQUINAS E IMPLEMENTOS LTDA",
  taxId: "57.217.657/0001-22",
};

const PORTO_FRIO: Supplier = {
  code: "19477",
  name: "PORTO FRIO AR CONDICIONADO E SERVICOS LTDA",
  taxId: "51.187.619/0001-98",
};

export const MOVEMENT_ROWS: MovementRow[] = [
  {
    id: "1",
    validation: "OK",
    launchedAt: "26/11/2026, 15:35",
    costAction: "Inclusão na OS",
    documentDate: null,
    register: "246443",
    movementType: "Saída",
    rqCode: "RQ 37135",
    osCode: "OS 43030",
    invoice: null,
    classification: "Manutenção corretiva",
    plate: "TOG3H79",
    productCode: "3416",
    productName: "TOMADA MACHO 7 PINOS",
    productGroup: "62 · MECANICA",
    quantity: 2,
    totalValue: 45.02,
    unitValue: 22.51,
    supplier: null,
    branch: "1",
    physicalPrevious: 9,
    physicalCurrent: 7,
    financialPrevious: 202.61,
    financialCurrent: 157.58,
    observation: null,
  },
  {
    id: "2",
    validation: "OK",
    launchedAt: "26/11/2026, 15:28",
    costAction: "Inclusão na OS",
    documentDate: "23/11/2026",
    register: "AD-91237",
    movementType: "Aplicação direta",
    rqCode: "RQ 37134",
    osCode: "OS 42802",
    invoice: "NF 35 · Série 1",
    classification: "Manutenção corretiva",
    plate: "SGD2C47",
    productCode: "10009",
    productName: "SERV. MAO DE OBRA",
    productGroup: "30 · SERVIÇOS TERCEIRIZADOS",
    quantity: 1,
    totalValue: 230,
    unitValue: 230,
    supplier: PORTO_FRIO,
    branch: "1",
    physicalPrevious: null,
    physicalCurrent: null,
    financialPrevious: null,
    financialCurrent: null,
    observation: null,
  },
  {
    id: "3",
    validation: "OK",
    launchedAt: "26/11/2026, 15:23",
    costAction: "Inclusão na OS",
    documentDate: "18/11/2026",
    register: "AD-91236",
    movementType: "Aplicação direta",
    rqCode: "RQ 37133",
    osCode: "OS 42920",
    invoice: "NF 56 · Série 1",
    classification: "Manutenção corretiva",
    plate: "SGE9B61",
    productCode: "20555",
    productName: "AJUSTADOR FREIO AUTOMATICA 28 ESTRIAS",
    productGroup: "62 · MECANICA",
    quantity: 2,
    totalValue: 938.28,
    unitValue: 469.14,
    supplier: CARRELO,
    branch: "1",
    physicalPrevious: null,
    physicalCurrent: null,
    financialPrevious: null,
    financialCurrent: null,
    observation: null,
  },
  {
    id: "4",
    validation: "OK",
    launchedAt: "26/11/2026, 15:23",
    costAction: "Inclusão na OS",
    documentDate: "18/11/2026",
    register: "AD-91235",
    movementType: "Aplicação direta",
    rqCode: "RQ 37133",
    osCode: "OS 42920",
    invoice: "NF 56 · Série 1",
    classification: "Manutenção corretiva",
    plate: "SGE9B61",
    productCode: "14529",
    productName: "ESTOPA LIMPEZA",
    productGroup: "62 · MECANICA",
    quantity: 1,
    totalValue: 6.96,
    unitValue: 6.96,
    supplier: CARRELO,
    branch: "1",
    physicalPrevious: null,
    physicalCurrent: null,
    financialPrevious: null,
    financialCurrent: null,
    observation: null,
  },
  {
    id: "5",
    validation: "OK",
    launchedAt: "26/11/2026, 15:23",
    costAction: "Inclusão na OS",
    documentDate: null,
    register: "246439",
    movementType: "Saída",
    rqCode: "RQ 37132",
    osCode: "OS 43030",
    invoice: null,
    classification: "Manutenção corretiva",
    plate: "TOG3H79",
    productCode: "3599",
    productName: "TOMADA FEMEA 7 PINOS",
    productGroup: "62 · MECANICA",
    quantity: 2,
    totalValue: 38.7,
    unitValue: 19.35,
    supplier: null,
    branch: "1",
    physicalPrevious: 9,
    physicalCurrent: 7,
    financialPrevious: 174.15,
    financialCurrent: 135.45,
    observation: null,
  },
  {
    id: "6",
    validation: "OK",
    launchedAt: "26/11/2026, 15:22",
    costAction: "Inclusão na OS",
    documentDate: "18/11/2026",
    register: "AD-91234",
    movementType: "Aplicação direta",
    rqCode: "RQ 37131",
    osCode: "OS 42920",
    invoice: "NF 42 · Série 0",
    classification: "Manutenção corretiva",
    plate: "SGE9B61",
    productCode: "10009",
    productName: "SERV. MAO DE OBRA",
    productGroup: "30 · SERVIÇOS TERCEIRIZADOS",
    quantity: 1,
    totalValue: 200,
    unitValue: 200,
    supplier: CARRELO,
    branch: "1",
    physicalPrevious: null,
    physicalCurrent: null,
    financialPrevious: null,
    financialCurrent: null,
    observation: null,
  },
  {
    id: "7",
    validation: "OK",
    launchedAt: "26/11/2026, 15:18",
    costAction: "Inclusão na OS",
    documentDate: null,
    register: "246438",
    movementType: "Saída",
    rqCode: "RQ 37130",
    osCode: "OS 43030",
    invoice: null,
    classification: "Manutenção corretiva",
    plate: "TOG3H79",
    productCode: "3508",
    productName: "ABRAÇADEIRA DE FIXAÇÃO 7 PINOS",
    productGroup: "62 · MECANICA",
    quantity: 4,
    totalValue: 28,
    unitValue: 7,
    supplier: null,
    branch: "1",
    physicalPrevious: 12,
    physicalCurrent: 8,
    financialPrevious: 92,
    financialCurrent: 64,
    observation: null,
  },
  {
    id: "8",
    validation: "OK",
    launchedAt: "26/11/2026, 15:14",
    costAction: "Inclusão na OS",
    documentDate: "18/11/2026",
    register: "AD-91233",
    movementType: "Aplicação direta",
    rqCode: "RQ 37129",
    osCode: "OS 42920",
    invoice: "NF 42 · Série 0",
    classification: "Manutenção corretiva",
    plate: "SGE9B61",
    productCode: "17444",
    productName: "SERV. DIAGNOSTICO ELETRICO",
    productGroup: "30 · SERVIÇOS TERCEIRIZADOS",
    quantity: 1,
    totalValue: 180,
    unitValue: 180,
    supplier: CARRELO,
    branch: "1",
    physicalPrevious: null,
    physicalCurrent: null,
    financialPrevious: null,
    financialCurrent: null,
    observation: null,
  },
  {
    id: "9",
    validation: "OK",
    launchedAt: "26/11/2026, 15:09",
    costAction: "Inclusão na OS",
    documentDate: null,
    register: "246437",
    movementType: "Saída",
    rqCode: "RQ 37128",
    osCode: "OS 43030",
    invoice: null,
    classification: "Manutenção corretiva",
    plate: "TOG3H79",
    productCode: "3417",
    productName: "CAPA PROTETORA PARA TOMADA",
    productGroup: "62 · MECANICA",
    quantity: 2,
    totalValue: 18.4,
    unitValue: 9.2,
    supplier: null,
    branch: "1",
    physicalPrevious: 6,
    physicalCurrent: 4,
    financialPrevious: 55.2,
    financialCurrent: 36.8,
    observation: null,
  },
  {
    id: "10",
    validation: "OK",
    launchedAt: "26/11/2026, 15:02",
    costAction: "Inclusão na OS",
    documentDate: "23/11/2026",
    register: "AD-91232",
    movementType: "Aplicação direta",
    rqCode: "RQ 37127",
    osCode: "OS 42802",
    invoice: "NF 35 · Série 1",
    classification: "Manutenção corretiva",
    plate: "SGD2C47",
    productCode: "10009",
    productName: "SERV. MAO DE OBRA",
    productGroup: "30 · SERVIÇOS TERCEIRIZADOS",
    quantity: 1,
    totalValue: 160,
    unitValue: 160,
    supplier: PORTO_FRIO,
    branch: "1",
    physicalPrevious: null,
    physicalCurrent: null,
    financialPrevious: null,
    financialCurrent: null,
    observation: null,
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function matchesSearch(row: MovementRow, query: string): boolean {
  const terms = query
    .split(",")
    .map((term) => term.trim().toLowerCase())
    .filter(Boolean);

  if (terms.length === 0) return true;

  const haystack = [
    row.launchedAt,
    row.register,
    row.movementType,
    row.rqCode,
    row.osCode,
    row.invoice ?? "",
    row.classification,
    row.plate,
    row.productCode,
    row.productName,
    row.productGroup,
    row.supplier?.code ?? "",
    row.supplier?.name ?? "",
    row.supplier?.taxId ?? "",
    row.branch,
  ]
    .join(" ")
    .toLowerCase();

  return terms.some((term) => haystack.includes(term));
}
