import { createFileRoute } from "@tanstack/react-router";
import { DreValidationDashboard } from "@/components/DreValidationDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Validação do DRE — Preparação do DRE" },
      {
        name: "description",
        content:
          "Classifique o que entra no DRE, vincule grupos e acompanhe o progresso da validação.",
      },
      { property: "og:title", content: "Validação do DRE — Preparação do DRE" },
      {
        property: "og:description",
        content:
          "Classifique o que entra no DRE, vincule grupos e acompanhe o progresso da validação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <DreValidationDashboard />;
}
