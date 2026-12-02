export interface ReceivableGroup {
  name: string;
  balance: number;
  overdue: number;
  pmr: number;
  clients: number;
}

export interface ReceivableClient {
  id: string;
  client: string;
  group: string;
  titles: number;
  balance: number;
  overdue: number;
  pmr: number;
  oldestDue: string;
}

export const PMR_TARGET = 35;
export const CREDIT_SALES = 3_790_000;

export const RECEIVABLE_GROUPS: ReceivableGroup[] = [
  { name: "Atacado e distribuição", balance: 1_420_300, overdue: 212_400, pmr: 46, clients: 38 },
  { name: "Redes varejistas", balance: 1_052_800, overdue: 96_100, pmr: 41, clients: 24 },
  { name: "Indústria", balance: 838_400, overdue: 71_300, pmr: 35, clients: 19 },
  { name: "Transportadoras", balance: 612_900, overdue: 118_600, pmr: 52, clients: 27 },
  { name: "Construção civil", balance: 398_700, overdue: 22_900, pmr: 29, clients: 15 },
  { name: "Agronegócio", balance: 271_500, overdue: 18_400, pmr: 33, clients: 11 },
  { name: "Órgãos públicos", balance: 146_200, overdue: 52_700, pmr: 61, clients: 6 },
  { name: "Outros", balance: 79_200, overdue: 5_200, pmr: 22, clients: 14 },
];

export const PMR_MONTHLY = [
  { month: "Dez/25", pmr: 44 },
  { month: "Jan/26", pmr: 43 },
  { month: "Fev/26", pmr: 45 },
  { month: "Mar/26", pmr: 42 },
  { month: "Abr/26", pmr: 41 },
  { month: "Mai/26", pmr: 43 },
  { month: "Jun/26", pmr: 40 },
  { month: "Jul/26", pmr: 39 },
  { month: "Ago/26", pmr: 41 },
  { month: "Set/26", pmr: 39 },
  { month: "Out/26", pmr: 41 },
  { month: "Nov/26", pmr: 38 },
];

export const RECEIVABLE_CLIENTS: ReceivableClient[] = [
  { id: "c01", client: "Distribuidora Vale Norte", group: "Atacado e distribuição", titles: 14, balance: 318_450, overdue: 62_300, pmr: 51, oldestDue: "12/10/2026" },
  { id: "c02", client: "Atacadão Serra Azul", group: "Atacado e distribuição", titles: 9, balance: 246_900, overdue: 0, pmr: 38, oldestDue: "04/12/2026" },
  { id: "c03", client: "Comercial Irmãos Prado", group: "Atacado e distribuição", titles: 11, balance: 187_200, overdue: 48_750, pmr: 57, oldestDue: "28/09/2026" },
  { id: "c04", client: "Rede Bom Preço", group: "Redes varejistas", titles: 22, balance: 291_600, overdue: 21_400, pmr: 43, oldestDue: "03/11/2026" },
  { id: "c05", client: "Supermercados Litoral", group: "Redes varejistas", titles: 16, balance: 204_300, overdue: 0, pmr: 36, oldestDue: "09/12/2026" },
  { id: "c06", client: "Metalúrgica Araguaia", group: "Indústria", titles: 7, balance: 232_800, overdue: 0, pmr: 31, oldestDue: "15/12/2026" },
  { id: "c07", client: "Plásticos Nordeste", group: "Indústria", titles: 5, balance: 148_500, overdue: 34_900, pmr: 44, oldestDue: "22/10/2026" },
  { id: "c08", client: "Transportes Rota Sul", group: "Transportadoras", titles: 12, balance: 176_400, overdue: 58_200, pmr: 63, oldestDue: "18/09/2026" },
  { id: "c09", client: "Logística Cerrado", group: "Transportadoras", titles: 8, balance: 129_700, overdue: 19_800, pmr: 47, oldestDue: "30/10/2026" },
  { id: "c10", client: "Construtora Alicerce", group: "Construção civil", titles: 6, balance: 142_300, overdue: 0, pmr: 27, oldestDue: "11/12/2026" },
  { id: "c11", client: "Engenharia Horizonte", group: "Construção civil", titles: 4, balance: 96_800, overdue: 12_600, pmr: 34, oldestDue: "06/11/2026" },
  { id: "c12", client: "Agro Campo Verde", group: "Agronegócio", titles: 5, balance: 118_900, overdue: 0, pmr: 30, oldestDue: "18/12/2026" },
  { id: "c13", client: "Prefeitura de São Miguel", group: "Órgãos públicos", titles: 3, balance: 84_600, overdue: 41_200, pmr: 68, oldestDue: "02/09/2026" },
  { id: "c14", client: "Oficina Dois Irmãos", group: "Outros", titles: 2, balance: 18_400, overdue: 0, pmr: 21, oldestDue: "20/12/2026" },
];
