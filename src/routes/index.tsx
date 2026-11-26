import { createFileRoute } from "@tanstack/react-router";
import { RequisitionsTable } from "@/components/RequisitionsTable";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Requisições e pedidos de compra — Rastreabilidade" },
      {
        name: "description",
        content:
          "Acompanhe cada item requisitado, o pedido de compra vinculado e a conferência de quantidades.",
      },
      { property: "og:title", content: "Requisições e pedidos de compra — Rastreabilidade" },
      {
        property: "og:description",
        content:
          "Acompanhe cada item requisitado, o pedido de compra vinculado e a conferência de quantidades.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <RequisitionsTable />;
}
