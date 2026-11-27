import { createFileRoute } from "@tanstack/react-router";
import { MovementsTable } from "@/components/MovementsTable";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Movimentações detalhadas — Auditoria do almoxarifado" },
      {
        name: "description",
        content:
          "Rastreabilidade da peça, fornecedor, requisição, ordem de serviço, placa e saldos do almoxarifado.",
      },
      { property: "og:title", content: "Movimentações detalhadas — Auditoria do almoxarifado" },
      {
        property: "og:description",
        content:
          "Rastreabilidade da peça, fornecedor, requisição, ordem de serviço, placa e saldos do almoxarifado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <MovementsTable />;
}
