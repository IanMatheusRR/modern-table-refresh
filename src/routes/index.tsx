import { createFileRoute } from "@tanstack/react-router";
import { ReceivablesDashboard } from "@/components/ReceivablesDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prazo médio de recebimento — Contas a receber" },
      {
        name: "description",
        content:
          "Prazo médio de recebimento, saldo em aberto por grupo e evolução mensal em uma visão única.",
      },
      { property: "og:title", content: "Prazo médio de recebimento — Contas a receber" },
      {
        property: "og:description",
        content:
          "Prazo médio de recebimento, saldo em aberto por grupo e evolução mensal em uma visão única.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ReceivablesDashboard />;
}
