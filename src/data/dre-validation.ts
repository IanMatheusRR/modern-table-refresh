export type DreStatus = "pending" | "include" | "exclude";

export interface DreClassification {
  id: string;
  name: string;
  code: string;
  group: string | null;
  status: DreStatus;
}

export const DRE_GROUPS = [
  "PESSOAL",
  "DEMAIS DESPESAS",
  "CONTRATO DE FRETE",
  "CUSTOS OPERACIONAIS",
  "ALUGUÉIS",
  "EMPRÉSTIMOS",
];
export const DRE_GROUPS_TOTAL = 30;

const make = (status: DreStatus, rows: [string, string, string | null][]): DreClassification[] =>
  rows.map(([name, code, group]) => ({ id: code, name, code, group, status }));

export const DRE_CLASSIFICATIONS: DreClassification[] = [
  ...make("pending", [
    ["EVENTOS, FEIRAS", "294:302", null],
    ["MANUTENÇÃO DE MAQUINAS E EQUIPAMENTOS", "7:393", null],
    ["Materiais para Amarração e Fixação de Cargas", "13:383", null],
    ["SERVIÇOS DIGITAIS", "7:395", null],
  ]),
  ...make("include", [
    ["13º SALARIOS", "17:107", "PESSOAL"],
    ["ACOES TRABALHISTAS", "17:128", "PESSOAL"],
    ["ACORDO EXTRA JUDICIAL", "8:56", "DEMAIS DESPESAS"],
    ["ADIANTAMENTO DE FRETE (PF)", "13:78", "CONTRATO DE FRETE"],
    ["ADIANTAMENTO DE FRETE (PJ)", "13:77", "CONTRATO DE FRETE"],
    ["ADIANTAMENTO VIAGEM - LVI", "13:175", "CUSTOS OPERACIONAIS"],
    ["AGUA E ESGOTO", "7:46", "DEMAIS DESPESAS"],
    ["ALIMENTAÇÃO", "17:110", "PESSOAL"],
    ["ALUGUEL DE IMÓVEIS", "7:41", "ALUGUÉIS"],
    ["COMBUSTÍVEIS", "13:64", "CUSTOS OPERACIONAIS"],
    ["ENERGIA ELÉTRICA", "7:47", "DEMAIS DESPESAS"],
    ["PEDÁGIOS", "13:71", "CUSTOS OPERACIONAIS"],
  ]),
  ...make("exclude", [
    ["ADIANTAMENTOS A RECEBER", "198:389", "ALUGUÉIS"],
    ["AJUSTE DE SALDO", "7:375", "ALUGUÉIS"],
    ["BLOQUEIO JUDICIAL BANCARIO", "8:57", null],
    ["CAIXA MATRIZ", "7:391", "PESSOAL"],
    ["CONTRIBUIÇÃO CONFEDERATIVA", "17:102", null],
    ["CUSTO VENDAS DO IMOBILIZADO", "3:25", "EMPRÉSTIMOS"],
    ["DESBLOQUEIO JUDICIAL BANCARIO", "8:58", "EMPRÉSTIMOS"],
    ["DESPESAS DIVERSAS (SAQUE)", "8:61", null],
    ["TRANSFERÊNCIA ENTRE CONTAS", "7:380", null],
  ]),
];

/** Move as classificações escolhidas para a decisão e o grupo informados. */
export function applyDecision(
  items: DreClassification[],
  ids: ReadonlySet<string>,
  status: Exclude<DreStatus, "pending">,
  group: string | null,
): DreClassification[] {
  return items.map((item) => (ids.has(item.id) ? { ...item, status, group } : item));
}
