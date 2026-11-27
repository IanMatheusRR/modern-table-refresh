import { createFileRoute } from "@tanstack/react-router";
import { MovementDashboard } from "@/components/MovementDashboard";
import { MovementsTable } from "@/components/MovementsTable";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Painel de movimentações — Auditoria do almoxarifado" },
      {
        name: "description",
        content:
          "Indicadores de custos, rankings e rastreabilidade das movimentações do almoxarifado.",
      },
      { property: "og:title", content: "Painel de movimentações — Auditoria do almoxarifado" },
      {
        property: "og:description",
        content:
          "Indicadores de custos, rankings e rastreabilidade das movimentações do almoxarifado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <MovementDashboard />
      <MovementsTable />
    </>
  );
}
